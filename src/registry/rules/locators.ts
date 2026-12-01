import type { RegistryRecord } from '../types.js';
import { defineRule, type Finding } from './framework.js';
import { isCalendarDay, locatorOf } from '../values.js';

const blank = (value: unknown) => typeof value !== 'string' || value.trim() === '';

const HTTPS_URL = /^https:\/\/\S+$/;

/**
 * What is wrong with a verified locator's consulted copy, if anything: it is `{ edition, url |
 * shelfmark }` with the edition given, a scan URL or a shelfmark given, and any URL an https URL
 * (ADR 0003 §4, structured by T109 on 2026-12-01).
 */
function consultedCopyFindings(record: RegistryRecord, copy: unknown): Finding[] {
  if (copy === null || typeof copy !== 'object' || Array.isArray(copy)) {
    return [{
      record,
      field: 'locator.consulted_copy',
      value: copy ?? null,
      expected: 'the consulted copy on a verified locator, as { edition, url or shelfmark } (verified_by, verified_on and consulted_copy are all required)',
    }];
  }
  const { edition, url, shelfmark } = copy as { edition?: unknown; url?: unknown; shelfmark?: unknown };
  const findings: Finding[] = [];
  if (blank(edition)) {
    findings.push({ record, field: 'locator.consulted_copy.edition', value: edition ?? null, expected: 'the exact edition that was read' });
  }
  if (blank(url) && blank(shelfmark)) {
    findings.push({ record, field: 'locator.consulted_copy', value: copy, expected: 'a scan url or a shelfmark for the copy that was read (at least one)' });
  } else if (!blank(url) && !HTTPS_URL.test(String(url))) {
    findings.push({ record, field: 'locator.consulted_copy.url', value: url, expected: 'an https URL of the scan that was read' });
  }
  return findings;
}

/** A locator is `verified` only when a person has read the page, with date and copy recorded (ADR 0003 §4). */
export const locVerifiedFields = defineRule({
  id: 'LOC-VERIFIED-FIELDS',
  from: 'always',
  check: ({ records }) => {
    const findings: Finding[] = [];
    for (const record of records) {
      const locator = locatorOf(record);
      if (locator?.state !== 'verified') continue;
      for (const field of ['verified_by', 'verified_on'] as const) {
        if (blank(locator[field])) {
          findings.push({
            record,
            field: `locator.${field}`,
            value: locator[field] ?? null,
            expected: `${field} on a verified locator (verified_by, verified_on and consulted_copy are all required)`,
          });
        }
      }
      findings.push(...consultedCopyFindings(record, locator.consulted_copy));
    }
    return findings;
  },
});

/*
 * Words that identify an automated verifier. The gate cannot know who a person is, so this is a
 * guard against the obvious mistake of recording the tool that proposed a locator as its verifier.
 */
export const AUTOMATED = /\b(ai|llm|gpt|claude|gemini|copilot|chatbot|bot)\b/i;

/** Locators found or proposed by AI stay pending until a person confirms them against the page. */
export const locAiVerified = defineRule({
  id: 'LOC-AI-VERIFIED',
  from: 'always',
  check: ({ records }) => {
    const findings: Finding[] = [];
    for (const record of records) {
      const locator = locatorOf(record);
      if (locator?.state !== 'verified' || locator.proposed_by !== 'ai') continue;
      if (blank(locator.verified_by) || AUTOMATED.test(String(locator.verified_by))) {
        findings.push({
          record,
          field: 'locator.verified_by',
          value: locator.verified_by ?? null,
          expected: 'the name of a person who read the page; an AI-proposed locator stays pending until then',
        });
      }
    }
    return findings;
  },
});

/** A claim rated `secure` MUST NOT rest on a pending locator (Constitution VI). */
export const locSecurePending = defineRule({
  id: 'LOC-SECURE-PENDING',
  from: 'always',
  check: ({ records }) => {
    const findings: Finding[] = [];
    for (const record of records) {
      if (record.confidence === 'secure' && locatorOf(record)?.state === 'pending') {
        findings.push({
          record,
          field: 'confidence',
          value: 'secure',
          expected: 'a verified locator for a secure claim, or a lower confidence',
        });
      }
    }
    return findings;
  },
});

/** A finding aid helps find sources; it is never itself cited as evidence (ADR 0003 §5, stage 5). */
export const refFindingAid = defineRule({
  id: 'REF-FINDING-AID',
  from: 'ready_for_build',
  check: ({ records, index }) => {
    const findings: Finding[] = [];
    for (const record of records) {
      if (record.family !== 'evidence' && record.family !== 'attestation') continue;
      const cited = typeof record.source === 'string' ? index.get(record.source) : undefined;
      if (cited?.is_finding_aid === true) {
        findings.push({
          record,
          field: 'source',
          value: record.source,
          expected: 'a source that is not a finding aid',
        });
      }
    }
    return findings;
  },
});

/**
 * An archived copy of the copy a locator was read against (spec 010 FR-018, ADR 0019 §3) is a
 * snapshot URL with the date it was taken: both or neither, an https URL, a real date not in the
 * future. It never changes the locator's verification.
 */
export const locArchived = defineRule({
  id: 'LOC-ARCHIVED',
  from: 'always',
  check: ({ records, options }) => {
    const findings: Finding[] = [];
    const today = (options.now ?? new Date()).toISOString().slice(0, 10);
    for (const record of records) {
      const locator = locatorOf(record);
      if (!locator || (locator.archived_copy === undefined && locator.archived_on === undefined)) continue;
      const { archived_copy: copy, archived_on: on } = locator;
      if (copy === undefined) {
        findings.push({ record, field: 'locator.archived_copy', value: null, expected: 'the archived copy itself, since archived_on is given' });
      } else if (typeof copy !== 'string' || !HTTPS_URL.test(copy)) {
        findings.push({ record, field: 'locator.archived_copy', value: copy, expected: 'an https URL of a web-archive snapshot' });
      }
      if (on === undefined) {
        findings.push({ record, field: 'locator.archived_on', value: null, expected: 'the date the archived copy was taken (YYYY-MM-DD)' });
      } else if (!isCalendarDay(on)) {
        findings.push({ record, field: 'locator.archived_on', value: on, expected: 'a date written YYYY-MM-DD' });
      } else if (on > today) {
        findings.push({ record, field: 'locator.archived_on', value: on, expected: `a date not after ${today}` });
      }
    }
    return findings;
  },
});

export const LOCATOR_RULES = [locVerifiedFields, locAiVerified, locSecurePending, refFindingAid, locArchived];

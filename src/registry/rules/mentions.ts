import { parseDate } from '../dates.js';
import { CENTURY_MS, MENTION_FIELDS, MENTION_LAYERS, isMentionRow, mentionId, type MentionLayer, type MentionRow } from '../mentions.js';
import { CONFIDENCE_VALUES, MENTION_KIND_VALUES } from '../schemas/shared.js';
import type { RegistryRecord } from '../types.js';
import { defineRule, type Finding, type RuleContext, type Subject } from './framework.js';

/*
 * Ethnonym mentions (ADR 0030; spec 001 contracts/rule-ids.md). The rows are not records, so each
 * finding's subject is the row's id in its layer's file. Without the rows (the loader did not read
 * the files) nothing is judged. All are errors at every lifecycle, as for residence intervals: a
 * wrong mention is worse than a missing one (TCX-112 grill, Q13).
 */

const subject = (layer: MentionLayer, row: unknown): Subject => ({
  id: isMentionRow(row) && typeof row.id === 'string' ? row.id : null,
  file: layer.path,
});

const blank = (value: unknown) => value === undefined || value === null || (typeof value === 'string' && value.trim() === '');

const finding = (layer: MentionLayer, row: MentionRow, field: string, expected: string): Finding => ({ record: subject(layer, row), field, value: row[field], expected });

/** Each layer with the rows the loader read for it; a layer whose file was not read is skipped. */
function files(ctx: RuleContext): { layer: MentionLayer; rows: readonly unknown[] }[] {
  const read = ctx.options.mentions;
  if (!read) return [];
  return MENTION_LAYERS.flatMap((layer) => {
    const rows = read.get(layer.asset);
    return rows ? [{ layer, rows }] : [];
  });
}

/** The rows that are mappings with a well-formed id; the rest are MENTION-ROW's alone. */
function wellFormed(ctx: RuleContext): { layer: MentionLayer; row: MentionRow }[] {
  return files(ctx).flatMap(({ layer, rows }) =>
    rows.filter((row): row is MentionRow => isMentionRow(row) && typeof row.id === 'string' && mentionId(layer).test(row.id)).map((row) => ({ layer, row })),
  );
}

/** Evidence targeting each mention, keyed by `<asset> <id>`, for the layers drawn from a mentions file. */
function evidenceByMention(records: readonly RegistryRecord[]): Map<string, RegistryRecord[]> {
  const assets = new Map(records.filter((r) => r.family === 'layer' && MENTION_LAYERS.some((l) => l.asset === r.asset)).map((r) => [r.id, r.asset as string]));
  const out = new Map<string, RegistryRecord[]>();
  for (const record of records) {
    if (record.family !== 'evidence') continue;
    const target = record.target as { entity?: unknown; feature?: unknown } | undefined;
    if (!target || typeof target.entity !== 'string' || typeof target.feature !== 'string') continue;
    const asset = assets.get(target.entity);
    if (!asset) continue;
    const key = `${asset} ${target.feature}`;
    out.set(key, [...(out.get(key) ?? []), record]);
  }
  return out;
}

const passagesOf = (byMention: Map<string, RegistryRecord[]>, layer: MentionLayer, row: MentionRow) =>
  (byMention.get(`${layer.asset} ${String(row.id)}`) ?? []).filter((e) => e.evidence_type === 'textual');

/** ADR 0030 §2: a mapping with a unique id of the layer's prefix, every named field, and well-typed optional ones. */
export const mentionRow = defineRule({
  id: 'MENTION-ROW',
  from: 'always',
  check: (ctx) =>
    files(ctx).flatMap(({ layer, rows }) => {
      const findings: Finding[] = [];
      const seen = new Set<string>();
      rows.forEach((row, i) => {
        if (!isMentionRow(row)) {
          findings.push({ record: subject(layer, row), field: `[${i}]`, value: row, expected: 'a mapping with the fields of a mention' });
          return;
        }
        if (typeof row.id !== 'string' || !mentionId(layer).test(row.id)) {
          findings.push(finding(layer, row, 'id', `an id of the form ${layer.prefix}-NNNN`));
          return;
        }
        if (seen.has(row.id)) findings.push(finding(layer, row, 'id', 'an id no other mention uses'));
        seen.add(row.id);
        for (const field of MENTION_FIELDS.slice(1)) {
          if (blank(row[field])) findings.push(finding(layer, row, field, `a ${field}`));
        }
        for (const field of ['contested', 'reconstruction']) {
          if (row[field] !== undefined && typeof row[field] !== 'boolean') findings.push(finding(layer, row, field, 'true or false'));
        }
        if (row.derived_evidence !== undefined && !(Array.isArray(row.derived_evidence) && row.derived_evidence.every((id) => typeof id === 'string'))) {
          findings.push(finding(layer, row, 'derived_evidence', 'a list of Evidence ids'));
        }
        const form = row.form as Record<string, unknown> | undefined;
        if (form !== undefined && (!isMentionRow(form) || blank(form.text) || blank(form.language))) {
          findings.push(finding(layer, row, 'form', 'a mapping with the text as printed and its language'));
        }
      });
      return findings;
    }),
});

/** ADR 0030 §3: the passage names a people (`ethnonym`) or records Romance speech (`speech`). */
export const mentionKind = defineRule({
  id: 'MENTION-KIND',
  from: 'always',
  check: (ctx) =>
    wellFormed(ctx).flatMap(({ layer, row }) =>
      blank(row.kind) || (MENTION_KIND_VALUES as readonly unknown[]).includes(row.kind) ? [] : [finding(layer, row, 'kind', `one of ${MENTION_KIND_VALUES.join(', ')}`)],
    ),
});

/** ADR 0030 §6: the place is a Place record, located or not; only a located one is drawn. */
export const mentionPlace = defineRule({
  id: 'MENTION-PLACE',
  from: 'always',
  check: (ctx) =>
    wellFormed(ctx).flatMap(({ layer, row }) => {
      if (blank(row.place)) return [];
      const place = typeof row.place === 'string' ? ctx.index.get(row.place) : undefined;
      return place?.family === 'place' ? [] : [finding(layer, row, 'place', 'the id of a Place record')];
    }),
});

/** ADR 0030 §4: the reported dates are EDTF (ADR 0007), and the span does not end before it begins. */
export const mentionDates = defineRule({
  id: 'MENTION-DATES',
  from: 'always',
  check: (ctx) =>
    wellFormed(ctx).flatMap(({ layer, row }) => {
      const findings: Finding[] = [];
      const from = parseDate(row.valid_from);
      const to = parseDate(row.valid_to);
      if (!blank(row.valid_from) && !from) findings.push(finding(layer, row, 'valid_from', 'an EDTF date (ADR 0007)'));
      if (!blank(row.valid_to) && !to) findings.push(finding(layer, row, 'valid_to', 'an EDTF date (ADR 0007)'));
      if (from && to && from.earliest > to.latest) findings.push(finding(layer, row, 'valid_to', `a date not before valid_from (${String(row.valid_from)})`));
      return findings;
    }),
});

/** ADR 0030 §4–5: at least one textual passage, each with its source's composition date; derived passages are among them. */
export const mentionEvidence = defineRule({
  id: 'MENTION-EVIDENCE',
  from: 'always',
  check: (ctx) => {
    const byMention = evidenceByMention(ctx.records);
    return wellFormed(ctx).flatMap(({ layer, row }) => {
      const passages = passagesOf(byMention, layer, row);
      if (passages.length === 0) return [finding(layer, row, 'id', 'at least one Evidence record with evidence_type textual targeting this mention')];
      const findings: Finding[] = [];
      const undated = passages.filter((e) => !parseDate(e.valid_from));
      if (undated.length > 0) {
        findings.push(finding(layer, row, 'valid_from', `every passage to carry its source's composition date in valid_from; ${undated.map((e) => e.id).join(', ')} does not`));
      }
      const ids = new Set(passages.map((e) => e.id));
      const derived = Array.isArray(row.derived_evidence) ? row.derived_evidence : [];
      const stray = derived.filter((id) => typeof id === 'string' && !ids.has(id));
      if (stray.length > 0) findings.push(finding(layer, row, 'derived_evidence', `only passages targeting this mention; ${stray.join(', ')} is not one`));
      return findings;
    });
  },
});

const CAPPED = new Set(['secure', 'probable']);

/** ADR 0030 §5: shared confidence values, with the mention's caps (contested, late-only, independence for secure). */
export const mentionConfidence = defineRule({
  id: 'MENTION-CONFIDENCE',
  from: 'always',
  check: (ctx) => {
    const byMention = evidenceByMention(ctx.records);
    return wellFormed(ctx).flatMap(({ layer, row }) => {
      if (blank(row.confidence)) return [];
      if (!(CONFIDENCE_VALUES as readonly unknown[]).includes(row.confidence)) {
        return [finding(layer, row, 'confidence', `one of ${CONFIDENCE_VALUES.join(', ')}`)];
      }
      if (!CAPPED.has(row.confidence as string)) return [];
      if (row.contested === true) return [finding(layer, row, 'confidence', 'at most possible for a contested mention')];

      const passages = passagesOf(byMention, layer, row);
      const to = parseDate(row.valid_to);
      const composed = passages.map((e) => parseDate(e.valid_from));
      if (to && passages.length > 0 && composed.every((d) => d !== null && d.earliest > to.latest + CENTURY_MS)) {
        return [finding(layer, row, 'confidence', 'at most possible when every source was composed more than a century after the events it reports')];
      }
      if (row.confidence !== 'secure') return [];

      const derived = new Set(Array.isArray(row.derived_evidence) ? row.derived_evidence : []);
      const counting = passages.filter((e) => !derived.has(e.id));
      const sources = new Set(counting.map((e) => e.source).filter((s) => typeof s === 'string'));
      const verified = counting.some((e) => (e.locator as { state?: unknown } | undefined)?.state === 'verified');
      if (sources.size >= 2 && verified) return [];
      return [finding(layer, row, 'confidence', 'at most probable; secure needs passages from two independent sources and a verified locator')];
    });
  },
});

export const MENTION_RULES = [mentionRow, mentionKind, mentionPlace, mentionDates, mentionEvidence, mentionConfidence];

/** The mention ids of the layer drawn as `asset`, for REF-FEATURE; null when its file was not read. */
export function mentionIds(ctx: RuleContext, asset: string): Set<string> | null {
  const rows = ctx.options.mentions?.get(asset);
  if (!rows) return null;
  return new Set(rows.filter(isMentionRow).map((r) => r.id).filter((id): id is string => typeof id === 'string'));
}

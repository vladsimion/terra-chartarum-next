import { mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { parseDocument } from 'yaml';
import type { EssayBody } from './essay-body.js';
import { loadRegistry } from './load.js';
import { localToday, writeAtomic, type CommandResult } from './promote.js';
import { citedEvidence, pointerProblem } from './rules/essay.js';
import { ANALYTICAL_DIMENSION_VALUES } from './schemas/shared.js';
import { stageAtLeast } from './stages.js';
import type { RegistryRecord } from './types.js';

/*
 * The assistive pre-check (ADR 0025 §7, TCX-105). It suggests; a person confirms. Suggestions go to
 * reports/precheck/<essay>.json and never into a record. Only `--accept` writes a record, and only a
 * value a person has named themselves as confirming. Everything here is rule-based and offline, so
 * the same registry always gives the same report.
 */

type Dimension = (typeof ANALYTICAL_DIMENSION_VALUES)[number];

/**
 * Word-start cues for each analytical dimension, every one taken from that dimension's own section of
 * FRAMEWORK.md (a test holds them to it). A cue matches a title word that begins with it. These are
 * prompts for the editor, not a classifier: a claim can draw on a dimension none of its words name.
 */
export const DIMENSION_CUES: Record<Dimension, readonly string[]> = {
  historical: ['charter', 'chronicle', 'conquest', 'eyewitness', 'inheritance'],
  geographical: ['border', 'frontier', 'river', 'route', 'settlement', 'terrain', 'toponym'],
  social_demographic: ['census', 'demograph', 'estate', 'household', 'migration', 'population', 'taxpayer'],
  anthropological_archaeological: ['archaeolog', 'artefact', 'burial', 'coin', 'ethnograph', 'excavation', 'kinship', 'pottery'],
  linguistic: ['borrowing', 'dialect', 'etymolog', 'language', 'linguistic', 'speech', 'vocabular'],
  religious: ['christian', 'church', 'confession', 'liturg', 'monaster', 'printing', 'ritual', 'theolog'],
  economic: ['customs', 'labour', 'mining', 'production', 'property', 'tax', 'trade'],
  political: ['administration', 'censor', 'diet', 'diplomac', 'power', 'sovereignty', 'treat'],
  historiographical: ['historian', 'historiograph', 'interpretation', 'narrative', 'polemic'],
  sociological: ['career', 'diaspora', 'network', 'publication', 'textbook'],
  mythological: ['cartouche', 'commemoration', 'foundation', 'iconograph', 'monument', 'myth', 'symbol'],
  philosophical: ['concept', 'continuity', 'inference', 'normative', 'premise'],
  methodological: ['comparison', 'method', 'precision', 'quantitat', 'reproducib', 'sampling'],
};

/** Dimension suggestions for a claim's title, with the reason the editor sees. */
export function suggestDimensions(title: string): { dimensions: Dimension[]; reason: string } {
  const words = title.toLowerCase().split(/[^\p{L}]+/u).filter(Boolean);
  const hits: [Dimension, string][] = [];
  for (const dimension of ANALYTICAL_DIMENSION_VALUES) {
    const word = words.find((w) => DIMENSION_CUES[dimension].some((cue) => w.startsWith(cue)));
    if (word !== undefined) hits.push([dimension, word]);
  }
  if (hits.length === 0) return { dimensions: [], reason: 'no cue from FRAMEWORK.md matched the title; tag by hand' };
  return { dimensions: hits.map(([d]) => d), reason: `title words: ${hits.map(([d, w]) => `"${w}" (${d})`).join(', ')}` };
}

export type SuggestionKind = 'dimensions' | 'key_claim' | 'evidence_tier' | 'bias_audit' | 'citation';

export interface Suggestion {
  id: string;
  kind: SuggestionKind;
  /** The record the suggestion is about: an evidence record, or a source. */
  target: string;
  /** What `--accept` would write; null when only a person can supply the value. */
  value: string[] | string | null;
  reason: string;
  suggested_by: 'tool';
  state: 'pending';
}

export interface Confirmed extends Omit<Suggestion, 'state'> {
  state: 'confirmed';
  confirmed_by: string;
  confirmed_on: string;
}

export interface PrecheckReport {
  essay: string;
  suggestions: Suggestion[];
  confirmed: Confirmed[];
  /** ADR 0025 §7: the confirmations a reviewer checks again; if one fails, every confirmation in the essay is reopened. */
  recheck: string[];
}

/** The kinds `--accept` can write. The rest name a gap only a person can fill (ADR 0027 §3: the editor assigns an evidence tier). */
const ACCEPTABLE: ReadonlySet<SuggestionKind> = new Set(['dimensions', 'key_claim']);

const ids = (value: unknown): string[] => (Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string') : []);
const untagged = (record: RegistryRecord | undefined) => record?.family === 'evidence' && ids(record.analytical_dimensions).length === 0;
const bodyTags = (essay: RegistryRecord) => (essay.body as EssayBody | undefined)?.tags ?? [];

/** The suggestions for one essay, numbered s1, s2, … in a fixed order. */
export function precheck(records: readonly RegistryRecord[], essayId: string, options: { researchFiles?: ReadonlySet<string> }): { suggestions: Suggestion[] } {
  const index = new Map(records.map((r) => [r.id, r]));
  const essay = index.get(essayId);
  if (essay?.family !== 'essay') throw new Error(`${essayId} is not an essay`);
  const found: Omit<Suggestion, 'id'>[] = [];
  const add = (kind: SuggestionKind, target: string, value: Suggestion['value'], reason: string) =>
    found.push({ kind, target, value, reason, suggested_by: 'tool', state: 'pending' });

  // The claims the gate holds to the framework for this tier (ADR 0028 §5–6); a field note and an inherited essay have none.
  const tier = essay.tier;
  const keys = ids(essay.key_claims);
  const scoped = tier === 'research_essay' ? [...citedEvidence(essay)] : tier === 'essay' ? keys : [];

  for (const id of scoped) {
    const claim = index.get(id);
    if (!untagged(claim)) continue;
    const { dimensions, reason } = suggestDimensions(typeof claim!.title === 'string' ? claim!.title : '');
    add('dimensions', id, dimensions, reason);
  }

  if (tier === 'essay' && keys.length === 0 && stageAtLeast(essay.stage, 'Research')) {
    const counts = new Map<string, number>();
    for (const tag of bodyTags(essay)) if (tag.tag === 'Cite' && tag.props.evidence) counts.set(tag.props.evidence, (counts.get(tag.props.evidence) ?? 0) + 1);
    const candidates = [...citedEvidence(essay)].filter((id) => index.get(id)?.family === 'evidence');
    // most cited first; ties keep the essay's own order
    candidates.sort((a, b) => (counts.get(b) ?? 0) - (counts.get(a) ?? 0));
    for (const id of candidates) {
      const n = counts.get(id) ?? 0;
      add('key_claim', id, id, n === 0 ? 'listed in the essay’s evidence, not cited in the body' : `cited ${n} time${n === 1 ? '' : 's'} in the body`);
    }
  }

  // The bias audit is asked from Draft (ADR 0027 §4), so the pre-check asks then too.
  if (scoped.length > 0 && stageAtLeast(essay.stage, 'Draft')) {
    const sources = new Set<string>();
    for (const id of scoped) {
      const claim = index.get(id);
      if (claim?.family === 'evidence' && typeof claim.source === 'string') sources.add(claim.source);
    }
    for (const id of sources) {
      const source = index.get(id);
      if (source?.family !== 'source') continue;
      if (source.evidence_tier === undefined) {
        add('evidence_tier', id, null, 'the source has no evidence_tier; the editor assigns one (ADR 0027 §3)');
      } else if (source.evidence_tier === 'G') {
        const pointers = Array.isArray(source.bias_audit) ? source.bias_audit : [];
        if (!pointers.some((p) => pointerProblem(p, options.researchFiles) === null)) {
          const problem = pointers.length === 0 ? 'no bias_audit entry' : pointerProblem(pointers[0], options.researchFiles);
          add('bias_audit', id, null, `modern scholarship (tier G) needs a scored bias audit before review: ${problem}`);
        }
      }
    }
  }

  const seen = new Set<string>();
  for (const tag of bodyTags(essay)) {
    const id = tag.props.evidence;
    if ((tag.tag !== 'Cite' && tag.tag !== 'EvidencePanel') || !id || seen.has(id)) continue;
    seen.add(id);
    if (index.get(id)?.family !== 'evidence') add('citation', id, null, `the body cites ${id} (line ${tag.line}), which is not an evidence record`);
  }

  return { suggestions: found.map((s, i) => ({ id: `s${i + 1}`, ...s })) };
}

/** ADR 0025 §7: one confirmation in five, at least one, always the same ones for the same list. */
export function recheckSample(confirmed: readonly { id: string }[]): string[] {
  return confirmed.filter((_, i) => i % 5 === 0).map((c) => c.id);
}

const NOT_A_PERSON = /^(tool|ai|claude|bot)$/i;

function reportFile(rootDir: string, essayId: string): string {
  return path.join(rootDir, 'reports', 'precheck', `${essayId.split(':').pop()}.json`);
}

async function readReport(file: string): Promise<PrecheckReport | undefined> {
  try {
    return JSON.parse(await readFile(file, 'utf8')) as PrecheckReport;
  } catch {
    return undefined;
  }
}

async function writeReport(file: string, report: PrecheckReport): Promise<void> {
  await mkdir(path.dirname(file), { recursive: true });
  await writeAtomic(file, `${JSON.stringify(report, null, 2)}\n`);
}

function counted(n: number, word: string): string {
  return `${n} ${word}${n === 1 ? '' : 's'}`;
}

/** `registry precheck <essay>`: writes the report, keeping earlier confirmations. Records are not touched. */
export async function runPrecheck(rootDir: string, essayId: string): Promise<CommandResult> {
  const loaded = await loadRegistry(rootDir);
  const essay = loaded.records.find((r) => r.id === essayId);
  if (essay?.family !== 'essay') return { code: 2, stdout: '', stderr: `registry precheck: ${essayId} is not an essay in this registry\n` };
  const file = reportFile(rootDir, essayId);
  const confirmed = (await readReport(file))?.confirmed ?? [];
  const done = new Set(confirmed.map((c) => `${c.kind} ${c.target}`));
  const taken = new Set(confirmed.map((c) => c.id));
  let next = 1;
  const fresh = precheck(loaded.records, essayId, { researchFiles: loaded.researchFiles })
    .suggestions.filter((s) => !done.has(`${s.kind} ${s.target}`))
    .map((s) => {
      while (taken.has(`s${next}`)) next++;
      return { ...s, id: `s${next++}` };
    });
  await writeReport(file, { essay: essayId, suggestions: fresh, confirmed, recheck: recheckSample(confirmed) });
  const rel = path.relative(rootDir, file).split(path.sep).join('/');
  const lines = [`registry precheck: ${counted(fresh.length, 'suggestion')} for ${essayId}, written to ${rel}; no record was changed`];
  for (const s of fresh) lines.push(`  ${s.id} ${s.kind} ${s.target}${s.value === null ? ' (by hand)' : ` -> ${JSON.stringify(s.value)}`}: ${s.reason}`);
  return { code: 0, stdout: `${lines.join('\n')}\n`, stderr: '' };
}

/**
 * `registry precheck <essay> --accept s1,s2 --by <person>`: writes the accepted values into their
 * records (comments kept) and moves them to `confirmed`, stamped with who confirmed them and when.
 */
export async function acceptSuggestions(rootDir: string, essayId: string, accept: string[], by: string, today = localToday()): Promise<CommandResult> {
  const refuse = (message: string): CommandResult => ({ code: 2, stdout: '', stderr: `registry precheck: ${message}\n` });
  const person = by.trim();
  if (!person || NOT_A_PERSON.test(person)) return refuse('--by must name the person confirming; a tool cannot confirm its own suggestion');
  const file = reportFile(rootDir, essayId);
  const report = await readReport(file);
  if (!report) return refuse(`no report for ${essayId}; run registry precheck ${essayId} first`);
  const chosen: Suggestion[] = [];
  for (const id of accept) {
    const s = report.suggestions.find((x) => x.id === id);
    if (!s) return refuse(`${id} is not a pending suggestion in the report`);
    if (!ACCEPTABLE.has(s.kind) || s.value === null || (Array.isArray(s.value) && s.value.length === 0)) {
      return refuse(`${id} (${s.kind}) cannot be accepted; a person supplies that by hand in the record`);
    }
    chosen.push(s);
  }
  const loaded = await loadRegistry(rootDir);
  const byId = new Map(loaded.records.map((r) => [r.id, r]));
  for (const s of chosen) {
    const record = byId.get(s.kind === 'key_claim' ? essayId : s.target);
    if (!record) return refuse(`${s.id}: ${s.target} is no longer in the registry; run registry precheck again`);
    const recordFile = path.join(rootDir, record.file);
    const doc = parseDocument(await readFile(recordFile, 'utf8'));
    if (s.kind === 'dimensions') {
      if (!untagged(record)) return refuse(`${s.id}: ${s.target} is already tagged; run registry precheck again`);
      doc.set('analytical_dimensions', doc.createNode(s.value));
    } else if (doc.has('key_claims')) doc.addIn(['key_claims'], s.target);
    else doc.set('key_claims', doc.createNode([s.target]));
    await writeAtomic(recordFile, doc.toString());
  }
  const stamped: Confirmed[] = chosen.map((s) => ({ ...s, state: 'confirmed', confirmed_by: person, confirmed_on: today }));
  const confirmed = [...report.confirmed, ...stamped];
  const accepted = new Set(accept);
  await writeReport(file, { essay: essayId, suggestions: report.suggestions.filter((s) => !accepted.has(s.id)), confirmed, recheck: recheckSample(confirmed) });
  return { code: 0, stdout: `registry precheck: ${person} confirmed ${counted(stamped.length, 'suggestion')} (${accept.join(', ')}) for ${essayId}\n`, stderr: '' };
}

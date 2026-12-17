import { ACCENT_SLOTS } from '../accent-slots.js';
import { isEdtf } from '../dates.js';
import type { BodyTag, EssayBody } from '../essay-body.js';
import { isPublic } from '../publication.js';
import { ESSAY_TIER_VALUES } from '../schemas/shared.js';
import { ESSAY_STAGES, stageAtLeast, type EssayStage } from '../stages.js';
import type { RegistryRecord } from '../types.js';
import { defineRule, type Finding, type Rule, type RuleContext } from './framework.js';

/*
 * The essay stage rules (spec 003 contracts/essay-rule-ids.md). They are stage checks, not lifecycle
 * severities: each applies from its own stage onward and is always an error there, so each rule is
 * `from: 'always'` and gates itself on the essay's `stage` through `stages.ts`. The lifecycle an
 * essay is allowed to have is a different rule (`LIFE-ESSAY-DERIVED`).
 */

type Check = (essay: RegistryRecord, ctx: RuleContext) => Omit<Finding, 'record'>[];

/** A rule that runs `check` on every essay at `from` or later. */
function stageRule(id: string, from: EssayStage, check: Check): Rule {
  return defineRule({
    id,
    from: 'always',
    check: (ctx) => {
      const findings: Finding[] = [];
      for (const essay of ctx.records) {
        if (essay.family !== 'essay' || !stageAtLeast(essay.stage, from)) continue;
        for (const found of check(essay, ctx)) findings.push({ record: essay, ...found });
      }
      return findings;
    },
  });
}

const isObject = (value: unknown): value is Record<string, unknown> => value !== null && typeof value === 'object' && !Array.isArray(value);
const present = (value: unknown): value is string => typeof value === 'string' && value.trim() !== '';
const idsOf = (value: unknown): string[] => (Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string') : []);
const bodyOf = (essay: RegistryRecord): EssayBody | undefined => (isObject(essay.body) ? (essay.body as unknown as EssayBody) : undefined);
const tagsOf = (essay: RegistryRecord, ...names: BodyTag['tag'][]): BodyTag[] => (bodyOf(essay)?.tags ?? []).filter((t) => names.includes(t.tag));

/** A named, dated person: `{by, on}` with a name and an EDTF date. */
function namedAndDated(value: unknown): string | null {
  if (!isObject(value)) return 'an object with by and on';
  if (!present(value.by)) return 'a non-empty by';
  if (!present(value.on) || !isEdtf(value.on)) return 'a valid EDTF on';
  return null;
}

export const essayQuestion = stageRule('ESSAY-QUESTION', 'Concept', (essay) =>
  present(essay.question) ? [] : [{ field: 'question', value: essay.question ?? null, expected: 'the question the essay asks' }],
);

export const essayRooms = stageRule('ESSAY-ROOMS', 'Concept', (essay, { index }) => {
  const rooms = isObject(essay.rooms) ? essay.rooms : {};
  const findings: Omit<Finding, 'record'>[] = [];
  const primary = rooms.primary;
  if (!present(primary) || index.get(primary)?.family !== 'room') {
    findings.push({ field: 'rooms.primary', value: primary ?? null, expected: 'a primary room' });
  }
  const secondary = idsOf(rooms.secondary);
  if (secondary.length > 2) findings.push({ field: 'rooms.secondary', value: secondary, expected: 'at most two secondary rooms' });
  for (const id of secondary) {
    if (index.get(id)?.family !== 'room') findings.push({ field: 'rooms.secondary', value: id, expected: 'a room' });
    else if (id === primary) findings.push({ field: 'rooms.secondary', value: id, expected: 'a secondary room other than the primary' });
  }
  return findings;
});

/** The first thing wrong with a stage history, or null: contiguous from Concept, each stage once, named and dated, ending at `stage`. */
function historyProblem(essay: RegistryRecord): string | null {
  const history = essay.stage_history;
  if (!Array.isArray(history) || history.length === 0) return 'a stage_history with an entry for each stage reached';
  for (const [i, entry] of history.entries()) {
    if (!isObject(entry)) return `entry ${i + 1} as an object with stage, on and by`;
    if (entry.stage !== ESSAY_STAGES[i]) {
      return i === 0 ? 'a history that starts at Concept' : `${ESSAY_STAGES[i]} as entry ${i + 1}, with no stage skipped or repeated`;
    }
    if (!present(entry.on) || !isEdtf(entry.on)) return `a valid date on ${String(entry.stage)}`;
    if (!present(entry.by)) return `a name in by on ${String(entry.stage)}`;
  }
  const last = (history.at(-1) as Record<string, unknown>).stage;
  return last === essay.stage ? null : `a last entry equal to the current stage ${String(essay.stage)}`;
}

export const essayHistory = stageRule('ESSAY-HISTORY', 'Concept', (essay) => {
  const problem = historyProblem(essay);
  return problem ? [{ field: 'stage_history', value: essay.stage_history ?? null, expected: problem }] : [];
});

export const essayAccent = stageRule('ESSAY-ACCENT', 'Concept', (essay) =>
  essay.accent === undefined || (ACCENT_SLOTS as readonly string[]).includes(String(essay.accent))
    ? []
    : [{ field: 'accent', value: essay.accent, expected: `one of ${ACCENT_SLOTS.join(' | ')}` }],
);

/*
 * ADR 0025 §2: the author may propose a tier at Concept; on leaving Concept the editor has
 * confirmed it, with a reason. An unknown tier is wrong at any stage.
 */
export const essayTier = stageRule('ESSAY-TIER', 'Concept', (essay) => {
  const tier = essay.tier;
  if (tier !== undefined && !(ESSAY_TIER_VALUES as readonly unknown[]).includes(tier)) {
    return [{ field: 'tier', value: tier, expected: `one of ${ESSAY_TIER_VALUES.join(' | ')}` }];
  }
  if (!stageAtLeast(essay.stage, 'Corpus')) return [];
  if (tier === undefined) return [{ field: 'tier', value: null, expected: 'a tier confirmed by the editor on leaving Concept' }];
  const findings: Omit<Finding, 'record'>[] = [];
  if (!present(essay.tier_reason)) findings.push({ field: 'tier_reason', value: essay.tier_reason ?? null, expected: 'the reason for the tier' });
  const problem = namedAndDated(essay.tier_confirmed);
  if (problem) findings.push({ field: 'tier_confirmed', value: essay.tier_confirmed ?? null, expected: `the editor's confirmation of the tier: ${problem}` });
  return findings;
});

/** The field-note boundary (ADR 0025 §1, grill Q9). */
export const FIELD_NOTE_MAX_WORDS = 2500;
export const FIELD_NOTE_MAX_MAPS = 3;

const wordCount = (text: string) => (text.trim() === '' ? 0 : text.trim().split(/\s+/).length);

export const essayFieldNote = stageRule('ESSAY-FIELD-NOTE', 'Corpus', (essay) => {
  if (essay.tier !== 'field_note') return [];
  const findings: Omit<Finding, 'record'>[] = [];
  const maps = idsOf(essay.maps);
  if (maps.length > FIELD_NOTE_MAX_MAPS) findings.push({ field: 'maps', value: maps, expected: `at most ${FIELD_NOTE_MAX_MAPS} maps in a field note` });
  if (Array.isArray(essay.interactions) && essay.interactions.length > 0) {
    findings.push({ field: 'interactions', value: essay.interactions, expected: 'shared components only: a field note declares no bespoke interaction' });
  }
  const body = bodyOf(essay);
  if (body?.exists) {
    const count = wordCount(body.text);
    if (count > FIELD_NOTE_MAX_WORDS) findings.push({ field: 'body', value: count, expected: `at most ${FIELD_NOTE_MAX_WORDS} words in a field note` });
  }
  return findings;
});

/**
 * ADR 0026 §2 (remediated, analysis D1): an inherited essay's old address is its `legacy_url`, the
 * field the redirects and ESSAY-CROSSLINK already read, and `first_published_on` is the day the first
 * edition published it. No other tier carries `first_published_on`.
 */
export const essayInherited = stageRule('ESSAY-INHERITED', 'Concept', (essay) => {
  const first = essay.first_published_on;
  if (essay.tier !== 'inherited') {
    return first === undefined ? [] : [{ field: 'first_published_on', value: first, expected: 'first_published_on only on an essay of tier inherited' }];
  }
  const findings: Omit<Finding, 'record'>[] = [];
  if (!present(essay.legacy_url)) findings.push({ field: 'legacy_url', value: essay.legacy_url ?? null, expected: 'the first-edition address of the inherited essay' });
  if (!present(first) || !isEdtf(first)) findings.push({ field: 'first_published_on', value: first ?? null, expected: 'a valid EDTF date: when the first edition published it' });
  return findings;
});

/** ADR 0003 §5 item 3: the day hypotheses became a gate rule; a research essay that reached Research before it is not re-checked. */
export const HYPOTHESES_FROM = '2026-11-29';

/** The day the essay's history records it reaching `stage`, if it has. */
function reachedOn(essay: RegistryRecord, stage: EssayStage): string | undefined {
  if (!Array.isArray(essay.stage_history)) return undefined;
  const entry = essay.stage_history.find((e) => isObject(e) && e.stage === stage) as Record<string, unknown> | undefined;
  return typeof entry?.on === 'string' ? entry.on : undefined;
}

/** ADR 0028 §7: the day the key-claim checks of the essay tier began; an essay that reached Research before it is not re-checked. */
export const KEY_CLAIMS_FROM = '2026-11-30';
/** ADR 0028 §3: key claims rated this low are contested, and need competing hypotheses. */
const CONTESTED: readonly unknown[] = ['possible', 'conjectural', 'unsupported'];

/** Whether an essay-tier essay is held to ADR 0028: it reached Research on or after KEY_CLAIMS_FROM. */
function keyClaimsApply(essay: RegistryRecord): boolean {
  if (essay.tier !== 'essay' || !stageAtLeast(essay.stage, 'Research')) return false;
  const reached = reachedOn(essay, 'Research');
  return reached === undefined || reached.slice(0, 10) >= KEY_CLAIMS_FROM;
}

/** Every evidence ID the essay cites: its `evidence` list and its body's claim citations. */
export function citedEvidence(essay: RegistryRecord): Set<string> {
  return new Set([...idsOf(essay.evidence), ...tagsOf(essay, 'Cite', 'EvidencePanel').map((t) => t.props.evidence ?? '')].filter((id) => id !== ''));
}

export const essayHypotheses = stageRule('ESSAY-HYPOTHESES', 'Research', (essay, { index }) => {
  if (essay.tier === 'essay') {
    if (!keyClaimsApply(essay)) return [];
    // ADR 0028 §3: each contested key claim is named by two or more hypotheses
    const listed = Array.isArray(essay.hypotheses) ? essay.hypotheses : [];
    const findings: Omit<Finding, 'record'>[] = [];
    for (const id of idsOf(essay.key_claims)) {
      const claim = index.get(id);
      if (claim?.family !== 'evidence' || !CONTESTED.includes(claim.confidence)) continue;
      const naming = listed.filter((h) => isObject(h) && Array.isArray(h.claims) && h.claims.includes(id) && present(h.statement) && present(h.weakened_by));
      if (naming.length < 2) findings.push({ field: 'hypotheses', value: id, expected: `two or more hypotheses, each with what would weaken it, naming this key claim rated ${String(claim.confidence)}` });
    }
    return findings;
  }
  if (essay.tier !== 'research_essay') return [];
  const reached = reachedOn(essay, 'Research');
  if (reached !== undefined && reached.slice(0, 10) < HYPOTHESES_FROM) return [];
  const listed = essay.hypotheses;
  if (!Array.isArray(listed) || listed.length < 2) {
    return [{ field: 'hypotheses', value: listed ?? null, expected: 'at least two competing hypotheses, each with what would weaken it' }];
  }
  const findings: Omit<Finding, 'record'>[] = [];
  for (const [i, h] of listed.entries()) {
    if (!isObject(h)) {
      findings.push({ field: `hypotheses[${i}]`, value: h, expected: 'an object with statement and weakened_by' });
      continue;
    }
    if (!present(h.statement)) findings.push({ field: `hypotheses[${i}].statement`, value: h.statement ?? null, expected: 'the hypothesis' });
    if (!present(h.weakened_by)) findings.push({ field: `hypotheses[${i}].weakened_by`, value: h.weakened_by ?? null, expected: 'what would weaken it' });
  }
  return findings;
});

/** ADR 0028 §2: past this many key claims the piece is probably a research essay. */
export const KEY_CLAIMS_WARN_ABOVE = 15;

/**
 * ADR 0028 §2 and §4: field notes and inherited essays declare no key claims (at once, at any stage);
 * from Research a key claim is one the essay cites; and an essay-tier essay held to ADR 0028 names at
 * least one, each rated (not `unknown`) and tagged with an analytical dimension.
 */
export const essayKeyClaims = stageRule('ESSAY-KEY-CLAIMS', 'Concept', (essay, { index }) => {
  const keys = idsOf(essay.key_claims);
  if (essay.tier === 'field_note' || essay.tier === 'inherited') {
    return keys.length === 0 ? [] : [{ field: 'key_claims', value: keys, expected: `no key claims on an essay of tier ${String(essay.tier)} (ADR 0028 §4)` }];
  }
  if (!stageAtLeast(essay.stage, 'Research')) return [];
  const findings: Omit<Finding, 'record'>[] = [];
  const cited = citedEvidence(essay);
  for (const id of keys) {
    if (!cited.has(id)) findings.push({ field: 'key_claims', value: id, expected: 'a key claim the essay also cites (evidence or the body)' });
  }
  if (!keyClaimsApply(essay)) return findings;
  if (keys.length === 0) return [...findings, { field: 'key_claims', value: essay.key_claims ?? null, expected: 'at least one key claim: a claim the argument depends on' }];
  if (keys.length > KEY_CLAIMS_WARN_ABOVE) {
    findings.push({ field: 'key_claims', value: keys.length, expected: `at most ${KEY_CLAIMS_WARN_ABOVE} key claims; more suggests a research essay`, from: 'never' });
  }
  for (const id of keys) {
    const claim = index.get(id);
    if (claim?.family !== 'evidence') continue; // REF-UNKNOWN and REF-FAMILY report it
    if (claim.confidence === undefined || claim.confidence === 'unknown') findings.push({ field: 'key_claims', value: id, expected: 'a rated key claim (a confidence other than unknown)' });
    const dimensions = claim.analytical_dimensions;
    if (!Array.isArray(dimensions) || dimensions.length === 0) findings.push({ field: 'key_claims', value: id, expected: 'a key claim tagged with at least one analytical dimension' });
  }
  return findings;
});

export const essayCorpus = stageRule('ESSAY-CORPUS', 'Corpus', (essay, { index }) => {
  const maps = idsOf(essay.maps);
  if (maps.length === 0) return [{ field: 'maps', value: essay.maps ?? null, expected: 'at least one map in the corpus' }];
  const findings: Omit<Finding, 'record'>[] = [];
  for (const id of maps) {
    const map = index.get(id);
    if (!map) findings.push({ field: 'maps', value: id, expected: 'a map that resolves' });
    else if (!isObject(map.rights)) findings.push({ field: 'maps', value: id, expected: 'a map with a rights state' });
  }
  return findings;
});

/*
 * ADR 0025 §3 and §6, ADR 0026 §2: a field note's draft satisfies Research and Outline, and an
 * inherited essay shows these gaps as open items. For those tiers the findings are warnings at every
 * lifecycle (`never`); for the essay and research tiers they stay errors.
 */
const LIGHTER_TIERS: readonly unknown[] = ['field_note', 'inherited'];
const scopedToTier = (essay: RegistryRecord, findings: Omit<Finding, 'record'>[]): Omit<Finding, 'record'>[] =>
  LIGHTER_TIERS.includes(essay.tier) ? findings.map((f) => ({ ...f, from: 'never' as const })) : findings;

export const essayResearch = stageRule('ESSAY-RESEARCH', 'Research', (essay, { index }) => {
  const findings: Omit<Finding, 'record'>[] = [];
  const evidence = idsOf(essay.evidence);
  if (evidence.length === 0) findings.push({ field: 'evidence', value: essay.evidence ?? null, expected: 'evidence for the argument' });
  for (const id of evidence) {
    const record = index.get(id);
    if (record && !(isObject(record.locator) && present(record.locator.value))) {
      findings.push({ field: 'evidence', value: id, expected: 'evidence that carries a locator' });
    }
  }
  if (essay.open_questions === undefined) findings.push({ field: 'open_questions', value: null, expected: 'an open_questions list, even if empty' });
  return scopedToTier(essay, findings);
});

export const essayOutline = stageRule('ESSAY-OUTLINE', 'Outline', (essay) =>
  present(essay.thesis) ? [] : scopedToTier(essay, [{ field: 'thesis', value: essay.thesis ?? null, expected: 'the thesis' }]),
);

export const essayInteraction = stageRule('ESSAY-INTERACTION', 'Outline', (essay, { index }) => {
  const findings: Omit<Finding, 'record'>[] = [];
  const declared = essay.interactions === undefined ? [] : essay.interactions;
  if (!Array.isArray(declared)) return [{ field: 'interactions', value: declared, expected: 'a list of interaction declarations' }];
  const ids = new Set<string>();
  // ADR 0026 §2: an inherited essay's interactions are exempt from Principle IV until it is upgraded; they still need an id
  const exempt = essay.tier === 'inherited';
  for (const [i, d] of declared.entries()) {
    const at = `interactions[${i}]`;
    if (!isObject(d)) {
      findings.push({ field: at, value: d, expected: 'an object with id, question, evidence and interpretation' });
      continue;
    }
    if (!present(d.id)) findings.push({ field: `${at}.id`, value: d.id ?? null, expected: 'an id the body can refer to' });
    else if (ids.has(d.id)) findings.push({ field: `${at}.id`, value: d.id, expected: 'an id used once in this essay' });
    else ids.add(d.id);
    if (exempt) continue;
    if (!present(d.question)) findings.push({ field: `${at}.question`, value: d.question ?? null, expected: 'the question the interaction asks' });
    if (!present(d.interpretation)) findings.push({ field: `${at}.interpretation`, value: d.interpretation ?? null, expected: 'the expected interpretation' });
    const evidence = idsOf(d.evidence);
    if (evidence.length === 0) findings.push({ field: `${at}.evidence`, value: d.evidence ?? null, expected: 'at least one evidence id' });
    for (const id of evidence) {
      if (index.get(id)?.family !== 'evidence') findings.push({ field: `${at}.evidence`, value: id, expected: 'an evidence record that resolves' });
    }
  }
  const body = bodyOf(essay);
  if (body?.exists) {
    const used = new Set<string>();
    for (const tag of tagsOf(essay, 'Interaction')) {
      const id = tag.props.id;
      if (id === undefined) continue;
      used.add(id);
      if (!ids.has(id)) findings.push({ field: 'body', value: id, expected: 'an <Interaction id> declared in interactions[]' });
    }
    if (stageAtLeast(essay.stage, 'Build')) {
      for (const id of ids) {
        if (!used.has(id)) findings.push({ field: 'interactions', value: id, expected: 'a declared interaction the body uses' });
      }
    }
  }
  return findings;
});

export const essayDraft = stageRule('ESSAY-DRAFT', 'Draft', (essay, { index }) => {
  if (!bodyOf(essay)?.exists) return [{ field: 'body', value: null, expected: 'an .mdx body beside the record' }];
  const findings: Omit<Finding, 'record'>[] = [];
  const seen = new Set<string>();
  for (const tag of tagsOf(essay, 'Cite', 'EvidencePanel')) {
    const id = tag.props.evidence ?? '';
    if (seen.has(id)) continue;
    seen.add(id);
    const cited = index.get(id);
    if (cited?.family !== 'evidence') {
      findings.push({ field: 'body', value: id || null, expected: `${tag.tag} naming an evidence record that resolves (line ${tag.line})` });
    } else if (typeof cited.source === 'string' && index.get(cited.source)?.is_finding_aid === true) {
      findings.push({ field: 'body', value: id, expected: 'evidence whose source is not a finding aid' });
    }
  }
  return findings;
});

/** ADR 0027: the day the bias audit became a gate rule; a research essay that reached Draft before it is not re-checked. */
export const BIAS_AUDIT_FROM = '2026-11-29';
const SHEET = /^docs\/research\/.+\.md$/;

/** The first thing missing from a bias-audit pointer, or null when it is complete (ADR 0027 §2). */
export function pointerProblem(entry: unknown, files: ReadonlySet<string> | undefined): string | null {
  if (!isObject(entry)) return 'an object with sheet, unit, scored_by and scored_on';
  if (!present(entry.sheet) || !SHEET.test(entry.sheet)) return 'a sheet: a Markdown file under docs/research/';
  if (!present(entry.unit)) return 'the unit audited (chapter or section, with pages)';
  if (!present(entry.scored_by)) return 'the person who scored the sheet';
  if (!present(entry.scored_on) || !isEdtf(entry.scored_on)) return 'the day it was scored (EDTF)';
  if (files && !files.has(entry.sheet)) return `a sheet that exists (${entry.sheet} was not found)`;
  return null;
}

/**
 * ADR 0027 §4: from Draft, every tier-G source a research essay cites through its evidence (the
 * `evidence` list and the body's claim citations) has a complete pointer to a scored sheet that
 * exists. A cited source without `evidence_tier` is reported too: the gate cannot tell whether it
 * needs an audit. The sheet's scores are never read here.
 */
export const essayBiasAudit = stageRule('ESSAY-BIAS-AUDIT', 'Draft', (essay, { index, options }) => {
  let evidenceIds: Set<string>;
  if (essay.tier === 'essay') {
    // ADR 0028 §6: the essay tier audits only the sources behind its key claims
    if (!keyClaimsApply(essay)) return [];
    evidenceIds = new Set(idsOf(essay.key_claims));
  } else {
    if (essay.tier !== 'research_essay') return [];
    const reached = reachedOn(essay, 'Draft');
    if (reached !== undefined && reached.slice(0, 10) < BIAS_AUDIT_FROM) return [];
    evidenceIds = citedEvidence(essay);
  }
  const sources = new Set<string>();
  for (const id of evidenceIds) {
    const cited = index.get(id);
    if (cited?.family === 'evidence' && typeof cited.source === 'string') sources.add(cited.source);
  }
  const findings: Omit<Finding, 'record'>[] = [];
  for (const id of sources) {
    const source = index.get(id);
    if (source?.family !== 'source') continue; // REF-UNKNOWN and REF-FAMILY report it
    if (source.evidence_tier === undefined) {
      findings.push({ field: 'sources', value: id, expected: 'an evidence_tier on the cited source, so the gate knows whether it needs a bias audit' });
      continue;
    }
    if (source.evidence_tier !== 'G') continue;
    const pointers = Array.isArray(source.bias_audit) ? source.bias_audit : [];
    if (pointers.some((p) => pointerProblem(p, options.researchFiles) === null)) continue;
    const first = pointers.length === 0 ? 'a bias_audit entry' : pointerProblem(pointers[0], options.researchFiles);
    findings.push({ field: 'sources', value: id, expected: `a scored bias audit of this tier-G source: ${first}` });
  }
  return findings;
});

export const essayBodyDynamic = stageRule('ESSAY-BODY-DYNAMIC', 'Draft', (essay) =>
  (bodyOf(essay)?.tags ?? [])
    .filter((tag) => tag.dynamic.length > 0)
    .map((tag) => ({
      field: 'body',
      value: { tag: tag.tag, line: tag.line, props: tag.dynamic },
      expected: 'framework tag props that are string literals',
    })),
);

export const essayBuild = stageRule('ESSAY-BUILD', 'Build', (essay, { index }) => {
  const findings: Omit<Finding, 'record'>[] = [];
  for (const field of ['layers', 'bibliography'] as const) {
    for (const id of idsOf(essay[field])) {
      if (!index.has(id)) findings.push({ field, value: id, expected: `a ${field === 'layers' ? 'layer' : 'bibliography entry'} that resolves` });
    }
  }
  const seen = new Set<string>();
  for (const tag of tagsOf(essay, 'MapFigure')) {
    const id = tag.props.map ?? '';
    if (seen.has(id)) continue;
    seen.add(id);
    if (index.get(id)?.family !== 'map') findings.push({ field: 'body', value: id || null, expected: `a map that exists (MapFigure, line ${tag.line})` });
  }
  return findings;
});

/** The review sign-offs a published essay needs (ADR 0010), whatever its tier but inherited. */
export const SIGNOFFS = ['historical', 'cartographic', 'data'] as const;

export const essaySignoff = stageRule('ESSAY-SIGNOFF', 'Publish', (essay) => {
  const findings: Omit<Finding, 'record'>[] = [];
  const signoffs = isObject(essay.signoffs) ? essay.signoffs : {};
  // ADR 0026 §2 (remediated, analysis I1): an inherited essay is published under its banner without the
  // current review, so one named person signs that its eligibility screen was done
  const kinds: readonly string[] = essay.tier === 'inherited' ? ['inheritance'] : SIGNOFFS;
  for (const kind of kinds) {
    const problem = namedAndDated(signoffs[kind]);
    if (problem) findings.push({ field: `signoffs.${kind}`, value: signoffs[kind] ?? null, expected: `${kind} sign-off: ${problem}` });
  }
  if (essay.design_qa_passed !== true) findings.push({ field: 'design_qa_passed', value: essay.design_qa_passed ?? null, expected: 'design QA passed' });
  return findings;
});

/** ADR 0025 §4: days between freezing a draft for review and the self-review sign-offs, by tier. */
export const COOLING_OFF_DAYS: Readonly<Record<string, number>> = { field_note: 2, essay: 7, research_essay: 14 };
/** The day ADR 0025 took effect: an essay that reached Publish before it is not re-checked. */
export const COOLING_OFF_FROM = '2026-11-29';

const DAY = /^\d{4}-\d{2}-\d{2}$/;
const dayNumber = (day: string) => Date.UTC(Number(day.slice(0, 4)), Number(day.slice(5, 7)) - 1, Number(day.slice(8, 10))) / 86_400_000;

export const essayCoolingOff = stageRule('ESSAY-COOLING-OFF', 'Publish', (essay) => {
  const days = COOLING_OFF_DAYS[String(essay.tier)];
  if (days === undefined) return []; // inherited (no current review) or an unknown tier (ESSAY-TIER reports it)
  const reached = reachedOn(essay, 'Publish');
  if (reached !== undefined && reached.slice(0, 10) < COOLING_OFF_FROM) return [];
  const frozen = essay.review_frozen_on;
  if (typeof frozen !== 'string' || !DAY.test(frozen) || !isEdtf(frozen)) {
    return [{ field: 'review_frozen_on', value: frozen ?? null, expected: 'the day the draft was frozen for review (YYYY-MM-DD)' }];
  }
  const earliest = dayNumber(frozen) + days;
  const signoffs = isObject(essay.signoffs) ? essay.signoffs : {};
  const findings: Omit<Finding, 'record'>[] = [];
  for (const kind of SIGNOFFS) {
    const signed = isObject(signoffs[kind]) ? signoffs[kind].on : undefined;
    if (typeof signed !== 'string' || !DAY.test(signed)) continue; // ESSAY-SIGNOFF reports a missing or malformed date
    if (dayNumber(signed) < earliest) {
      findings.push({ field: `signoffs.${kind}`, value: signed, expected: `a ${kind} sign-off at least ${days} days after review_frozen_on ${frozen}` });
    }
  }
  return findings;
});

/** ADR 0025 §5: `v1`, `v1.1`: a major version for an argument change or a tier upgrade, a minor one for corrections. */
const VERSION = /^v\d+(\.\d+)?$/;

export const essayVersion = stageRule('ESSAY-VERSION', 'Publish', (essay) => {
  const version = essay.version;
  if (typeof version !== 'string' || !VERSION.test(version)) {
    return [{ field: 'version', value: version ?? null, expected: 'a version such as v1 or v1.1' }];
  }
  const log = essay.changelog;
  if (!Array.isArray(log) || log.length === 0) return [{ field: 'changelog', value: log ?? null, expected: 'a changelog with an entry for each version' }];
  const findings: Omit<Finding, 'record'>[] = [];
  for (const [i, e] of log.entries()) {
    const at = `changelog[${i}]`;
    if (!isObject(e)) {
      findings.push({ field: at, value: e, expected: 'an object with version, on and note' });
      continue;
    }
    if (typeof e.version !== 'string' || !VERSION.test(e.version)) findings.push({ field: `${at}.version`, value: e.version ?? null, expected: 'a version such as v1' });
    if (!present(e.on) || !isEdtf(e.on)) findings.push({ field: `${at}.on`, value: e.on ?? null, expected: 'a valid EDTF date' });
    if (!present(e.note)) findings.push({ field: `${at}.note`, value: e.note ?? null, expected: 'what changed' });
    // TCX-104: a superseded version keeps its page, built from the commit it was published at
    if (i < log.length - 1 && (typeof e.commit !== 'string' || !/^[0-9a-f]{7,40}$/.test(e.commit))) {
      findings.push({ field: `${at}.commit`, value: e.commit ?? null, expected: 'the commit this superseded version was published at (7 to 40 hex digits)' });
    }
  }
  const last = log.at(-1);
  if (isObject(last) && last.version !== version) findings.push({ field: 'changelog', value: last.version ?? null, expected: `a last entry for the current version ${version}` });
  return findings;
});

/** A version's major and minor numbers: `v1` is [1, 0], `v1.2` is [1, 2]. */
const versionParts = (v: string): [number, number] => {
  const [major, minor] = v.slice(1).split('.');
  return [Number(major), Number(minor ?? 0)];
};

/** What a finding about a revision block says: the field, its value and what it should be. */
export type RevisionFinding = Omit<Finding, 'record'>;

/**
 * ADR 0032 §1 and §5: what is wrong with an essay's `revision` block, judged from the record alone (the
 * change ledger and git are read elsewhere: `src/essays/revision.ts`). `today` (YYYY-MM-DD) refuses
 * sign-offs dated in the future. Empty when the block is ready to be folded, or when there is none.
 */
export function revisionBlockProblems(essay: Record<string, unknown>, today?: string): RevisionFinding[] {
  const revision = essay.revision;
  if (revision === undefined) return [];
  if (!isObject(revision)) {
    return [{ field: 'revision', value: revision, expected: 'a revision block with version, kind, base_commit, changes, note and signoffs' }];
  }
  const findings: RevisionFinding[] = [];
  const at = (field: string, expected: string) => findings.push({ field: `revision.${field}`, value: revision[field] ?? null, expected });
  const { version, kind } = revision;
  const published = typeof essay.version === 'string' && VERSION.test(essay.version) ? essay.version : undefined;
  if (typeof version !== 'string' || !VERSION.test(version)) at('version', 'a version such as v1.1 or v2');
  else if (published !== undefined) {
    const [major, minor] = versionParts(version);
    const [pMajor, pMinor] = versionParts(published);
    if (major < pMajor || (major === pMajor && minor <= pMinor)) at('version', `a version later than the published ${published}`);
    else if (kind === 'minor' && major !== pMajor) at('kind', `major, since ${published} to ${version} changes the major number`);
    else if (kind === 'major' && major === pMajor) at('kind', `minor, since ${published} to ${version} keeps the major number`);
  }
  if (kind !== 'minor' && kind !== 'major') at('kind', 'minor or major');
  if (typeof revision.base_commit !== 'string' || !/^[0-9a-f]{7,40}$/.test(revision.base_commit)) at('base_commit', 'the commit of the published body being revised (7 to 40 hex digits)');
  if (typeof revision.changes !== 'string' || !/^docs\/review\/[^/]+-changes\.md$/.test(revision.changes)) at('changes', 'the change ledger, docs/review/<slug>-<version>-changes.md');
  if (revision.register !== undefined && (typeof revision.register !== 'string' || !/^docs\/review\/[^/]+\.md$/.test(revision.register))) at('register', 'the review register, docs/review/<name>.md');
  if (!present(revision.note)) at('note', 'what changed, for the changelog');

  const signoffs = isObject(revision.signoffs) ? revision.signoffs : {};
  const kinds: readonly string[] = kind === 'major' ? (essay.tier === 'inherited' ? ['inheritance'] : SIGNOFFS) : ['editor'];
  let earliest: number | undefined;
  let frozen: unknown;
  if (kind === 'major') {
    frozen = revision.review_frozen_on;
    const days = COOLING_OFF_DAYS[String(essay.tier)] ?? 0;
    if (typeof frozen !== 'string' || !DAY.test(frozen) || !isEdtf(frozen)) at('review_frozen_on', 'the day the revision was frozen for review (YYYY-MM-DD)');
    else if (days > 0) earliest = dayNumber(frozen) + days;
  }
  for (const k of kinds) {
    const signoff = signoffs[k];
    const field = `signoffs.${k}`;
    if (namedAndDated(signoff) !== null || !isObject(signoff) || typeof signoff.on !== 'string' || !DAY.test(signoff.on)) {
      findings.push({ field: `revision.${field}`, value: signoff ?? null, expected: `${k === 'editor' ? 'an' : 'a'} ${k} sign-off with by and a date (on)` });
      continue;
    }
    if (today !== undefined && signoff.on > today) findings.push({ field: `revision.${field}`, value: signoff.on, expected: `a sign-off dated no later than today, ${today}` });
    else if (earliest !== undefined && dayNumber(signoff.on) < earliest) {
      findings.push({ field: `revision.${field}`, value: signoff.on, expected: `a ${k} sign-off at least ${COOLING_OFF_DAYS[String(essay.tier)]} days after review_frozen_on ${String(frozen)}` });
    }
  }
  return findings;
}

/**
 * ADR 0032 §2: `main` only ever holds published states. A `revision` block fails the gate wherever it is,
 * with its malformed fields named, so a branch preparing a revision stays red until it is folded. The
 * ledger and the fidelity against git are read by `essay:revision` and a test, not here: the gate is pure.
 */
export const essayRevision = stageRule('ESSAY-REVISION', 'Publish', (essay, { options }) => {
  if (essay.revision === undefined) return [];
  const today = options.now?.toISOString().slice(0, 10);
  const findings = revisionBlockProblems(essay, today);
  if (findings[0]?.field === 'revision') return findings; // not a block at all: one finding says so
  const version = isObject(essay.revision) ? essay.revision.version : essay.revision;
  const remains = findings.length === 0 ? 'the block is complete' : `fix the ${findings.length === 1 ? 'field' : `${findings.length} fields`} above`;
  findings.push({
    field: 'revision',
    value: version ?? null,
    expected: `no unpublished revision: ${remains}, then run \`npm run essay:revision -- ${String(essay.slug)}\` for the change ledger and the review, and \`--publish\` to fold it (ADR 0032)`,
  });
  return findings;
});

export const essayPublish = stageRule('ESSAY-PUBLISH', 'Publish', (essay) => {
  const findings: Omit<Finding, 'record'>[] = [];
  if (essay.release !== 'released') findings.push({ field: 'release', value: essay.release ?? null, expected: 'release: released' });
  if (!isEdtf(essay.published_on)) findings.push({ field: 'published_on', value: essay.published_on ?? null, expected: 'a valid EDTF date' });
  return findings;
});

export const essayBodyPublic = stageRule('ESSAY-BODY-PUBLIC', 'Publish', (essay, { index }) => {
  const findings: Omit<Finding, 'record'>[] = [];
  const seen = new Set<string>();
  /** Reports an entity that is not public, once; false when it was already seen or does not resolve (the business of ESSAY-DRAFT and ESSAY-BUILD). */
  const check = (id: string | undefined, expected: string): RegistryRecord | undefined => {
    const target = id === undefined ? undefined : index.get(id);
    if (id === undefined || !target || seen.has(id)) return undefined;
    seen.add(id);
    if (!isPublic(target)) findings.push({ field: 'body', value: id, expected });
    return target;
  };
  /** What the reader sees behind a piece of evidence is its source and that source's bibliography entry (FR-017). */
  const checkEvidence = (id: string | undefined, where: string) => {
    const evidence = check(id, `${where} naming a published and released entity`);
    if (!evidence) return;
    const source = check(typeof evidence.source === 'string' ? evidence.source : undefined, `${where} resting on a published and released source (evidence ${id})`);
    if (source) check(typeof source.entry === 'string' ? source.entry : undefined, `${where} resting on a published and released bibliography entry (source ${source.id})`);
  };
  for (const tag of tagsOf(essay, 'MapFigure', 'Cite', 'EvidencePanel')) {
    if (tag.tag === 'MapFigure') check(tag.props.map, `MapFigure naming a published and released entity (line ${tag.line})`);
    else checkEvidence(tag.props.evidence, `${tag.tag} (line ${tag.line})`);
  }
  for (const interaction of Array.isArray(essay.interactions) ? essay.interactions : []) {
    if (!isObject(interaction)) continue;
    for (const id of idsOf(interaction.evidence)) checkEvidence(id, `interaction ${String(interaction.id)}`);
  }
  return findings;
});

export const essayCrosslink = stageRule('ESSAY-CROSSLINK', 'Cross-link', (essay) => {
  if (!present(essay.legacy_url)) return [];
  const problem = namedAndDated(essay.redirect_switched);
  return problem ? [{ field: 'redirect_switched', value: essay.redirect_switched ?? null, expected: `confirmation that the redirect was switched: ${problem}` }] : [];
});

export const ESSAY_RULES: Rule[] = [
  essayQuestion,
  essayRooms,
  essayHistory,
  essayAccent,
  essayTier,
  essayInherited,
  essayFieldNote,
  essayCorpus,
  essayResearch,
  essayHypotheses,
  essayKeyClaims,
  essayOutline,
  essayInteraction,
  essayDraft,
  essayBiasAudit,
  essayBodyDynamic,
  essayBuild,
  essaySignoff,
  essayCoolingOff,
  essayVersion,
  essayRevision,
  essayPublish,
  essayBodyPublic,
  essayCrosslink,
];

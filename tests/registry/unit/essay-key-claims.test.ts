import { describe, expect, it } from 'vitest';
import type { EssayStage } from '../../../src/registry/stages.js';
import type { RegistryRecord } from '../../../src/registry/types.js';
import { validateRegistry } from '../../../src/registry/validate.js';
import { evidence, source } from '../support/builders.js';
import { EV, OTHER_EV, historyTo, registryWith } from '../support/essays.js';

/*
 * ADR 0028 (TCX-103): key claims live on the essay. The essay tier names at least one, each rated
 * and tagged; a contested one (rated possible or lower) needs two hypotheses naming it; the tier-G
 * sources behind them need a bias audit. Field notes and inherited essays declare none. Essay-tier
 * checks apply to essays reaching Research from 2026-11-30.
 */
const reachedFrom = (stage: EssayStage, on: string) => historyTo(stage).map((e, i) => (i >= 2 ? { ...e, on } : e));
const RECENT = (stage: EssayStage) => ({ stage_history: reachedFrom(stage, '2026-12-01') });

/** An essay-tier essay at `stage`, recent, citing EV (and OTHER_EV), with EV patched by `ev`. */
function registry(stage: EssayStage, essay: Partial<RegistryRecord> = {}, ev: Partial<RegistryRecord> = {}, extra: RegistryRecord[] = []) {
  const records = registryWith(stage, { tier: 'essay', evidence: [EV], key_claims: [EV], ...RECENT(stage), ...essay });
  return [...records.map((r) => (r.id === EV ? { ...r, confidence: 'probable', analytical_dimensions: ['historical'], ...ev } : r)), ...extra];
}

const found = (rule: string, records: RegistryRecord[], severity: 'error' | 'warning' = 'error') =>
  validateRegistry(records).violations.filter((v) => v.rule === rule && v.severity === severity && v.entity === 'tc:tc:essay:essay-000001');

describe('ESSAY-KEY-CLAIMS: the essay tier', () => {
  it('accepts one rated, tagged key claim the essay cites', () => {
    expect(found('ESSAY-KEY-CLAIMS', registry('Research'))).toEqual([]);
  });

  it('requires at least one key claim from Research', () => {
    expect(found('ESSAY-KEY-CLAIMS', registry('Research', { key_claims: [] })).map((v) => v.field)).toEqual(['key_claims']);
    expect(found('ESSAY-KEY-CLAIMS', registry('Research', { key_claims: undefined })).map((v) => v.field)).toEqual(['key_claims']);
  });

  it('says nothing before Research', () => {
    expect(found('ESSAY-KEY-CLAIMS', registry('Corpus', { key_claims: undefined }))).toEqual([]);
  });

  it.each([
    ['unrated', { confidence: 'unknown' }],
    ['with no confidence', { confidence: undefined }],
    ['untagged', { analytical_dimensions: [] }],
  ])('rejects a key claim that is %s, naming it', (_, ev) => {
    expect(found('ESSAY-KEY-CLAIMS', registry('Research', {}, ev)).map((v) => v.value)).toEqual([EV]);
  });

  it('lets the essay cite other claims unrated and untagged', () => {
    const other = evidence(2, { source: 'tc:tc:source:source-000001', confidence: 'unknown', analytical_dimensions: undefined, locator: { value: 'p. 2', state: 'pending', proposed_by: 'person' } });
    expect(found('ESSAY-KEY-CLAIMS', registry('Research', { evidence: [EV, OTHER_EV] }, {}, [other]))).toEqual([]);
  });

  it('rejects a key claim the essay does not cite', () => {
    const other = evidence(2, { source: 'tc:tc:source:source-000001', confidence: 'probable', analytical_dimensions: ['historical'] });
    expect(found('ESSAY-KEY-CLAIMS', registry('Research', { key_claims: [EV, OTHER_EV] }, {}, [other])).map((v) => v.value)).toEqual([OTHER_EV]);
  });

  it('warns, without failing, above fifteen key claims', () => {
    const many = Array.from({ length: 16 }, (_, i) => evidence(i + 10, { source: 'tc:tc:source:source-000001', confidence: 'probable', analytical_dimensions: ['historical'] }));
    const ids = many.map((e) => e.id);
    const records = registry('Research', { evidence: ids, key_claims: ids }, {}, many);
    expect(found('ESSAY-KEY-CLAIMS', records)).toEqual([]);
    expect(found('ESSAY-KEY-CLAIMS', records, 'warning').map((v) => v.field)).toEqual(['key_claims']);
  });

  it('exempts an essay that reached Research before 2026-11-30', () => {
    expect(found('ESSAY-KEY-CLAIMS', registry('Research', { key_claims: [], stage_history: reachedFrom('Research', '2026-11-29') }))).toEqual([]);
  });
});

describe('ESSAY-KEY-CLAIMS: the tiers that declare none', () => {
  it.each([
    ['field_note', { tier: 'field_note', interactions: [] }],
    ['inherited', { tier: 'inherited', legacy_url: '/essays/x/', first_published_on: '2025-01-01' }],
  ])('rejects key claims on a %s, at any stage and date', (_, tier) => {
    for (const stage of ['Concept', 'Research', 'Draft'] as const) {
      const old = { stage_history: reachedFrom(stage, '2026-01-01') };
      expect(found('ESSAY-KEY-CLAIMS', registry(stage, { ...tier, ...old })).map((v) => v.field)).toEqual(['key_claims']);
    }
  });

  it('asks nothing of a field note without key claims', () => {
    expect(found('ESSAY-KEY-CLAIMS', registry('Research', { tier: 'field_note', interactions: [], key_claims: undefined }))).toEqual([]);
  });

  it('lets a research essay list key claims without the essay-tier requirements', () => {
    expect(found('ESSAY-KEY-CLAIMS', registry('Research', { tier: 'research_essay', hypotheses: [{ statement: 'a', weakened_by: 'b' }, { statement: 'c', weakened_by: 'd' }] }, { confidence: 'unknown' }))).toEqual([]);
  });
});

describe('ESSAY-HYPOTHESES: contested key claims of the essay tier (ADR 0028 §3)', () => {
  const naming = (claims: string[]) => [
    { statement: 'One reading.', weakened_by: 'A counter-example.', claims },
    { statement: 'Another reading.', weakened_by: 'A second.', claims },
  ];

  it.each(['possible', 'conjectural', 'unsupported'])('needs two hypotheses naming a key claim rated %s', (confidence) => {
    expect(found('ESSAY-HYPOTHESES', registry('Research', {}, { confidence })).map((v) => [v.field, v.value])).toEqual([['hypotheses', EV]]);
    expect(found('ESSAY-HYPOTHESES', registry('Research', { hypotheses: naming([EV]) }, { confidence }))).toEqual([]);
  });

  it('does not count hypotheses that name other claims, or only one that names it', () => {
    expect(found('ESSAY-HYPOTHESES', registry('Research', { hypotheses: naming([OTHER_EV]) }, { confidence: 'possible' }))).toHaveLength(1);
    expect(found('ESSAY-HYPOTHESES', registry('Research', { hypotheses: naming([EV]).slice(0, 1) }, { confidence: 'possible' }))).toHaveLength(1);
  });

  it.each(['probable', 'secure'])('needs none for a key claim rated %s', (confidence) => {
    expect(found('ESSAY-HYPOTHESES', registry('Research', {}, { confidence }))).toEqual([]);
  });

  it('exempts an essay that reached Research before 2026-11-30', () => {
    expect(found('ESSAY-HYPOTHESES', registry('Research', { stage_history: reachedFrom('Research', '2026-11-29') }, { confidence: 'possible' }))).toEqual([]);
  });
});

describe('ESSAY-BIAS-AUDIT: sources behind an essay’s key claims (ADR 0028 §6)', () => {
  const SHEET = 'docs/research/x/sheet.md';
  const audited = { evidence_tier: 'G', bias_audit: [{ sheet: SHEET, unit: 'ch. 1', scored_by: 'Vlad Simion', scored_on: '2026-11-24' }] };
  const withSource = (records: RegistryRecord[], patch: Partial<RegistryRecord>) => records.map((r) => (r.id === 'tc:tc:source:source-000001' ? { ...r, ...patch } : r));
  const errors = (records: RegistryRecord[]) =>
    validateRegistry(records, { researchFiles: new Set([SHEET]) }).violations.filter((v) => v.rule === 'ESSAY-BIAS-AUDIT' && v.severity === 'error');

  it('needs an audit of a tier-G source behind a key claim, from Draft', () => {
    expect(errors(withSource(registry('Draft'), { evidence_tier: 'G' })).map((v) => v.value)).toEqual(['tc:tc:source:source-000001']);
    expect(errors(withSource(registry('Draft'), audited))).toEqual([]);
  });

  it('asks nothing of a source behind a claim that is not key', () => {
    const other = evidence(2, { source: 'tc:tc:source:source-000002' });
    const records = [...withSource(registry('Draft', { evidence: [EV, OTHER_EV] }), audited), other, source(2, { evidence_tier: 'G' })];
    expect(errors(records)).toEqual([]);
  });

  it('exempts an essay that reached Research before 2026-11-30', () => {
    expect(errors(withSource(registry('Draft', { stage_history: reachedFrom('Draft', '2026-11-29') }), { evidence_tier: 'G' }))).toEqual([]);
  });
});

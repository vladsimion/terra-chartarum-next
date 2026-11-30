import { describe, expect, it } from 'vitest';
import { scanEssayBody } from '../../../src/registry/essay-body.js';
import type { ValidateOptions } from '../../../src/registry/rules/framework.js';
import type { EssayStage } from '../../../src/registry/stages.js';
import type { RegistryRecord } from '../../../src/registry/types.js';
import { validateRegistry } from '../../../src/registry/validate.js';
import { evidence, source } from '../support/builders.js';
import { historyTo, registryWith, EV, OTHER_EV, VALID_BODY } from '../support/essays.js';

/*
 * ADR 0027 (TCX-107): from Draft, every tier-G source a research essay cites through its evidence
 * points at a scored, dated bias-audit sheet that exists. The scores live on the sheet; the gate
 * reads only the pointer. Research essays that reached Draft before 2026-11-29 are not re-checked.
 */
const SOURCE = 'tc:tc:source:source-000001';
const OTHER_SOURCE = 'tc:tc:source:source-000002';
const SHEET = 'docs/research/transylvania/bias-audit/test-et1986-271-900.md';
const AUDIT = { sheet: SHEET, unit: 'vol. I, ch. 3, pp. 107–234', scored_by: 'Vlad Simion', scored_on: '2026-11-24' };
const FILES = new Set([SHEET]);

/** A history whose Research entry onward is dated `on`, so ESSAY-BIAS-AUDIT (Draft) and ESSAY-HYPOTHESES apply. */
const reachedFrom = (stage: EssayStage, on: string) => historyTo(stage).map((e, i) => (i >= 2 ? { ...e, on } : e));

const HYPOTHESES = [
  { statement: 'One reading.', weakened_by: 'A counter-example.' },
  { statement: 'Another reading.', weakened_by: 'A second counter-example.' },
];

/** A research essay at `stage` that reached Draft after the rule, citing source 1 (tier `sourceTier`). */
function registry(stage: EssayStage, essay: Partial<RegistryRecord> = {}, cited: Partial<RegistryRecord> = {}, extra: RegistryRecord[] = []) {
  const records = registryWith(stage, { tier: 'research_essay', hypotheses: HYPOTHESES, stage_history: reachedFrom(stage, '2026-12-01'), ...essay });
  return [...records.map((r) => (r.id === SOURCE ? { ...r, evidence_tier: 'G', bias_audit: [AUDIT], ...cited } : r)), ...extra];
}

const errors = (records: RegistryRecord[], options: ValidateOptions = { researchFiles: FILES }) =>
  validateRegistry(records, options).violations.filter((v) => v.rule === 'ESSAY-BIAS-AUDIT' && v.severity === 'error');

describe('ESSAY-BIAS-AUDIT', () => {
  it('accepts a tier-G source with a complete pointer to a sheet that exists', () => {
    expect(errors(registry('Draft'))).toEqual([]);
  });

  it('asks nothing of a source of tiers A–F', () => {
    for (const tier of ['A', 'B', 'C', 'D', 'E', 'F']) expect(errors(registry('Draft', {}, { evidence_tier: tier, bias_audit: undefined }))).toEqual([]);
  });

  it('requires an audit of a tier-G source, naming the source', () => {
    const found = errors(registry('Draft', {}, { bias_audit: undefined }));
    expect(found.map((v) => [v.field, v.value])).toEqual([['sources', SOURCE]]);
    expect(errors(registry('Draft', {}, { bias_audit: [] })).map((v) => v.field)).toEqual(['sources']);
  });

  it('reports a cited source with no evidence_tier, since the gate cannot tell whether it needs an audit', () => {
    expect(errors(registry('Draft', {}, { evidence_tier: undefined, bias_audit: undefined })).map((v) => [v.field, v.value])).toEqual([['sources', SOURCE]]);
  });

  it.each([
    ['sheet', { sheet: undefined }],
    ['unit', { unit: ' ' }],
    ['scored_by', { scored_by: undefined }],
    ['scored_on', { scored_on: 'late November' }],
  ])('requires %s on the pointer', (_, change) => {
    expect(errors(registry('Draft', {}, { bias_audit: [{ ...AUDIT, ...change }] }))).toHaveLength(1);
  });

  it('requires the sheet to sit under docs/research/ and to be a Markdown file', () => {
    expect(errors(registry('Draft', {}, { bias_audit: [{ ...AUDIT, sheet: 'notes/sheet.md' }] }))).toHaveLength(1);
    expect(errors(registry('Draft', {}, { bias_audit: [{ ...AUDIT, sheet: 'docs/research/sheet.csv' }] }))).toHaveLength(1);
  });

  it('requires the sheet file to exist when the files were read, and does not guess when they were not', () => {
    expect(errors(registry('Draft'), { researchFiles: new Set() })).toHaveLength(1);
    expect(errors(registry('Draft'), {})).toEqual([]);
  });

  it('is satisfied by one complete pointer among several', () => {
    expect(errors(registry('Draft', {}, { bias_audit: [{ ...AUDIT, scored_by: undefined }, AUDIT] }))).toEqual([]);
  });

  it('counts a source cited only in the body', () => {
    const body = scanEssayBody(VALID_BODY.replace(`<EvidencePanel evidence="${EV}" />`, `<EvidencePanel evidence="${OTHER_EV}" />`));
    const extra = [evidence(2, { source: OTHER_SOURCE }), source(2, { evidence_tier: 'G' })];
    expect(errors(registry('Draft', { body }, {}, extra)).map((v) => v.value)).toEqual([OTHER_SOURCE]);
  });

  it('reports each source once, however often it is cited', () => {
    const extra = [evidence(2, { source: SOURCE })];
    expect(errors(registry('Draft', { evidence: [EV, OTHER_EV] }, { bias_audit: undefined }, extra))).toHaveLength(1);
  });

  it('says nothing before Draft', () => {
    expect(errors(registry('Outline', {}, { bias_audit: undefined }))).toEqual([]);
  });

  it('asks nothing of a field note', () => {
    expect(errors(registry('Draft', { tier: 'field_note', interactions: [], key_claims: undefined }, { bias_audit: undefined }))).toEqual([]);
  });

  it('asks the essay tier only about the sources behind its key claims (ADR 0028 §6)', () => {
    expect(errors(registry('Draft', { tier: 'essay', key_claims: [EV] }, { bias_audit: undefined })).map((v) => v.value)).toEqual([SOURCE]);
    expect(errors(registry('Draft', { tier: 'essay', key_claims: [] }, { bias_audit: undefined }))).toEqual([]);
  });

  it('exempts a research essay that reached Draft before 2026-11-29', () => {
    const before = registry('Cross-link', { stage_history: reachedFrom('Cross-link', '2026-11-28') }, { bias_audit: undefined });
    expect(errors(before)).toEqual([]);
    const onTheDay = registry('Cross-link', { stage_history: reachedFrom('Cross-link', '2026-11-29') }, { bias_audit: undefined });
    expect(errors(onTheDay)).toHaveLength(1);
  });
});

describe('the evidence_tier vocabulary (ADR 0027 §3)', () => {
  it('accepts A to G and rejects anything else', () => {
    const enumErrors = (tier: string) =>
      validateRegistry([source(1, { evidence_tier: tier })]).violations.filter((v) => v.rule === 'ENUM-INVALID' && v.field === 'evidence_tier');
    for (const tier of ['A', 'B', 'C', 'D', 'E', 'F', 'G']) expect(enumErrors(tier)).toEqual([]);
    expect(enumErrors('H')).toHaveLength(1);
    expect(enumErrors('g')).toHaveLength(1);
  });
});

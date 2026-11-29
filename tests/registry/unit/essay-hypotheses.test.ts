import { describe, expect, it } from 'vitest';
import { historyTo, registryWith } from '../support/essays.js';
import type { EssayStage } from '../../../src/registry/stages.js';
import type { RegistryRecord } from '../../../src/registry/types.js';
import { validateRegistry } from '../../../src/registry/validate.js';

/*
 * ADR 0003 §5 item 3 and ADR 0025 §1 (analysis finding G1): a research essay writes competing
 * hypotheses, each with what would weaken it, before it leaves Research. Essays that reached Research
 * before 2026-11-29 are not re-checked. The essay tier waits for key claims (TCX-103).
 */
const errors = (stage: EssayStage, overrides: Partial<RegistryRecord> = {}) =>
  validateRegistry(registryWith(stage, overrides)).violations.filter((v) => v.rule === 'ESSAY-HYPOTHESES' && v.severity === 'error');

/** A history whose Research entry (and every later one) is on `on`. */
const reachedResearchOn = (stage: EssayStage, on: string) =>
  historyTo(stage).map((e, i) => (i >= 2 ? { ...e, on } : e));

const TWO = [
  { statement: 'The line followed a survey.', weakened_by: 'A survey dated after the map.' },
  { statement: 'The line copied an earlier map.', weakened_by: 'No earlier map showing it.' },
];
const recent = (stage: EssayStage, extra: Partial<RegistryRecord> = {}) => ({ tier: 'research_essay', stage_history: reachedResearchOn(stage, '2026-12-01'), ...extra });

describe('ESSAY-HYPOTHESES', () => {
  it('accepts a research essay with two hypotheses, each with what would weaken it', () => {
    expect(errors('Research', recent('Research', { hypotheses: TWO }))).toEqual([]);
  });

  it('requires at least two', () => {
    expect(errors('Research', recent('Research')).map((v) => v.field)).toEqual(['hypotheses']);
    expect(errors('Research', recent('Research', { hypotheses: TWO.slice(0, 1) })).map((v) => v.field)).toEqual(['hypotheses']);
  });

  it('requires a statement and what would weaken it', () => {
    const found = errors('Research', recent('Research', { hypotheses: [TWO[0], { statement: 'x', weakened_by: ' ' }] })).map((v) => v.field);
    expect(found).toEqual(['hypotheses[1].weakened_by']);
  });

  it('says nothing before Research', () => {
    expect(errors('Corpus', { tier: 'research_essay' })).toEqual([]);
  });

  it('asks nothing of the other tiers', () => {
    for (const tier of ['field_note', 'essay']) {
      expect(errors('Research', { ...recent('Research'), tier, interactions: [] })).toEqual([]);
    }
  });

  it('exempts a research essay that reached Research before 2026-11-29', () => {
    expect(errors('Cross-link', { tier: 'research_essay', stage_history: reachedResearchOn('Cross-link', '2026-11-28') })).toEqual([]);
    expect(errors('Cross-link', { tier: 'research_essay', stage_history: reachedResearchOn('Cross-link', '2026-11-29') }).map((v) => v.field)).toEqual(['hypotheses']);
  });
});

import { describe, expect, it } from 'vitest';
import { scanEssayBody } from '../../../src/registry/essay-body.js';
import { ESSAY_TIER_VALUES } from '../../../src/registry/schemas/shared.js';
import type { EssayStage } from '../../../src/registry/stages.js';
import type { RegistryRecord } from '../../../src/registry/types.js';
import { validateRegistry } from '../../../src/registry/validate.js';
import { registryWith, VALID_BODY } from '../support/essays.js';

/*
 * ADR 0025 (proportionate editorial tiers) and ADR 0026 (inherited essays): the tier vocabulary,
 * the editor's confirmation of a tier, the field-note boundary, the provenance of an inherited
 * essay, and the interaction exemption an inherited essay has until it is upgraded.
 */
const hits = (rule: string, stage: EssayStage, overrides: Partial<RegistryRecord> = {}) =>
  validateRegistry(registryWith(stage, overrides)).violations.filter((v) => v.rule === rule && v.severity === 'error');

const words = (n: number) => Array.from({ length: n }, (_, i) => `word${i}`).join(' ');

describe('the essay_tier vocabulary (ADR 0025 §1)', () => {
  it('has the three authored tiers and inherited, in order', () => {
    expect([...ESSAY_TIER_VALUES]).toEqual(['field_note', 'essay', 'research_essay', 'inherited']);
  });
});

describe('ESSAY-TIER (ADR 0025 §2)', () => {
  it('accepts a valid fixture at every stage', () => {
    for (const stage of ['Concept', 'Corpus', 'Draft', 'Cross-link'] as const) expect(hits('ESSAY-TIER', stage)).toEqual([]);
  });

  it('lets a Concept essay go without a tier, since the author proposes and the editor confirms on leaving Concept', () => {
    expect(hits('ESSAY-TIER', 'Concept', { tier: undefined, tier_reason: undefined, tier_confirmed: undefined })).toEqual([]);
  });

  it('rejects an unknown tier even at Concept', () => {
    expect(hits('ESSAY-TIER', 'Concept', { tier: 'blog_post' }).map((v) => v.field)).toEqual(['tier']);
  });

  it.each([
    ['tier', { tier: undefined }],
    ['tier_reason', { tier_reason: '  ' }],
    ['tier_confirmed', { tier_confirmed: undefined }],
    ['tier_confirmed', { tier_confirmed: { by: 'Vlad Simion' } }],
    ['tier_confirmed', { tier_confirmed: { by: '', on: '2026-11-29' } }],
  ])('from Corpus, requires %s', (field, overrides) => {
    expect(hits('ESSAY-TIER', 'Corpus', overrides as Partial<RegistryRecord>).map((v) => v.field)).toEqual([field]);
  });
});

describe('ESSAY-FIELD-NOTE (ADR 0025 §1, grill Q9: ≤2,500 words, ≤3 maps, shared components only)', () => {
  const fieldNote = (overrides: Partial<RegistryRecord> = {}) => ({ tier: 'field_note', interactions: [], body: scanEssayBody(VALID_BODY.replace('<Interaction id="i1" />', '')), ...overrides });

  it('accepts a field note inside the boundary', () => {
    expect(hits('ESSAY-FIELD-NOTE', 'Draft', fieldNote())).toEqual([]);
  });

  it('accepts exactly 2,500 words and exactly three maps', () => {
    const body = scanEssayBody(words(2500));
    expect(hits('ESSAY-FIELD-NOTE', 'Draft', fieldNote({ body, maps: ['m1', 'm2', 'm3'].map((_, i) => `tc:tc:map:map-00000${i + 1}`) }))).toEqual([]);
  });

  it('rejects a body over 2,500 words', () => {
    expect(hits('ESSAY-FIELD-NOTE', 'Draft', fieldNote({ body: scanEssayBody(words(2501)) })).map((v) => v.field)).toEqual(['body']);
  });

  it('rejects more than three maps', () => {
    const maps = [1, 2, 3, 4].map((n) => `tc:tc:map:map-00000${n}`);
    expect(hits('ESSAY-FIELD-NOTE', 'Draft', fieldNote({ maps })).map((v) => v.field)).toEqual(['maps']);
  });

  it('rejects a declared bespoke interaction', () => {
    const interactions = [{ id: 'i1', question: 'q', evidence: [], interpretation: 'i' }];
    expect(hits('ESSAY-FIELD-NOTE', 'Draft', fieldNote({ interactions })).map((v) => v.field)).toEqual(['interactions']);
  });

  it('checks the map count from Corpus, before there is a body', () => {
    const maps = [1, 2, 3, 4].map((n) => `tc:tc:map:map-00000${n}`);
    expect(hits('ESSAY-FIELD-NOTE', 'Corpus', { tier: 'field_note', maps }).map((v) => v.field)).toEqual(['maps']);
  });

  it('says nothing about an essay of another tier', () => {
    expect(hits('ESSAY-FIELD-NOTE', 'Draft', { tier: 'essay', body: scanEssayBody(words(4000)) })).toEqual([]);
  });
});

describe('ESSAY-INHERITED (ADR 0026 §2)', () => {
  const inherited = { tier: 'inherited', inherited_from: { url: 'https://terra-chartarum.pages.dev/essays/maps-that-age/', first_published: '2025-03-01' } };

  it('accepts an inherited essay that records where and when it was first published', () => {
    expect(hits('ESSAY-INHERITED', 'Corpus', inherited)).toEqual([]);
  });

  it.each([
    ['inherited_from', { inherited_from: undefined }],
    ['inherited_from.url', { inherited_from: { first_published: '2025-03-01' } }],
    ['inherited_from.first_published', { inherited_from: { url: 'https://terra-chartarum.pages.dev/essays/x/', first_published: 'spring 2025' } }],
  ])('requires %s', (field, overrides) => {
    expect(hits('ESSAY-INHERITED', 'Corpus', { ...inherited, ...overrides } as Partial<RegistryRecord>).map((v) => v.field)).toEqual([field]);
  });

  it('rejects inherited_from on an essay that is not inherited', () => {
    expect(hits('ESSAY-INHERITED', 'Corpus', { tier: 'essay', inherited_from: inherited.inherited_from }).map((v) => v.field)).toEqual(['inherited_from']);
  });
});

describe('the Principle IV exemption of an inherited essay (ADR 0026 §2, grill Q5)', () => {
  const undeclared = [{ id: 'i1' }];
  const inherited = { tier: 'inherited', inherited_from: { url: 'https://terra-chartarum.pages.dev/essays/x/', first_published: '2025-03-01' } };

  it('lets an inherited interaction go without question, evidence and interpretation', () => {
    expect(hits('ESSAY-INTERACTION', 'Outline', { ...inherited, interactions: undeclared })).toEqual([]);
  });

  it('still needs an id the body can refer to', () => {
    expect(hits('ESSAY-INTERACTION', 'Outline', { ...inherited, interactions: [{}] }).map((v) => v.field)).toEqual(['interactions[0].id']);
  });

  it('does not exempt an essay of any other tier', () => {
    expect(hits('ESSAY-INTERACTION', 'Outline', { tier: 'essay', interactions: undeclared }).length).toBe(3);
  });
});

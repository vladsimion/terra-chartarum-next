import { describe, expect, it } from 'vitest';
import type { EssayStage } from '../../../src/registry/stages.js';
import type { RegistryRecord } from '../../../src/registry/types.js';
import { validateRegistry } from '../../../src/registry/validate.js';
import { historyTo, registryWith } from '../support/essays.js';

/*
 * Spec 003 T048 (US6, AC 6.5; ADR 0025 §4): a solo author signs off only after the tier's
 * cooling-off, counted from `review_frozen_on`. Inherited essays and essays that reached Publish
 * before the rule existed are not checked.
 */
/** A stage history whose Publish entry (if any) is on `publishOn`. */
function historyPublishedOn(stage: EssayStage, publishOn: string) {
  return historyTo(stage).map((entry) => (entry.stage === 'Publish' || entry.stage === 'Cross-link' ? { ...entry, on: publishOn } : entry));
}

const signedOn = (on: string) => ({ historical: { by: 'A', on }, cartographic: { by: 'B', on }, data: { by: 'C', on } });

const after = (tier: string, frozen: string, signed: string, extra: Partial<RegistryRecord> = {}): Partial<RegistryRecord> => ({
  tier,
  review_frozen_on: frozen,
  signoffs: signedOn(signed),
  stage_history: historyPublishedOn('Publish', '2026-12-30'),
  published_on: '2026-12-30',
  ...extra,
});

const errors = (stage: EssayStage, overrides: Partial<RegistryRecord>) =>
  validateRegistry(registryWith(stage, overrides)).violations.filter((v) => v.rule === 'ESSAY-COOLING-OFF' && v.severity === 'error');

describe('ESSAY-COOLING-OFF', () => {
  it.each([
    ['field_note', '2026-12-01', '2026-12-03'],
    ['essay', '2026-12-01', '2026-12-08'],
    ['research_essay', '2026-12-01', '2026-12-15'],
  ])('accepts a %s signed exactly at the end of its cooling-off', (tier, frozen, signed) => {
    expect(errors('Publish', after(tier, frozen, signed))).toEqual([]);
  });

  it.each([
    ['field_note', '2026-12-01', '2026-12-02'],
    ['essay', '2026-12-01', '2026-12-07'],
    ['research_essay', '2026-12-01', '2026-12-14'],
  ])('rejects a %s signed a day early, naming each sign-off', (tier, frozen, signed) => {
    expect(errors('Publish', after(tier, frozen, signed)).map((v) => v.field).sort()).toEqual(['signoffs.cartographic', 'signoffs.data', 'signoffs.historical']);
  });

  it('requires review_frozen_on as a day', () => {
    expect(errors('Publish', after('essay', '2026-12', '2026-12-20')).map((v) => v.field)).toEqual(['review_frozen_on']);
    expect(errors('Publish', { ...after('essay', '2026-12-01', '2026-12-20'), review_frozen_on: undefined }).map((v) => v.field)).toEqual(['review_frozen_on']);
  });

  it('says nothing before Publish', () => {
    expect(errors('Design QA', { tier: 'essay' })).toEqual([]);
  });

  it('exempts an inherited essay', () => {
    const inherited = { tier: 'inherited', inherited_from: { url: 'https://terra-chartarum.pages.dev/essays/x/', first_published: '2025-03-01' } };
    expect(errors('Publish', { ...after('essay', '2026-12-01', '2026-12-02'), ...inherited, review_frozen_on: undefined })).toEqual([]);
  });

  it('exempts an essay that reached Publish before 2026-11-29, and checks one that reached it that day', () => {
    const before = { ...after('essay', '2026-12-01', '2026-12-02'), review_frozen_on: undefined, stage_history: historyPublishedOn('Cross-link', '2026-11-28') };
    expect(errors('Cross-link', before)).toEqual([]);
    const onTheDay = { ...before, stage_history: historyPublishedOn('Cross-link', '2026-11-29') };
    expect(errors('Cross-link', onTheDay).map((v) => v.field)).toEqual(['review_frozen_on']);
  });
});

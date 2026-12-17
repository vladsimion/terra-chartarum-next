import { describe, expect, it } from 'vitest';
import { validateRegistry } from '../../../src/registry/validate.js';
import { record } from '../support/builders.js';

const rules = (records: ReturnType<typeof record>[], rule: string) =>
  validateRegistry(records).violations.filter((v) => v.rule === rule);

describe('ENUM-INVALID', () => {
  it.each([
    ['confidence', 'evidence', { confidence: 'certain' }],
    ['geometry_provenance', 'evidence', { geometry_provenance: 'guessed' }],
    ['evidence_type', 'evidence', { evidence_type: 'rumour' }],
    ['silence_state', 'attestation', { form: 'silence', silence_state: 'forgotten' }],
    ['form', 'attestation', { form: 'whisper' }],
    ['role', 'layer', { role: 'decoration' }],
  ])('fails for an unknown %s', (field, family, extra) => {
    const hits = rules([record(family, 1, extra)], 'ENUM-INVALID');
    expect(hits.some((h) => h.field === field), `no ENUM-INVALID on ${field}`).toBe(true);
    expect(hits[0]?.severity).toBe('error');
  });

  it('checks the locator state and who proposed it', () => {
    const bad = record('evidence', 1, { locator: { value: 'p. 1', state: 'checked', proposed_by: 'robot' } });
    const fields = rules([bad], 'ENUM-INVALID').map((h) => h.field);
    expect(fields).toContain('locator.state');
    expect(fields).toContain('locator.proposed_by');
  });

  it('checks every entry of portal_dimensions on an essay (FR-012)', () => {
    const essay = record('essay', 1, { portal_dimensions: ['Measure', 'Vibes'] });
    const hits = rules([essay], 'ENUM-INVALID');
    expect(hits).toHaveLength(1);
    expect(hits[0]).toMatchObject({ field: 'portal_dimensions[1]', value: 'Vibes' });
  });

  it('accepts every known value, and an essay without portal_dimensions', () => {
    const essay = record('essay', 1, { portal_dimensions: ['Measure', 'Witness', 'Use', 'Cosmos', 'Power', 'Silence'] });
    const evidence = record('evidence', 2, {
      confidence: 'unknown',
      geometry_provenance: 'modern_reference',
      evidence_type: 'archival',
      locator: { value: 'p. 1', state: 'pending', proposed_by: 'ai' },
    });
    expect(rules([essay, evidence, record('essay', 3)], 'ENUM-INVALID')).toEqual([]);
  });

  it('is an error whatever the lifecycle', () => {
    const early = record('evidence', 1, { lifecycle: 'proposed', confidence: 'certain' });
    expect(rules([early], 'ENUM-INVALID')[0]?.severity).toBe('error');
  });

  it('accepts unsupported as a confidence (ADR 0020)', () => {
    expect(rules([record('evidence', 1, { confidence: 'unsupported' })], 'ENUM-INVALID')).toEqual([]);
  });

  it('checks every entry of analytical_dimensions on a claim (ADR 0020, Principle XI)', () => {
    const claim = record('evidence', 1, { analytical_dimensions: ['historical', 'vibes'] });
    const hits = rules([claim], 'ENUM-INVALID');
    expect(hits).toHaveLength(1);
    expect(hits[0]).toMatchObject({ field: 'analytical_dimensions[1]', value: 'vibes', severity: 'error' });
  });

  it('rejects a portal facet used as an analytical dimension', () => {
    const hits = rules([record('evidence', 1, { analytical_dimensions: ['Witness'] })], 'ENUM-INVALID');
    expect(hits[0]).toMatchObject({ field: 'analytical_dimensions[0]', value: 'Witness' });
  });

  it('accepts all thirteen analytical dimensions, and a claim without any', () => {
    const all = [
      'historical', 'geographical', 'social_demographic', 'anthropological_archaeological', 'linguistic',
      'religious', 'economic', 'political', 'historiographical', 'sociological', 'mythological',
      'philosophical', 'methodological',
    ];
    expect(rules([record('evidence', 1, { analytical_dimensions: all }), record('evidence', 2)], 'ENUM-INVALID')).toEqual([]);
  });

  it('fails when analytical_dimensions is not a list', () => {
    const hits = rules([record('evidence', 1, { analytical_dimensions: 'historical' })], 'ENUM-INVALID');
    expect(hits[0]).toMatchObject({ field: 'analytical_dimensions', value: 'historical', severity: 'error' });
  });
});

describe('ENUM-INVALID on continuity (ADR 0033 §5, FRAMEWORK.md rule 6)', () => {
  it('accepts all nine senses of continuity, and a claim without the field', () => {
    const all = ['territorial', 'demographic', 'linguistic', 'toponymic', 'cartographic', 'political', 'legal', 'confessional', 'self_identified'];
    expect(rules([record('evidence', 1, { continuity: all }), record('evidence', 2)], 'ENUM-INVALID')).toEqual([]);
  });

  it('checks every entry, naming the one that is not a sense', () => {
    const hits = rules([record('evidence', 1, { continuity: ['toponymic', 'ethnic'] })], 'ENUM-INVALID');
    expect(hits).toHaveLength(1);
    expect(hits[0]).toMatchObject({ field: 'continuity[1]', value: 'ethnic', severity: 'error' });
  });

  it('rejects an analytical dimension used as a sense where the names differ', () => {
    const hits = rules([record('evidence', 1, { continuity: ['social_demographic'] })], 'ENUM-INVALID');
    expect(hits[0]).toMatchObject({ field: 'continuity[0]', value: 'social_demographic' });
  });

  it('fails when continuity is not a list', () => {
    const hits = rules([record('evidence', 1, { continuity: 'toponymic' })], 'ENUM-INVALID');
    expect(hits[0]).toMatchObject({ field: 'continuity', value: 'toponymic', severity: 'error' });
  });
});

describe('SAMEAS-SYNTAX', () => {
  it('accepts allowlisted authorities with plain ids', () => {
    const p = record('place', 1, { same_as: [{ authority: 'pleiades', id: '1234' }, { authority: 'whg', id: 'abc_12' }] });
    expect(rules([p], 'SAMEAS-SYNTAX')).toEqual([]);
  });

  it('fails for an authority that is not allowlisted', () => {
    const hits = rules([record('place', 1, { same_as: [{ authority: 'geonames', id: '1' }] })], 'SAMEAS-SYNTAX');
    expect(hits).toHaveLength(1);
    expect(hits[0]).toMatchObject({ field: 'same_as[0].authority', value: 'geonames', severity: 'error' });
  });

  it('fails for a malformed or empty id', () => {
    const p = record('place', 1, { same_as: [{ authority: 'pleiades', id: '' }, { authority: 'whg', id: 'has space' }] });
    expect(rules([p], 'SAMEAS-SYNTAX').map((h) => h.field)).toEqual(['same_as[0].id', 'same_as[1].id']);
  });
});

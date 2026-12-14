import { describe, expect, it } from 'vitest';
import { HYDRONYM_ASSET, HYDRONYM_PATH } from '../../../src/registry/hydronyms.js';
import type { RegistryRecord } from '../../../src/registry/types.js';
import { validateRegistry } from '../../../src/registry/validate.js';
import { evidence, layer, place, record, source } from '../support/builders.js';

/*
 * ADR 0031 (TCX-113 grill): a hydronym form is an authored, Attestation-shaped row (river × source ×
 * form, with its locator) of `data/layers/hydronym-forms.yaml`, held outside CND and marked
 * `corpus: none`. Competing derivations of a river's name are rows of the same file, each resting
 * on textual Evidence that cites the scholar. The gate judges both through the HYDRONYM-* rules;
 * REF-FEATURE accepts either id as a feature of the layer.
 */
const LAYER = layer(7, { role: 'evidence', asset: HYDRONYM_ASSET, time_mode: 'per_feature', envelope: '-0500/1600' });
const MURES = place(1, { place_type: 'river', location_status: 'unlocated' });
const A_TOWN = place(2, { place_type: 'settlement' });
const NOT_A_SOURCE = record('dataset', 1);

const form = (o: Record<string, unknown> = {}) => ({
  id: 'hf-0001',
  river: MURES.id,
  source: source(1).id,
  locator: { value: 'ch. 40', state: 'pending', proposed_by: 'ai' },
  form: { text: 'Μορήσης', language: 'grc' },
  valid_from: '0952~',
  valid_to: '0952~',
  confidence: 'possible',
  corpus: 'none',
  ...o,
});
const derivation = (o: Record<string, unknown> = {}) => ({ id: 'hd-0001', river: MURES.id, path: 'via_slavic', ...o });
/** A scholar's derivation, cited (ADR 0031 §5). */
const cites = (n: number, feature = 'hd-0001', o: Partial<RegistryRecord> = {}) =>
  evidence(n, { target: { entity: LAYER.id, feature }, source: source(2).id, evidence_type: 'textual', valid_from: '1970', ...o });

function world(extra: RegistryRecord[] = [cites(1)]): RegistryRecord[] {
  return [LAYER, MURES, A_TOWN, NOT_A_SOURCE, source(1), source(2), ...extra];
}

const check = (forms: unknown[], derivations: unknown[] = [derivation()], records = world()) =>
  validateRegistry(records, { hydronyms: { forms, derivations } }).violations.filter((v) => v.rule.startsWith('HYDRONYM-') || v.rule === 'REF-FEATURE');
const rules = (forms: unknown[], derivations?: unknown[], records?: RegistryRecord[]) => check(forms, derivations, records).map((v) => `${v.rule} ${v.entity} ${v.field} ${v.severity}`);

describe('hydronym forms (ADR 0031)', () => {
  it('accept a form and a cited derivation of an unlocated river', () => {
    expect(check([form()])).toEqual([]);
  });

  it('report findings against the hydronym file, as errors at every lifecycle', () => {
    const [v] = check([form({ river: A_TOWN.id })]);
    expect(v).toMatchObject({ rule: 'HYDRONYM-PLACE', entity: 'hf-0001', file: HYDRONYM_PATH, severity: 'error' });
  });

  it('are not judged when the hydronym file was not read', () => {
    expect(validateRegistry(world()).violations.filter((v) => v.rule.startsWith('HYDRONYM-'))).toEqual([]);
  });

  describe('HYDRONYM-ROW', () => {
    it('needs a mapping with an id of the kind’s prefix', () => {
      expect(rules(['hf-0001', form({ id: 'hd-0002' })])).toEqual(['HYDRONYM-ROW null forms[0] error', 'HYDRONYM-ROW hd-0002 id error']);
      expect(rules([form()], [derivation({ id: 'hf-0009' })], world([]))).toEqual(['HYDRONYM-ROW hf-0009 id error']);
    });
    it('refuses a duplicate id', () => {
      expect(rules([form(), form()])).toContain('HYDRONYM-ROW hf-0001 id error');
    });
    it('needs every field the ADR names', () => {
      const { valid_to: _t, ...noDate } = form();
      expect(rules([noDate])).toContain('HYDRONYM-ROW hf-0001 valid_to error');
      const { path: _p, ...noPath } = derivation();
      expect(rules([form()], [noPath])).toContain('HYDRONYM-ROW hd-0001 path error');
    });
    it('needs the form to state its text and the language of its text', () => {
      expect(rules([form({ form: { text: 'Marisia' } })])).toContain('HYDRONYM-ROW hf-0001 form error');
      expect(rules([form({ form: 'Marisia' })])).toContain('HYDRONYM-ROW hf-0001 form error');
    });
    it('needs corpus: none until the row names its CND attestation', () => {
      expect(rules([form({ corpus: 'cnd' })])).toContain('HYDRONYM-ROW hf-0001 corpus error');
      const { corpus: _c, ...retrofitted } = form();
      expect(check([{ ...retrofitted, attestation: 'tc:tc:attestation:attestation-000001' }])).toEqual([]);
      expect(rules([retrofitted])).toContain('HYDRONYM-ROW hf-0001 corpus error');
    });
    it('needs contested to be a boolean', () => {
      expect(rules([form({ contested: 'yes' })])).toContain('HYDRONYM-ROW hf-0001 contested error');
    });
  });

  it('HYDRONYM-PLACE: the river is a Place of place_type river', () => {
    expect(rules([form({ river: A_TOWN.id })])).toEqual(['HYDRONYM-PLACE hf-0001 river error']);
    expect(rules([form()], [derivation({ river: 'tc:tc:place:place-000099' })])).toEqual(['HYDRONYM-PLACE hd-0001 river error']);
  });

  describe('HYDRONYM-SOURCE', () => {
    it('needs the source to be a Source record', () => {
      expect(rules([form({ source: NOT_A_SOURCE.id })])).toEqual(['HYDRONYM-SOURCE hf-0001 source error']);
    });
    it('needs a locator that is pending or verified', () => {
      expect(rules([form({ locator: { value: 'ch. 40', state: 'read' } })])).toEqual(['HYDRONYM-SOURCE hf-0001 locator error']);
      expect(rules([form({ locator: 'ch. 40' })])).toEqual(['HYDRONYM-SOURCE hf-0001 locator error']);
    });
  });

  describe('HYDRONYM-DATES', () => {
    it('needs EDTF on both ends', () => {
      expect(rules([form({ valid_from: 'mid 10th c.' })])).toContain('HYDRONYM-DATES hf-0001 valid_from error');
    });
    it('refuses a form that ends before it begins', () => {
      expect(rules([form({ valid_from: '0959', valid_to: '0952' })])).toContain('HYDRONYM-DATES hf-0001 valid_to error');
    });
  });

  describe('HYDRONYM-PATH', () => {
    it('uses the transmission_path values', () => {
      expect(rules([form()], [derivation({ path: 'via_latin' })])).toEqual(['HYDRONYM-PATH hd-0001 path error']);
    });
    it('needs a note for other', () => {
      expect(rules([form()], [derivation({ path: 'other' })])).toEqual(['HYDRONYM-PATH hd-0001 note error']);
      expect(check([form()], [derivation({ path: 'other', note: 'through German' })])).toEqual([]);
    });
  });

  describe('HYDRONYM-EVIDENCE', () => {
    it('needs at least one textual Evidence record citing each derivation', () => {
      expect(rules([form()], [derivation()], world([cites(1, 'hd-0001', { evidence_type: 'cartographic' })]))).toEqual(['HYDRONYM-EVIDENCE hd-0001 id error']);
    });
    it('does not count Evidence about another derivation', () => {
      const records = world([cites(1, 'hd-0002')]);
      expect(rules([form()], [derivation(), derivation({ id: 'hd-0002', path: 'direct' })], records)).toEqual(['HYDRONYM-EVIDENCE hd-0001 id error']);
    });
  });

  describe('HYDRONYM-CONFIDENCE', () => {
    const verified = { value: 'ch. 40', state: 'verified', proposed_by: 'person' };
    it('uses the shared confidence values', () => {
      expect(rules([form({ confidence: 'likely' })])).toEqual(['HYDRONYM-CONFIDENCE hf-0001 confidence error']);
    });
    it('holds a contested identification to possible at most', () => {
      expect(rules([form({ contested: true, confidence: 'probable', locator: verified })])).toEqual(['HYDRONYM-CONFIDENCE hf-0001 confidence error']);
      expect(check([form({ contested: true, confidence: 'possible' })])).toEqual([]);
    });
    it('needs a verified locator for secure', () => {
      expect(rules([form({ confidence: 'secure' })])).toEqual(['HYDRONYM-CONFIDENCE hf-0001 confidence error']);
      expect(check([form({ confidence: 'secure', locator: verified })])).toEqual([]);
    });
  });

  describe('REF-FEATURE on the hydronym layer', () => {
    it('accepts a form or a derivation id as a feature of the layer', () => {
      expect(check([form()], [derivation()], world([cites(1), cites(2, 'hf-0001')])).filter((v) => v.rule === 'REF-FEATURE')).toEqual([]);
    });
    it('refuses a feature the hydronym file does not have', () => {
      const records = world([cites(1), cites(2, 'hd-0404')]);
      expect(check([form()], [derivation()], records).filter((v) => v.rule === 'REF-FEATURE').map((v) => v.value)).toEqual(['hd-0404']);
    });
  });
});

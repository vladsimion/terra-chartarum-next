import { describe, expect, it } from 'vitest';
import { MENTION_LAYERS } from '../../../src/registry/mentions.js';
import type { RegistryRecord } from '../../../src/registry/types.js';
import { validateRegistry } from '../../../src/registry/validate.js';
import { evidence, layer, place, record, source } from '../support/builders.js';

/*
 * ADR 0030 (TCX-112 grill): an ethnonym mention is an authored row of a mentions layer: one passage
 * of one source that places a people (kind `ethnonym`) or Romance speech (kind `speech`) at a place
 * and a reported date. The gate judges the rows through the MENTION-* rules; REF-FEATURE accepts a
 * mention id as a feature of its layer.
 */
const VLACH = MENTION_LAYERS[0]!;
const LAYER = layer(5, { role: 'evidence', asset: VLACH.asset, time_mode: 'per_feature', envelope: '0500/1300' });
const HAEMUS = place(1, { place_type: 'region', location_status: 'unlocated' });
const LARISA = place(2, { location: { lon: 22.42, lat: 39.64 } });
const NOT_A_PLACE = record('dataset', 1);

const row = (o: Record<string, unknown> = {}) => ({
  id: 'vm-0001',
  kind: 'speech',
  place: HAEMUS.id,
  valid_from: '0587',
  valid_to: '0587',
  confidence: 'possible',
  ...o,
});
/** A passage of a source about the mention, carrying the source's composition date (ADR 0030 §4). */
const passage = (n: number, composed: string, o: Partial<RegistryRecord> = {}) =>
  evidence(n, { target: { entity: LAYER.id, feature: 'vm-0001' }, source: source(n).id, valid_from: composed, ...o });

function world(extra: RegistryRecord[] = [passage(1, '0630')]): RegistryRecord[] {
  return [LAYER, HAEMUS, LARISA, NOT_A_PLACE, source(1), source(2), source(3), ...extra];
}

const check = (rows: unknown[], records = world()) =>
  validateRegistry(records, { mentions: new Map([[VLACH.asset, rows]]) }).violations.filter((v) => v.rule.startsWith('MENTION-') || v.rule === 'REF-FEATURE');
const rules = (rows: unknown[], records?: RegistryRecord[]) => check(rows, records).map((v) => `${v.rule} ${v.entity} ${v.field} ${v.severity}`);

describe('ethnonym mentions (ADR 0030)', () => {
  it('accept a mention at an unlocated region, resting on one passage', () => {
    expect(check([row()])).toEqual([]);
  });

  it('accept a mention at a located place', () => {
    expect(check([row({ kind: 'ethnonym', place: LARISA.id })])).toEqual([]);
  });

  it('report findings against the mentions file, as errors at every lifecycle', () => {
    const [v] = check([row({ kind: 'people' })]);
    expect(v).toMatchObject({ rule: 'MENTION-KIND', entity: 'vm-0001', file: VLACH.path, severity: 'error' });
  });

  it('are not judged when the mentions file was not read', () => {
    expect(validateRegistry(world()).violations.filter((v) => v.rule.startsWith('MENTION-'))).toEqual([]);
  });

  describe('MENTION-ROW', () => {
    it('needs a mapping with an id of the layer’s prefix', () => {
      const found = rules(['vm-0001', row({ id: 'ri-0001' })]).filter((r) => r.startsWith('MENTION-ROW'));
      expect(found).toEqual(['MENTION-ROW null [0] error', 'MENTION-ROW ri-0001 id error']);
    });
    it('refuses a duplicate id', () => {
      expect(rules([row(), row()])).toContain('MENTION-ROW vm-0001 id error');
    });
    it('needs every field the ADR names', () => {
      const { valid_to: _t, ...rest } = row();
      expect(rules([rest])).toContain('MENTION-ROW vm-0001 valid_to error');
    });
    it('needs contested and reconstruction to be booleans', () => {
      expect(rules([row({ contested: 'yes' })])).toContain('MENTION-ROW vm-0001 contested error');
      expect(rules([row({ reconstruction: 1 })])).toContain('MENTION-ROW vm-0001 reconstruction error');
    });
    it('needs a form, when given, to state its text and language', () => {
      expect(check([row({ form: { text: 'torna, torna, fratre', language: 'la' } })])).toEqual([]);
      expect(rules([row({ form: { text: 'torna' } })])).toContain('MENTION-ROW vm-0001 form error');
    });
  });

  it('MENTION-KIND: the kind is ethnonym or speech', () => {
    expect(rules([row({ kind: 'toponym' })])).toEqual(['MENTION-KIND vm-0001 kind error']);
  });

  it('MENTION-PLACE: the place is a Place record, located or not', () => {
    expect(rules([row({ place: NOT_A_PLACE.id })])).toEqual(['MENTION-PLACE vm-0001 place error']);
    expect(rules([row({ place: 'tc:tc:place:place-000099' })])).toEqual(['MENTION-PLACE vm-0001 place error']);
  });

  describe('MENTION-DATES', () => {
    it('needs EDTF on both ends', () => {
      expect(rules([row({ valid_from: 'late 6th c.' })])).toContain('MENTION-DATES vm-0001 valid_from error');
    });
    it('refuses a mention that ends before it begins', () => {
      expect(rules([row({ valid_from: '0590', valid_to: '0587' })])).toContain('MENTION-DATES vm-0001 valid_to error');
    });
  });

  describe('MENTION-EVIDENCE', () => {
    it('needs at least one textual Evidence record targeting the mention', () => {
      const records = world([passage(1, '0630', { evidence_type: 'cartographic' })]);
      expect(rules([row()], records)).toEqual(['MENTION-EVIDENCE vm-0001 id error']);
    });
    it('does not count a passage about another mention', () => {
      const records = world([passage(1, '0630', { target: { entity: LAYER.id, feature: 'vm-0002' } })]);
      expect(rules([row(), row({ id: 'vm-0002' })], records)).toEqual(['MENTION-EVIDENCE vm-0001 id error']);
    });
    it('needs each passage to carry its source’s composition date', () => {
      const records = world([passage(1, '0630'), passage(2, '', { valid_from: undefined })]);
      expect(rules([row()], records)).toEqual(['MENTION-EVIDENCE vm-0001 valid_from error']);
    });
    it('needs derived_evidence to name passages about this mention', () => {
      const records = world([passage(1, '0630'), passage(2, '0814')]);
      expect(check([row({ derived_evidence: [passage(2, '0814').id] })], records)).toEqual([]);
      expect(rules([row({ derived_evidence: ['tc:tc:evidence:evidence-000099'] })], records)).toEqual(['MENTION-EVIDENCE vm-0001 derived_evidence error']);
    });
  });

  describe('MENTION-CONFIDENCE', () => {
    const verified = { locator: { value: 'II.15', state: 'verified', proposed_by: 'person' } };
    it('uses the shared confidence values', () => {
      expect(rules([row({ confidence: 'likely' })])).toEqual(['MENTION-CONFIDENCE vm-0001 confidence error']);
    });
    it('holds a contested mention to possible at most', () => {
      expect(rules([row({ contested: true, confidence: 'probable' })])).toEqual(['MENTION-CONFIDENCE vm-0001 confidence error']);
      expect(check([row({ contested: true, confidence: 'possible' })])).toEqual([]);
    });
    it('holds a mention known only from sources composed over a century later to possible at most', () => {
      const late = world([passage(1, '0814')]);
      expect(rules([row({ confidence: 'probable' })], late)).toEqual(['MENTION-CONFIDENCE vm-0001 confidence error']);
      expect(check([row({ confidence: 'probable' })])).toEqual([]);
    });
    it('accepts secure from two independent sources with a verified locator', () => {
      const records = world([passage(1, '0630', verified), passage(2, '0640')]);
      expect(check([row({ confidence: 'secure' })], records)).toEqual([]);
    });
    it('does not count a derived passage toward secure', () => {
      const records = world([passage(1, '0630', verified), passage(2, '0640')]);
      expect(rules([row({ confidence: 'secure', derived_evidence: [passage(2, '0640').id] })], records)).toEqual(['MENTION-CONFIDENCE vm-0001 confidence error']);
    });
    it('does not count two passages of one source as two', () => {
      const records = world([passage(1, '0630', verified), passage(2, '0630', { source: source(1).id })]);
      expect(rules([row({ confidence: 'secure' })], records)).toEqual(['MENTION-CONFIDENCE vm-0001 confidence error']);
    });
    it('needs a verified locator for secure', () => {
      const records = world([passage(1, '0630'), passage(2, '0640')]);
      expect(rules([row({ confidence: 'secure' })], records)).toEqual(['MENTION-CONFIDENCE vm-0001 confidence error']);
    });
  });

  describe('REF-FEATURE on a mentions layer', () => {
    it('accepts a mention id as a feature of the layer', () => {
      expect(check([row()]).filter((v) => v.rule === 'REF-FEATURE')).toEqual([]);
    });
    it('refuses a feature the mentions file does not have', () => {
      const records = world([passage(1, '0630'), passage(2, '0630', { target: { entity: LAYER.id, feature: 'vm-0404' } })]);
      expect(check([row()], records).filter((v) => v.rule === 'REF-FEATURE').map((v) => v.value)).toEqual(['vm-0404']);
    });
  });
});

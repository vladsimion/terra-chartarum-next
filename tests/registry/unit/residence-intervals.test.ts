import { describe, expect, it } from 'vitest';
import { RESIDENCE_INTERVALS_PATH } from '../../../src/registry/residence-intervals.js';
import type { RegistryRecord } from '../../../src/registry/types.js';
import { validateRegistry } from '../../../src/registry/validate.js';
import { evidence, layer, place, record, source } from '../support/builders.js';

/*
 * ADR 0029 (TCX-85 grill): a residence interval is an authored row of the residence-intervals
 * layer, one per prince per seat, bounded by the charters it cites. The gate judges the rows
 * through the RESIDENCE-* rules, and REF-FEATURE accepts an interval id as a feature of the layer.
 */
const LAYER = layer(4, { role: 'historical', asset: 'derived:residence-intervals', time_mode: 'per_feature', envelope: '1330/1714' });
const SEAT = place(1, { location: { lon: 25.46, lat: 44.93 } });
const UNLOCATED = place(2);
const PRINCE = record('person', 1);

const row = (o: Record<string, unknown> = {}) => ({
  id: 'ri-0001',
  place: SEAT.id,
  prince: PRINCE.id,
  valid_from: '1437-04-08',
  valid_to: '1437-04-08',
  confidence: 'probable',
  ...o,
});
const charter = (n: number, date: string, o: Partial<RegistryRecord> = {}) =>
  evidence(n, { target: { entity: LAYER.id, feature: 'ri-0001' }, evidence_type: 'archival', valid_from: date, ...o });

function world(extra: RegistryRecord[] = [charter(1, '1437-04-08')]): RegistryRecord[] {
  return [LAYER, SEAT, UNLOCATED, PRINCE, source(1), record('dataset', 1), ...extra];
}

const check = (rows: unknown[], records = world()) =>
  validateRegistry(records, { residenceIntervals: rows }).violations.filter((v) => v.rule.startsWith('RESIDENCE-') || v.rule === 'REF-FEATURE');
const rules = (rows: unknown[], records?: RegistryRecord[]) => check(rows, records).map((v) => `${v.rule} ${v.entity} ${v.field} ${v.severity}`);

describe('residence intervals (ADR 0029)', () => {
  it('accept a single-charter interval at a located seat', () => {
    expect(check([row()])).toEqual([]);
  });

  it('accept a two-charter interval bounded by its first and last charter', () => {
    const records = world([charter(1, '1437-04-08'), charter(2, '1439-08-21')]);
    expect(check([row({ valid_to: '1439-08-21' })], records)).toEqual([]);
  });

  it('report findings against the interval file, as errors at every lifecycle', () => {
    const [v] = check([row({ prince: 'tc:tc:person:person-000099' })]);
    expect(v).toMatchObject({ rule: 'RESIDENCE-PRINCE', entity: 'ri-0001', file: RESIDENCE_INTERVALS_PATH, severity: 'error' });
  });

  it('are not judged when the interval file was not read', () => {
    expect(validateRegistry(world()).violations.filter((v) => v.rule.startsWith('RESIDENCE-'))).toEqual([]);
  });

  describe('RESIDENCE-ROW', () => {
    it('needs an object with an ri-NNNN id', () => {
      const found = rules(['ri-0001', row({ id: 'seat-1' })]).filter((r) => r.startsWith('RESIDENCE-ROW'));
      expect(found).toEqual(['RESIDENCE-ROW null [0] error', 'RESIDENCE-ROW seat-1 id error']);
    });
    it('refuses a duplicate id', () => {
      expect(rules([row(), row()])).toContain('RESIDENCE-ROW ri-0001 id error');
    });
    it('needs every field the ADR names', () => {
      const { confidence: _c, ...rest } = row();
      expect(rules([rest])).toContain('RESIDENCE-ROW ri-0001 confidence error');
    });
  });

  it('RESIDENCE-PLACE: the seat is a place with a location', () => {
    expect(rules([row({ place: UNLOCATED.id })])).toContain('RESIDENCE-PLACE ri-0001 place error');
    expect(rules([row({ place: PRINCE.id })])).toContain('RESIDENCE-PLACE ri-0001 place error');
  });

  it('RESIDENCE-PRINCE: the prince is a person', () => {
    expect(rules([row({ prince: SEAT.id })])).toContain('RESIDENCE-PRINCE ri-0001 prince error');
  });

  describe('RESIDENCE-DATES', () => {
    it('needs EDTF on both ends', () => {
      expect(rules([row({ valid_to: 'spring 1437' })])).toContain('RESIDENCE-DATES ri-0001 valid_to error');
    });
    it('refuses an interval that ends before it begins', () => {
      expect(rules([row({ valid_from: '1440', valid_to: '1437', reconstruction: true })])).toContain('RESIDENCE-DATES ri-0001 valid_to error');
    });
  });

  describe('RESIDENCE-CHARTER', () => {
    it('needs at least one archival Evidence record targeting the interval', () => {
      const records = world([charter(1, '1437-04-08', { evidence_type: 'textual' })]);
      expect(rules([row({ reconstruction: true })], records)).toContain('RESIDENCE-CHARTER ri-0001 id error');
    });
    it('does not count a charter that targets another interval', () => {
      const records = world([charter(1, '1437-04-08', { target: { entity: LAYER.id, feature: 'ri-0002' } })]);
      expect(rules([row({ reconstruction: true }), row({ id: 'ri-0002', reconstruction: true })], records)).toEqual(['RESIDENCE-CHARTER ri-0001 id error']);
    });
  });

  describe('RESIDENCE-BOUNDS', () => {
    it('holds the ends to the first and last charter', () => {
      const records = world([charter(1, '1437-04-08'), charter(2, '1439-08-21')]);
      expect(rules([row({ valid_from: '1436', valid_to: '1440' })], records)).toEqual(['RESIDENCE-BOUNDS ri-0001 valid_from error', 'RESIDENCE-BOUNDS ri-0001 valid_to error']);
    });
    it('lets a marked reconstruction stretch beyond them', () => {
      expect(check([row({ valid_from: '1436', valid_to: '1446', reconstruction: true })])).toEqual([]);
    });
    it('needs each charter to carry its own date', () => {
      const records = world([charter(1, '1437-04-08'), charter(2, '', { valid_from: undefined })]);
      expect(rules([row()], records)).toContain(`RESIDENCE-BOUNDS ri-0001 valid_from error`);
    });
  });

  describe('RESIDENCE-CONFIDENCE', () => {
    it('uses the shared confidence values', () => {
      expect(rules([row({ confidence: 'likely' })])).toContain('RESIDENCE-CONFIDENCE ri-0001 confidence error');
    });
    it('refuses secure from charters alone', () => {
      const records = world([charter(1, '1437-04-08'), charter(2, '1439-08-21')]);
      expect(rules([row({ valid_to: '1439-08-21', confidence: 'secure' })], records)).toEqual(['RESIDENCE-CONFIDENCE ri-0001 confidence error']);
    });
    it('accepts secure when a source outside the chancery agrees', () => {
      const records = world([charter(1, '1437-04-08'), charter(2, '1439-08-21'), charter(3, '1438', { evidence_type: 'textual' })]);
      expect(check([row({ valid_to: '1439-08-21', confidence: 'secure' })], records)).toEqual([]);
    });
    it('never makes a single-charter interval secure', () => {
      const records = world([charter(1, '1437-04-08'), charter(3, '1437', { evidence_type: 'textual' })]);
      expect(rules([row({ confidence: 'secure' })], records)).toEqual(['RESIDENCE-CONFIDENCE ri-0001 confidence error']);
    });
  });

  describe('REF-FEATURE on the residence-intervals layer', () => {
    it('accepts an interval id as a feature of the layer', () => {
      expect(check([row()]).filter((v) => v.rule === 'REF-FEATURE')).toEqual([]);
    });
    it('refuses a feature the interval file does not have', () => {
      const records = world([charter(1, '1437-04-08'), charter(2, '1437-04-08', { target: { entity: LAYER.id, feature: 'ri-0404' } })]);
      expect(check([row()], records).filter((v) => v.rule === 'REF-FEATURE').map((v) => v.value)).toEqual(['ri-0404']);
    });
  });
});

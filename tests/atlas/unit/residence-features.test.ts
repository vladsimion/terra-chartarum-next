import { describe, expect, it } from 'vitest';
import { residenceFeatures } from '../../../src/atlas/build/residence-features.js';
import type { RegistryRecord } from '../../../src/registry/types.js';
import { HELD, PUBLIC } from '../../registry/support/bibliography.js';
import { record } from '../../registry/support/builders.js';

/*
 * ADR 0029 §8 (TCX-85): the residence-intervals layer is derived. Each interval row is drawn as a
 * point at its seat's location, from the public view only; an interval whose place or prince is
 * held is not drawn, and the build counts it. Pure: rows and records in, features out.
 */
const place = (n: number, o: Partial<RegistryRecord> = {}) =>
  record('place', n, { ...PUBLIC, place_type: 'settlement', names: [{ name: `Place ${n}`, language: 'ro', kind: 'historic' }], location: { lon: 25 + n, lat: 44 }, ...o });
const person = (n: number, name: string, o: Partial<RegistryRecord> = {}) =>
  record('person', n, { ...PUBLIC, title: name, names: [{ name, language: 'ro', kind: 'historic' }], ...o });

const targoviste = place(1, { title: 'Târgoviște' });
const bucuresti = place(2, { title: 'București' });
const vlad = person(1, 'Vlad II Dracul');
const radu = person(2, 'Radu III cel Frumos');

const row = (o: Record<string, unknown> = {}) => ({
  id: 'ri-0001',
  place: targoviste.id,
  prince: vlad.id,
  valid_from: '1437-04-08',
  valid_to: '1437-04-08',
  confidence: 'probable',
  ...o,
});
const ri2 = row({ id: 'ri-0002', place: bucuresti.id, prince: radu.id, valid_from: '1470-03-06', valid_to: '1470-03-06' });

describe('residenceFeatures', () => {
  it('draws each interval as a point at its seat, with its dates, prince and confidence', () => {
    const { features, withheld } = residenceFeatures([row(), ri2], [targoviste, bucuresti, vlad, radu]);
    expect(withheld).toBe(0);
    expect(features).toHaveLength(2);
    expect(features[0]).toEqual({
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [26, 44] },
      properties: {
        id: 'ri-0001',
        place: targoviste.id,
        place_name: 'Târgoviște',
        prince: vlad.id,
        prince_name: 'Vlad II Dracul',
        valid_from: '1437-04-08',
        valid_to: '1437-04-08',
        confidence: 'probable',
        reconstruction: false,
        label: 'Vlad II Dracul at Târgoviște, 1437-04-08 (probable)',
        name: 'Vlad II Dracul at Târgoviște, 1437-04-08 (probable)',
      },
    });
  });

  it('labels a span with both ends and marks a reconstruction', () => {
    const [feature] = residenceFeatures([row({ valid_to: '1439-08-21', reconstruction: true })], [targoviste, vlad]).features;
    expect(feature?.properties).toMatchObject({
      reconstruction: true,
      label: 'Vlad II Dracul at Târgoviște, 1437-04-08 to 1439-08-21 (probable, reconstructed)',
    });
  });

  it('withholds an interval whose seat or prince is held, and counts it', () => {
    const heldSeat = { ...bucuresti, ...HELD };
    const heldPrince = { ...vlad, ...HELD };
    const { features, withheld } = residenceFeatures([row(), ri2], [targoviste, heldSeat, heldPrince, radu]);
    expect(features).toEqual([]);
    expect(withheld).toBe(2);
  });

  it('withholds a malformed row rather than drawing it (the gate reports it)', () => {
    const { features, withheld } = residenceFeatures(['ri-0003', row({ place: 'tc:tc:place:place-000099' })], [targoviste, vlad]);
    expect(features).toEqual([]);
    expect(withheld).toBe(2);
  });

  it('orders the features by interval id', () => {
    const { features } = residenceFeatures([ri2, row()], [targoviste, bucuresti, vlad, radu]);
    expect(features.map((f) => f.properties.id)).toEqual(['ri-0001', 'ri-0002']);
  });
});

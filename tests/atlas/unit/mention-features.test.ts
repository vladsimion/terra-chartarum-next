import { describe, expect, it } from 'vitest';
import { mentionFeatures } from '../../../src/atlas/build/mention-features.js';
import { MENTION_LAYERS } from '../../../src/registry/mentions.js';
import type { RegistryRecord } from '../../../src/registry/types.js';
import { HELD, PUBLIC } from '../../registry/support/bibliography.js';
import { evidence, record } from '../../registry/support/builders.js';

/*
 * ADR 0030 §6–7 (TCX-112): a mentions layer is derived. Each mention whose place is located is
 * drawn as a point there, from the public view only, labelled with both its reported date and its
 * sources' composition dates. A mention at an unlocated place is listed, never pinned; one whose
 * place or passages are held is left off and counted. Pure: rows and records in, features out.
 */
const VLACH = MENTION_LAYERS[0]!;
const LAYER = record('layer', 5, { ...PUBLIC, asset: VLACH.asset });
const larisa = record('place', 1, { ...PUBLIC, title: 'Larisa', place_type: 'settlement', location: { lon: 22.42, lat: 39.64 } });
const haemus = record('place', 2, { ...PUBLIC, title: 'Haemus', place_type: 'region', location_status: 'unlocated' });

const row = (o: Record<string, unknown> = {}) => ({
  id: 'vm-0002',
  kind: 'ethnonym',
  place: larisa.id,
  valid_from: '1066',
  valid_to: '1066',
  confidence: 'possible',
  ...o,
});
const passage = (n: number, feature: string, composed: string, o: Partial<RegistryRecord> = {}) =>
  evidence(n, { ...PUBLIC, target: { entity: LAYER.id, feature }, valid_from: composed, ...o });

const world = (...extra: RegistryRecord[]) => [LAYER, larisa, haemus, passage(1, 'vm-0002', '1075/1078'), ...extra];

describe('mentionFeatures', () => {
  it('draws a mention at a located place, with its reported and composition dates', () => {
    const { features, withheld, unlocated } = mentionFeatures(VLACH, LAYER.id, [row()], world());
    expect(withheld).toBe(0);
    expect(unlocated).toEqual([]);
    expect(features).toEqual([
      {
        type: 'Feature',
        geometry: { type: 'Point', coordinates: [22.42, 39.64] },
        properties: {
          id: 'vm-0002',
          kind: 'ethnonym',
          place: larisa.id,
          place_name: 'Larisa',
          valid_from: '1066',
          valid_to: '1066',
          composed: ['1075/1078'],
          confidence: 'possible',
          contested: false,
          reconstruction: false,
          label: 'Vlachs named at Larisa, reported 1066; source composed 1075/1078 (possible)',
          name: 'Vlachs named at Larisa, reported 1066; source composed 1075/1078 (possible)',
        },
      },
    ]);
  });

  it('labels a speech mention, a span, several sources and a contested reading', () => {
    const rows = [row({ kind: 'speech', valid_from: '0586', valid_to: '0587', contested: true })];
    const [feature] = mentionFeatures(VLACH, LAYER.id, rows, world(passage(2, 'vm-0002', '0814'))).features;
    expect(feature?.properties).toMatchObject({
      composed: ['0814', '1075/1078'],
      contested: true,
      label: 'Romance speech recorded at Larisa, reported 0586 to 0587; sources composed 0814, 1075/1078 (possible, contested)',
    });
  });

  it('lists a mention at an unlocated place instead of pinning it', () => {
    const { features, withheld, unlocated } = mentionFeatures(VLACH, LAYER.id, [row({ place: haemus.id })], world());
    expect(features).toEqual([]);
    expect(withheld).toBe(0);
    expect(unlocated).toEqual(['vm-0002 (Haemus)']);
  });

  it('withholds a mention whose place or every passage is held, and counts it', () => {
    const heldPlace = { ...larisa, ...HELD };
    expect(mentionFeatures(VLACH, LAYER.id, [row()], [LAYER, heldPlace, passage(1, 'vm-0002', '1075/1078')]).withheld).toBe(1);
    const heldPassage = passage(1, 'vm-0002', '1075/1078', HELD);
    const { features, withheld } = mentionFeatures(VLACH, LAYER.id, [row()], [LAYER, larisa, heldPassage]);
    expect(features).toEqual([]);
    expect(withheld).toBe(1);
  });

  it('withholds a malformed row rather than drawing it (the gate reports it)', () => {
    const { features, withheld } = mentionFeatures(VLACH, LAYER.id, ['vm-0003', row({ place: 'tc:tc:place:place-000099' })], world());
    expect(features).toEqual([]);
    expect(withheld).toBe(2);
  });

  it('reads only passages about its own layer and mention', () => {
    const other = passage(3, 'vm-0002', '0900', { target: { entity: 'tc:tc:layer:layer-000009', feature: 'vm-0002' } });
    const [feature] = mentionFeatures(VLACH, LAYER.id, [row()], world(other)).features;
    expect(feature?.properties.composed).toEqual(['1075/1078']);
  });
});

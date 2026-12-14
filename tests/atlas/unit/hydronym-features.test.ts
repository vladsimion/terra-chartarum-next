import { describe, expect, it } from 'vitest';
import { hydronymFeatures } from '../../../src/atlas/build/hydronym-features.js';
import { HELD, PUBLIC } from '../../registry/support/bibliography.js';
import { record } from '../../registry/support/builders.js';

/*
 * ADR 0031 §3, §7 (TCX-113): the hydronym layer is derived and draws nothing yet. A river's course
 * is drawn only from a named basis, decided later, so each river with a public form is listed as not
 * drawn, by id and name; a form whose river or source is held is left off and counted. Pure.
 */
const mures = record('place', 1, { ...PUBLIC, title: 'Mureș', place_type: 'river', location_status: 'unlocated' });
const olt = record('place', 2, { ...HELD, title: 'Olt', place_type: 'river', location_status: 'unlocated' });
const dai = record('source', 1, { ...PUBLIC });
const heldSource = record('source', 2, { ...HELD });

const form = (id: string, river: string, source = dai.id) => ({ id, river, source, form: { text: 'Μορήσης', language: 'grc' }, valid_from: '0952~', valid_to: '0952~', confidence: 'possible', corpus: 'none' });
const world = [mures, olt, dai, heldSource];

describe('hydronymFeatures', () => {
  it('draws no feature and lists each river with a public form once', () => {
    const built = hydronymFeatures({ forms: [form('hf-0001', mures.id), form('hf-0002', mures.id)], derivations: [] }, world);
    expect(built).toEqual({ features: [], withheld: 0, unlocated: [`${mures.id} (Mureș)`] });
  });

  it('leaves off and counts a form whose river or source is held', () => {
    const built = hydronymFeatures({ forms: [form('hf-0001', olt.id), form('hf-0002', mures.id, heldSource.id), 'hf-0003'], derivations: [] }, world);
    expect(built).toEqual({ features: [], withheld: 3, unlocated: [] });
  });
});

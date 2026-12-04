import type { RegistryRecord } from '../types.js';
import { defineRecordRule } from './framework.js';

/** Families whose records need rights and licence information (Constitution VI). */
const NEEDS_RIGHTS = new Set(['evidence', 'layer', 'dataset', 'map', 'attestation', 'essay']);

function rightsOf(record: RegistryRecord): Record<string, unknown> | null {
  const rights = record.rights;
  return rights !== null && typeof rights === 'object' ? (rights as Record<string, unknown>) : null;
}

/** Every dataset, feature, image and claim carries rights and a licence. */
export const rightsMissing = defineRecordRule({
  id: 'RIGHTS-MISSING',
  from: 'ready_for_build',
  requires: [...NEEDS_RIGHTS].map((family) => ({ family, field: 'rights' })),
  families: [...NEEDS_RIGHTS],
  check: (record) => {
    const rights = rightsOf(record);
    if (!rights) return { field: 'rights', value: null, expected: 'a rights object with a licence' };
    if (typeof rights.licence !== 'string' || rights.licence.trim() === '') {
      return { field: 'rights.licence', value: rights.licence ?? null, expected: 'a non-empty licence' };
    }
    return undefined;
  },
});

/**
 * Images need reproduction rights cleared. That is a separate fact from the text being out of
 * copyright, so `text_public_domain` never satisfies it (Constitution VI). Maps are exempt from this
 * gate because their pages withhold an uncleared image instead (record-view.ts).
 */
export const rightsCleared = defineRecordRule({
  id: 'RIGHTS-CLEARED',
  from: 'publishable',
  check: (record) => {
    // a map may be published with an image it cannot show: the page withholds the image and says why (spec 004 US1.5, data-model.md "Image source")
    if (record.family === 'map') return undefined;
    const images = record.images;
    if (!Array.isArray(images) || images.length === 0) return undefined;
    if (rightsOf(record)?.reproduction_cleared === true) return undefined;
    return {
      field: 'rights.reproduction_cleared',
      value: rightsOf(record)?.reproduction_cleared ?? null,
      expected: 'reproduction_cleared: true before publishing images',
    };
  },
});

export const RIGHTS_RULES = [rightsMissing, rightsCleared];

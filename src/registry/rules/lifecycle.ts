import { DERIVED_ASSETS } from '../schemas/atlas-values.js';
import { LIFECYCLE_VALUES, RELEASE_VALUES, SIDE_STATES } from '../schemas/shared.js';
import { ESSAY_STAGES, isEssayStage, lifecycleFor } from '../stages.js';
import { defineRecordRule } from './framework.js';

/** Unknown lifecycle values fail validation (ADR 0003 §1). */
export const lifeValue = defineRecordRule({
  id: 'LIFE-VALUE',
  from: 'always',
  check: (record) =>
    (LIFECYCLE_VALUES as readonly string[]).includes(String(record.lifecycle))
      ? undefined
      : { field: 'lifecycle', value: record.lifecycle ?? null, expected: `one of ${LIFECYCLE_VALUES.join(' | ')}` },
});

/** An essay's lifecycle is derived from its editorial stage, never set by hand (US5.4). */
export const lifeEssayDerived = defineRecordRule({
  id: 'LIFE-ESSAY-DERIVED',
  from: 'always',
  families: ['essay'],
  check: (record) => {
    // blocked and superseded are side states reachable from any stage
    if ((SIDE_STATES as readonly string[]).includes(String(record.lifecycle))) return undefined;
    if (!isEssayStage(record.stage)) {
      return { field: 'stage', value: record.stage ?? null, expected: `one of ${ESSAY_STAGES.join(' | ')}` };
    }
    const derived = lifecycleFor(record.stage, record.design_qa_passed === true);
    if (record.lifecycle === derived) return undefined;
    return { field: 'lifecycle', value: record.lifecycle ?? null, expected: `${derived}, derived from stage ${record.stage}` };
  },
});

/**
 * Availability (a runnable asset exists) is derived, never stored. A `published` layer whose asset
 * is missing fails the build (US5.5). Judged only when the asset index is supplied.
 */
export const lifeAvailability = defineRecordRule({
  id: 'LIFE-AVAILABILITY',
  from: 'published',
  families: ['layer'],
  check: (record, { options }) => {
    if (!options.assetIndex || typeof record.asset !== 'string') return undefined;
    if ((DERIVED_ASSETS as readonly string[]).includes(record.asset)) return undefined; // built from the registry (spec 012 R4)
    if (options.assetIndex.has(record.asset)) return undefined;
    return { field: 'asset', value: record.asset, expected: 'a runnable asset that exists in the repository' };
  },
});

/** A superseded record names its successor or is marked withdrawn, not both; only a superseded record is withdrawn (FR-013, T110). */
export const lifeSuperseded = defineRecordRule({
  id: 'LIFE-SUPERSEDED',
  from: 'always',
  check: (record) => {
    // `withdrawn` means what the tombstone shows: retired, with no successor (spec 001 T110). On a
    // live record it would retire nothing, and beside a successor it contradicts it.
    if (record.withdrawn !== undefined && record.lifecycle !== 'superseded') {
      return { field: 'withdrawn', value: record.withdrawn, expected: 'withdrawn only on a superseded record; set lifecycle: superseded to retire it' };
    }
    if (record.lifecycle !== 'superseded') return undefined;
    if (record.withdrawn !== undefined && record.superseded_by !== undefined) {
      return { field: 'withdrawn', value: record.withdrawn, expected: 'either superseded_by (a successor) or withdrawn: true (none), not both' };
    }
    if (record.superseded_by === record.id) {
      return { field: 'superseded_by', value: record.superseded_by, expected: 'a successor other than the record itself' };
    }
    if (record.superseded_by === undefined && record.withdrawn !== true) {
      return { field: 'superseded_by', value: null, expected: 'superseded_by naming the successor, or withdrawn: true when there is none' };
    }
    return undefined;
  },
});

/** Release is held or released; a record with no release is held (FR-015). */
export const relValue = defineRecordRule({
  id: 'REL-VALUE',
  from: 'always',
  check: (record) =>
    record.release === undefined || (RELEASE_VALUES as readonly string[]).includes(String(record.release))
      ? undefined
      : { field: 'release', value: record.release, expected: `one of ${RELEASE_VALUES.join(' | ')}` },
});

export const LIFECYCLE_RULES = [lifeValue, lifeEssayDerived, lifeAvailability, lifeSuperseded, relValue];

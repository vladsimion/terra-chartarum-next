import { DERIVED_ASSETS } from '../schemas/atlas-values.js';
import type { RegistryRecord } from '../types.js';
import { defineRule, type Finding } from './framework.js';

function targetOf(record: RegistryRecord): { entity?: unknown; feature?: unknown } {
  const target = record.target;
  return target !== null && typeof target === 'object' ? (target as { entity?: unknown; feature?: unknown }) : {};
}

const isEvidence = (r: RegistryRecord) => r.family === 'evidence';

/**
 * A claim about a single feature must say where the geometry came from (US2.1). Not for a feature
 * of a derived layer: its point is drawn at a Place's location, and the Place carries that
 * geometry's provenance (ADR 0029, TCX-85).
 */
export const provGeometry = defineRule({
  id: 'PROV-GEOMETRY',
  from: 'ready_for_build',
  check: ({ records, index }) => {
    const findings: Finding[] = [];
    const derived = (entity: unknown) => {
      const asset = typeof entity === 'string' ? index.get(entity)?.asset : undefined;
      return (DERIVED_ASSETS as readonly unknown[]).includes(asset);
    };
    for (const record of records.filter(isEvidence)) {
      const target = targetOf(record);
      if (target.feature !== undefined && !derived(target.entity) && !record.geometry_provenance) {
        findings.push({
          record,
          field: 'geometry_provenance',
          value: null,
          expected: 'geometry provenance when the target is a feature',
        });
      }
    }
    return findings;
  },
});

/** Reconstructions are always flagged as such, never passed off as documentary evidence (Constitution III). */
export const provReconstruction = defineRule({
  id: 'PROV-RECONSTRUCTION',
  from: 'ready_for_build',
  check: ({ records }) => {
    const findings: Finding[] = [];
    for (const record of records.filter(isEvidence)) {
      if (record.geometry_provenance === 'scholarly_reconstruction' && record.reconstruction !== true) {
        findings.push({
          record,
          field: 'reconstruction',
          value: record.reconstruction ?? null,
          expected: 'reconstruction: true for a scholarly_reconstruction',
        });
      }
    }
    return findings;
  },
});

/** Every claim names its source and what kind of witness it is. */
export const provSource = defineRule({
  id: 'PROV-SOURCE',
  from: 'ready_for_build',
  requires: [
    { family: 'evidence', field: 'source' },
    { family: 'evidence', field: 'evidence_type' },
  ],
  check: ({ records }) => {
    const findings: Finding[] = [];
    for (const record of records.filter(isEvidence)) {
      for (const field of ['source', 'evidence_type'] as const) {
        if (!record[field]) {
          findings.push({ record, field, value: null, expected: `${field} on every evidence record` });
        }
      }
    }
    return findings;
  },
});

const HISTORICAL_ROLES = ['historical', 'evidence', 'map-overlay'];

/** Modern reference geometry is context only; it is never historical evidence (Constitution III). */
export const provModernAsEvidence = defineRule({
  id: 'PROV-MODERN-AS-EVIDENCE',
  from: 'always',
  check: ({ records }) => {
    const findings: Finding[] = [];
    for (const record of records) {
      if (record.geometry_provenance !== 'modern_reference') continue;
      if (record.family === 'evidence') {
        findings.push({
          record,
          field: 'geometry_provenance',
          value: record.geometry_provenance,
          expected: 'historical geometry provenance; modern_reference is never evidence',
        });
      } else if (record.family === 'layer' && HISTORICAL_ROLES.includes(String(record.role))) {
        findings.push({
          record,
          field: 'geometry_provenance',
          value: record.geometry_provenance,
          expected: `a context role for modern_reference geometry (role is ${String(record.role)})`,
        });
      }
    }
    return findings;
  },
});

/**
 * The claims whose dimensions are required (ADR 0028 §5): those a research essay cites, in its
 * `evidence` list or its body's claim citations, and those any essay lists as key claims.
 */
function registeredClaims(records: readonly RegistryRecord[]): Set<string> {
  const ids = new Set<string>();
  const strings = (value: unknown) => (Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string') : []);
  for (const essay of records) {
    if (essay.family !== 'essay') continue;
    for (const id of strings(essay.key_claims)) ids.add(id);
    if (essay.tier !== 'research_essay') continue;
    for (const id of strings(essay.evidence)) ids.add(id);
    const body = essay.body as { tags?: { tag?: string; props?: Record<string, string> }[] } | undefined;
    for (const tag of body?.tags ?? []) {
      if ((tag.tag === 'Cite' || tag.tag === 'EvidencePanel') && typeof tag.props?.evidence === 'string') ids.add(tag.props.evidence);
    }
  }
  return ids;
}

/**
 * Every registered claim names the analytical dimensions it draws on (constitution Principle XI,
 * ADR 0020 §7, scoped by ADR 0028 §5). A claim no research essay cites and no essay keys has a
 * missing tag reported as a warning. Which values are allowed is ENUM-INVALID's call; this rule asks
 * only that there is at least one.
 */
export const dimMissing = defineRule({
  id: 'DIM-MISSING',
  from: 'ready_for_build',
  requires: [{ family: 'evidence', field: 'analytical_dimensions' }],
  check: ({ records }) => {
    const findings: Finding[] = [];
    const registered = registeredClaims(records);
    for (const record of records.filter(isEvidence)) {
      const dimensions = record.analytical_dimensions;
      if (!Array.isArray(dimensions) || dimensions.length === 0) {
        findings.push({
          record,
          field: 'analytical_dimensions',
          value: dimensions ?? null,
          expected: 'one or more analytical dimensions (FRAMEWORK.md)',
          ...(registered.has(record.id) ? {} : { from: 'never' as const }),
        });
      }
    }
    return findings;
  },
});

export const PROVENANCE_RULES = [provGeometry, provReconstruction, provSource, provModernAsEvidence, dimMissing];

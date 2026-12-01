import { isPublic } from './publication.js';
import { DERIVED_ASSETS } from './schemas/atlas-values.js';
import type { RegistryRecord } from './types.js';

export type PublicRecord = { id: string; family: string } & Record<string, unknown>;

/*
 * Public output is projected from an allowlist per family (FR-009, ADR 0006 item 15). A field that
 * is not listed is private by default, so a new field stays out of every page, payload, index and
 * export until someone adds it here. Never listed: `private`, `file`, `origin`, `slug_history`,
 * `provenance_chain`, editorial stage and every `legacy_*` / `editor_confirmed` field.
 */
const COMMON = ['id', 'family', 'title', 'slug', 'lifecycle', 'release', 'same_as'];
/** Lists of references; entries that are not public are dropped. */
const COMMON_LIST_REFS = ['relations'];

interface Allow {
  fields?: string[];
  listRefs?: string[];
  scalarRefs?: string[];
}

const DATES = ['valid_from', 'valid_to', 'date_label'];

const BY_FAMILY: Record<string, Allow> = {
  // spec 005 data-model.md "Public projection"
  place: { fields: ['place_type', 'location_status', 'names', 'location', ...DATES] },
  map: {
    // spec 004 data-model.md "Public projection"; `record_scope` and `open_questions` are added because the page shows them. Never `physical`.
    fields: [
      'edition_state', 'repository', 'images', 'rights', 'record_scope', 'witness_kind', 'open_questions', 'title_original', 'date_published',
      'atlas_context', 'dimensions', 'language', 'significance', 'provenance', 'attribution', 'georeferencing_status', 'verification',
      'last_verified', 'field_status', 'basis',
    ],
    listRefs: ['makers', 'coverage', 'attribution_evidence', 'bibliography'],
    scalarRefs: ['publication_place'],
  },
  cartographer: { fields: ['kind', 'names', 'roles', 'life_dates', 'active'], listRefs: ['bibliography'] },
  source: { fields: ['source_kind', 'is_finding_aid'], scalarRefs: ['entry'] },
  dataset: { fields: ['version', 'licence', 'rights'], listRefs: ['bibliography'] },
  // the source path (`asset`) is not projected: only the built path, derived from the slug, reaches a page
  layer: {
    fields: ['role', 'description', 'geometry', 'geometry_provenance', 'images', 'rights', 'theme', 'tags', 'synonyms', 'envelope', 'time_mode', 'facets', 'documentation'],
    listRefs: ['bibliography'],
    scalarRefs: ['dataset'],
  },
  collection: { fields: ['description'], listRefs: ['members', 'default_layers'] },
  essay: {
    // only what the page shows (spec 003 research R11); jira, signoffs, stage_history, open_questions, legacy_url and redirect_switched stay private
    // TCX-104: tier and version for the status panel; changelog, last_reviewed, first_published_on and open_items are derived below
    fields: ['question', 'thesis', 'authors', 'accent', 'published_on', 'tier', 'version'],
    listRefs: ['evidence', 'maps', 'places', 'sources', 'layers', 'bibliography'],
  },
  route: { fields: DATES },
  event: { fields: DATES },
  period: { fields: DATES },
  // the long description is the Markdown beside the record (spec 007 data-model.md)
  room: { fields: ['order', 'short_description', 'copy_status', 'body'] },
  bibliography_entry: { fields: ['csl', 'section', 'digital_copy', 'survival'], scalarRefs: ['edition_of', 'translation_of'] },
  attestation: { fields: ['form', 'silence_state', 'confidence'], scalarRefs: ['place', 'source'] },
  // spec 012, ADR 0023: what a person's page shows
  person: { fields: ['names', 'life_dates'], listRefs: ['bibliography'] },
  evidence: {
    fields: ['evidence_type', 'geometry_provenance', 'reconstruction', 'confidence', 'rights', 'last_verified', ...DATES],
    scalarRefs: ['source'],
  },
};

/** The parts of a place role readers may see (spec 012); the place must be public, and only public evidence is named. */
const PLACE_ROLE_FIELDS = ['role', 'basis', 'confidence', 'valid_from', 'valid_to', 'holder', 'shelfmark'];

/** The parts of a locator that readers may see; the consulted copy is picked by its own allow-list. */
const LOCATOR_FIELDS = ['value', 'state', 'verified_by', 'verified_on'];

/** The parts of a consulted copy that readers may see (T109: `{ edition, url | shelfmark }`). */
const CONSULTED_COPY_FIELDS = ['edition', 'url', 'shelfmark'];

function pick(source: Record<string, unknown>, keys: string[]): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const key of keys) if (source[key] !== undefined) out[key] = structuredClone(source[key]);
  return out;
}

/** A locator's public parts, its consulted copy reduced to the parts readers may see. */
function publicLocator(locator: Record<string, unknown>): Record<string, unknown> {
  const out = pick(locator, LOCATOR_FIELDS);
  const copy = locator.consulted_copy;
  if (copy !== null && typeof copy === 'object' && !Array.isArray(copy)) {
    const picked = pick(copy as Record<string, unknown>, CONSULTED_COPY_FIELDS);
    if (Object.keys(picked).length > 0) out.consulted_copy = picked;
  }
  return out;
}

function targetEntity(record: RegistryRecord): unknown {
  return (record.target as { entity?: unknown } | undefined)?.entity;
}

const strings = (value: unknown): string[] => (Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string') : []);
const objects = (value: unknown): Record<string, unknown>[] => (Array.isArray(value) ? value.filter((v): v is Record<string, unknown> => v !== null && typeof v === 'object') : []);
const text = (value: unknown): boolean => typeof value === 'string' && value.trim() !== '';

/**
 * What an essay's status panel may show (TCX-104), derived from the full record so that nothing
 * private is copied: the changelog without commits, the day of the latest sign-off without its
 * signer, the first-edition date of an inherited essay (its old address stays private), and counts
 * of open items.
 */
function essayStatus(essay: RegistryRecord, byId: ReadonlyMap<string, RegistryRecord>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  const changelog = objects(essay.changelog).map((e) => pick(e, ['version', 'on', 'note']));
  if (changelog.length > 0) out.changelog = changelog;
  const signed = Object.values(essay.signoffs && typeof essay.signoffs === 'object' ? (essay.signoffs as Record<string, unknown>) : {})
    .map((s) => (s && typeof s === 'object' ? (s as { on?: unknown }).on : undefined))
    .filter((on): on is string => typeof on === 'string')
    .sort();
  if (signed.length > 0) out.last_reviewed = signed.at(-1);
  if (essay.tier === 'inherited' && typeof essay.first_published_on === 'string') out.first_published_on = essay.first_published_on;

  const body = essay.body as { tags?: { name?: string; props?: Record<string, string> }[] } | undefined;
  const cited = new Set([
    ...strings(essay.evidence),
    ...(body?.tags ?? []).filter((t) => t.name === 'Cite' || t.name === 'EvidencePanel').map((t) => t.props?.evidence ?? ''),
  ].filter((id) => id !== ''));
  const claims = [...cited].map((id) => byId.get(id)).filter((r): r is RegistryRecord => r?.family === 'evidence');
  // ADR 0028 §5: the claims the essay registers are all it cites (research tier) or its key claims (essay tier)
  const registered = essay.tier === 'research_essay' ? claims : strings(essay.key_claims).map((id) => byId.get(id)).filter((r): r is RegistryRecord => r?.family === 'evidence');
  out.open_items = {
    pending_locators: claims.filter((c) => (c.locator as { state?: unknown } | undefined)?.state !== 'verified').length,
    untagged_claims: registered.filter((c) => strings(c.analytical_dimensions).length === 0).length,
    open_questions: strings(essay.open_questions).length,
    undeclared_figures: essay.tier === 'inherited' ? objects(essay.interactions).filter((i) => !text(i.question) || !text(i.interpretation)).length : 0,
  };
  return out;
}

/**
 * The public face of a registry: exactly the entities that are `published` and `released`, with
 * only allowlisted fields, and only references to other public entities (FR-015). Evidence about
 * an entity that is not public is left out rather than describing a held entity.
 */
export function projectPublic(records: readonly RegistryRecord[]): PublicRecord[] {
  let candidates = records.filter(isPublic);
  // evidence needs a public target; dropping it may in turn remove what only it linked to
  for (;;) {
    const ids = new Set(candidates.map((r) => r.id));
    const kept = candidates.filter((r) => r.family !== 'evidence' || ids.has(String(targetEntity(r))));
    if (kept.length === candidates.length) break;
    candidates = kept;
  }
  const publicIds = new Set(candidates.map((r) => r.id));
  const byId = new Map(records.map((r) => [r.id, r] as const));

  const out: PublicRecord[] = candidates.map((record) => {
    const allow = BY_FAMILY[record.family] ?? {};
    const projected: Record<string, unknown> = pick(record, [...COMMON, ...(allow.fields ?? [])]);
    for (const field of [...COMMON_LIST_REFS, ...(allow.listRefs ?? [])]) {
      const value = record[field];
      if (Array.isArray(value)) projected[field] = value.filter((id) => typeof id === 'string' && publicIds.has(id));
    }
    for (const field of allow.scalarRefs ?? []) {
      const value = record[field];
      if (typeof value === 'string' && publicIds.has(value)) projected[field] = value;
    }
    if (record.family === 'evidence') {
      const target = record.target as { entity?: unknown; feature?: unknown };
      projected.target = pick(target as Record<string, unknown>, ['entity', 'feature']);
      if (record.locator && typeof record.locator === 'object') {
        projected.locator = publicLocator(record.locator as Record<string, unknown>);
      }
    }
    if (record.family === 'essay') {
      Object.assign(projected, essayStatus(record, byId));
      const rooms = record.rooms as { primary?: unknown; secondary?: unknown } | undefined;
      if (rooms && typeof rooms === 'object') {
        const projectedRooms: Record<string, unknown> = {};
        if (typeof rooms.primary === 'string' && publicIds.has(rooms.primary)) projectedRooms.primary = rooms.primary;
        projectedRooms.secondary = Array.isArray(rooms.secondary) ? rooms.secondary.filter((id) => typeof id === 'string' && publicIds.has(id)) : [];
        projected.rooms = projectedRooms;
      }
      if (Array.isArray(record.interactions)) {
        projected.interactions = record.interactions
          .filter((i): i is Record<string, unknown> => i !== null && typeof i === 'object')
          .map((i) => ({
            ...pick(i, ['id', 'component', 'question', 'interpretation']),
            evidence: Array.isArray(i.evidence) ? i.evidence.filter((id) => typeof id === 'string' && publicIds.has(id)) : [],
          }));
      }
    }
    if (record.family === 'bibliography_entry') {
      const objects = (value: unknown) => (Array.isArray(value) ? value.filter((i): i is Record<string, unknown> => i !== null && typeof i === 'object') : []);
      const isPublicId = (id: unknown): id is string => typeof id === 'string' && publicIds.has(id);
      if (record.place_roles !== undefined) {
        // a role on a held place is dropped whole: it cannot be drawn or named (spec 012 FR-005)
        projected.place_roles = objects(record.place_roles)
          .filter((r) => isPublicId(r.place))
          .map((r) => ({ place: r.place, ...pick(r, PLACE_ROLE_FIELDS), evidence: Array.isArray(r.evidence) ? r.evidence.filter(isPublicId) : [] }));
      }
      if (record.people !== undefined) {
        // a link to a held person is dropped whole: the page cannot name them (ADR 0023)
        projected.people = objects(record.people)
          .filter((l) => isPublicId(l.person))
          .map((l) => ({ person: l.person, ...pick(l, ['role', 'basis', 'confidence']), evidence: Array.isArray(l.evidence) ? l.evidence.filter(isPublicId) : [] }));
      }
      if (record.attribution_history !== undefined) {
        // a note on a held place or held source is dropped, note and all, so its text cannot describe held material
        projected.attribution_history = objects(record.attribution_history)
          .filter((n) => isPublicId(n.place) && (n.source === undefined || isPublicId(n.source)))
          .map((n) => pick(n, ['place', 'source', 'note']));
      }
    }
    // a derived asset names how the layer is built, never a file, so the edition page can find the
    // network layer (spec 012 T062); a source path stays private
    if (record.family === 'layer' && typeof record.asset === 'string' && (DERIVED_ASSETS as readonly string[]).includes(record.asset)) projected.asset = record.asset;
    if (record.family === 'layer' && record.georef && typeof record.georef === 'object') {
      const georef = record.georef as Record<string, unknown>;
      const projectedGeoref = pick(georef, ['annotation', 'transformation', 'residual_error_m', 'control_points', 'confidence']);
      // the map is named only when the map is public, so a held map's id does not reach a page
      if (typeof georef.map === 'string' && publicIds.has(georef.map)) projectedGeoref.map = georef.map;
      projected.georef = projectedGeoref;
    }
    if (record.family === 'attestation' && record.locator && typeof record.locator === 'object') {
      projected.locator = publicLocator(record.locator as Record<string, unknown>);
    }
    return projected as PublicRecord;
  });
  return out.sort((a, b) => a.id.localeCompare(b.id));
}

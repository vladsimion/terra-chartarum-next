import { z } from 'zod';
import { DATE_FIELDS, EntityBase } from './entity.js';
import { RightsShape } from './evidence.js';
import { isHttpsUrl } from '../values.js';

/*
 * Family shapes from data-model.md "Family fields". Types only: a field being present is
 * FAM-REQUIRED's call (by lifecycle), so an early research record still loads.
 */

/** An image of a map (spec 004 data-model.md "Image source"). Every key optional: `MAP-IMAGE` judges what is missing, so a draft record still loads. */
export const ImageSourceSchema = z.looseObject({
  type: z.string().optional(),
  url: z.string().optional(),
  static_url: z.string().optional(),
  attribution: z.string().optional(),
  licence: z.string().optional(),
  alt: z.string().optional(),
  witness_kind: z.string().optional(),
});

const OpenQuestion = z.looseObject({ field: z.string().optional(), question: z.string().optional(), would_resolve: z.string().optional() });

export const MapSchema = EntityBase.extend({
  record_scope: z.string().optional(),
  witness_kind: z.string().optional(),
  open_questions: z.array(OpenQuestion).optional(),
  makers: z.array(z.string()).optional(),
  title_original: z.string().optional(),
  date_published: z.string().optional(),
  publication_place: z.string().optional(),
  edition_state: z.string().optional(),
  repository: z.string().optional(),
  atlas_context: z.string().optional(),
  dimensions: z.object({ height_mm: z.number().positive(), width_mm: z.number().positive() }).optional(),
  language: z.string().optional(),
  coverage: z.array(z.string()).optional(),
  significance: z.string().optional(),
  provenance: z.string().optional(),
  attribution: z.string().optional(),
  attribution_evidence: z.array(z.string()).optional(),
  georeferencing_status: z.string().optional(),
  bibliography: z.array(z.string()).optional(),
  verification: z.string().optional(),
  last_verified: z.string().optional(),
  field_status: z.record(z.string(), z.string()).optional(),
  basis: z.looseObject({ provenance: z.string().optional(), atlas_context: z.string().optional() }).optional(),
  images: z.array(ImageSourceSchema).optional(),
  /** Import only (spec 008 FR-013, FR-021): the original legacy values. Membership here; MIG-LEGACY judges where they may appear and their values. */
  legacy_record_scope: z.string().optional(),
  legacy_custody: z.string().optional(),
  legacy_publication_status: z.string().optional(),
  /** Held-sheet observations. Validated, never projected or displayed in v1 (FR-007, ADR 0002). */
  physical: z.record(z.string(), z.unknown()).optional(),
  rights: RightsShape.optional(),
});

/** A room (spec 007 data-model.md). Types only: ROOM-COPY judges the values, so an early record still loads. The long description is the Markdown beside the record, attached by the loader as `body`. */
export const RoomSchema = EntityBase.extend({
  order: z.number().optional(),
  short_description: z.string().optional(),
  copy_status: z.string().optional(),
});

export const CartographerSchema = EntityBase.extend({
  kind: z.string().optional(),
  names: z.array(z.string()).optional(),
  roles: z.array(z.string()).optional(),
  life_dates: z.string().optional(),
  active: z.string().optional(),
  bibliography: z.array(z.string()).optional(),
});

/** A name of a place (spec 005 data-model.md). Every key optional: `PLACE-NAMES` judges what is missing, so a draft record still loads. */
const PlaceName = z.looseObject({
  name: z.string().optional(),
  language: z.string().optional(),
  kind: z.string().optional(),
  valid_from: z.unknown().optional(),
  valid_to: z.unknown().optional(),
});

export const PlaceSchema = EntityBase.extend({
  place_type: z.string().optional(),
  location_status: z.string().optional(),
  names: z.array(PlaceName).optional(),
  /** WGS84 decimal degrees; `PLACE-LOCATION` judges the numbers. */
  location: z.unknown().optional(),
  /** A specialist term for how the location was derived, kept as the source wrote it; `vocabulary` names the file that maps it (TC-D016, spec 008 FR-016). */
  geometry_provenance: z.string().optional(),
  ...DATE_FIELDS,
});

export const SourceSchema = EntityBase.extend({
  is_finding_aid: z.boolean().default(false),
  source_kind: z.string().optional(),
  /** The bibliography entry this source is cited as (spec 006 data model; spec 003 reads it to format a citation). */
  entry: z.string().optional(),
  /** ADR 0027: the source's place in the evidence hierarchy, A–G (ENUM-INVALID); tier G needs a bias audit. */
  evidence_tier: z.string().optional(),
  /** ADR 0027: pointers to bias-audit score sheets, `{sheet, unit, scored_by, scored_on}`; the scores stay on the sheet (ESSAY-BIAS-AUDIT). */
  bias_audit: z.unknown().optional(),
});

/**
 * Where a dataset built from someone else's data came from, and which release of it (TCX-65). Types
 * only; `DATASET-PIN` judges the parts. A dataset of the project's own making has none.
 */
const Upstream = z.looseObject({ url: z.string().optional(), pin: z.string().optional() });

export const DatasetSchema = EntityBase.extend({
  /** The historical question the dataset answers (Constitution I; T124). FAM-REQUIRED asks for it. */
  question: z.string().optional(),
  /** This project's own label for the dataset; the upstream release, if any, is `upstream.pin`. */
  version: z.string().optional(),
  upstream: Upstream.optional(),
  licence: z.string().optional(),
  /** Entries the dataset is documented by (spec 006 FR-003). */
  bibliography: z.array(z.string()).optional(),
  rights: RightsShape.optional(),
});

/** A facet an editor declares for the inspector; `LAYER-FACET` judges the parts. */
const Facet = z.looseObject({ property: z.string().optional(), label: z.string().optional(), kind: z.string().optional() });

const HttpsUrl = z.string().refine(isHttpsUrl, 'an https URL');

/** The georeferencing of an overlay (FR-019). Types only; `LAYER-GEOREF` judges the parts and the values. */
const Georef = z.looseObject({
  map: z.string().optional(),
  annotation: z.string().optional(),
  transformation: z.string().optional(),
  residual_error_m: z.unknown().optional(),
  control_points: z.unknown().optional(),
  confidence: z.string().optional(),
});

export const LayerSchema = EntityBase.extend({
  role: z.string().optional(),
  asset: z.string().optional(),
  dataset: z.string().optional(),
  geometry: z.string().optional(),
  geometry_provenance: z.string().optional(),
  images: z.array(z.string()).optional(),
  /** Shown in the inspector; the index carries its first paragraph (spec 005 contracts/build-outputs.md). */
  description: z.string().optional(),
  theme: z.string().optional(),
  tags: z.array(z.string()).optional(),
  synonyms: z.array(z.string()).optional(),
  envelope: z.string().optional(),
  time_mode: z.string().optional(),
  facets: z.unknown().optional(),
  documentation: z.array(z.object({ label: z.string(), url: HttpsUrl })).optional(),
  georef: Georef.optional(),
  /** Entries the layer is documented by (spec 006 FR-003). */
  bibliography: z.array(z.string()).optional(),
  rights: RightsShape.optional(),
});

/**
 * A bibliography entry (spec 006 data-model.md): the YAML adds only `section`, the edition
 * relations and an external digital copy to the common fields. Identifiers and keywords live in the
 * CSL-JSON file `csl` names, and an entry carries no `rights` in v1 (FR-011).
 */
/**
 * A place role on an edition (ADR 0021, spec 012 data-model.md). Every key optional and typed only:
 * the PLACE-ROLE-* rules and ENUM-INVALID judge the values, so a draft still loads.
 */
export const PlaceRoleSchema = z.looseObject({
  place: z.string().optional(),
  role: z.string().optional(),
  basis: z.string().optional(),
  confidence: z.string().optional(),
  valid_from: z.string().optional(),
  valid_to: z.string().optional(),
  holder: z.string().optional(),
  shelfmark: z.string().optional(),
  evidence: z.array(z.string()).optional(),
});

/** A person linked to an edition, by role (ADR 0023, spec 012 data-model.md). Typed only: PERSON-LINK judges the values. */
export const PersonLinkSchema = z.looseObject({
  person: z.string().optional(),
  role: z.string().optional(),
  basis: z.string().optional(),
  confidence: z.string().optional(),
  evidence: z.array(z.string()).optional(),
});

/** A superseded attribution of an edition (FR-004): a historiography note, never a place role and never drawn. */
const AttributionNote = z.looseObject({ place: z.string().optional(), source: z.string().optional(), note: z.string().optional() });

export const BibliographyEntrySchema = EntityBase.extend({
  csl: z.string().optional(),
  section: z.string().optional(),
  edition_of: z.string().optional(),
  translation_of: z.string().optional(),
  digital_copy: HttpsUrl.optional(),
  place_roles: z.array(PlaceRoleSchema).optional(),
  people: z.array(PersonLinkSchema).optional(),
  attribution_history: z.array(AttributionNote).optional(),
  survival: z.string().optional(),
});

export const CollectionSchema = EntityBase.extend({
  /** The historical question the collection's layers answer together (GLOSSARY "Collection"; T124). FAM-REQUIRED asks for it. */
  question: z.string().optional(),
  description: z.string().optional(),
  members: z.unknown().optional(),
  default_layers: z.unknown().optional(),
});

/** Route, event and period carry dates and nothing else beyond the entity base. */
export const DatedSchema = EntityBase.extend({ ...DATE_FIELDS });

/**
 * A person (ADR 0023, spec 012): one record per person, linked from editions by role. Names as a
 * place has them; life dates as one EDTF value (DATE-INVALID); editions about the person listed in
 * `bibliography[]`. Not a Cartographer profile, which stays the maker of maps.
 */
export const PersonSchema = EntityBase.extend({
  names: z.array(z.looseObject({ name: z.string().optional(), language: z.string().optional(), kind: z.string().optional() })).optional(),
  life_dates: z.string().optional(),
  bibliography: z.array(z.string()).optional(),
});

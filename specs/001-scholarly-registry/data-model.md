# Data Model: Scholarly Entity Registry

Terms follow `GLOSSARY.md`. Rules cite the spec (FR-/US-) and ADR 0006. `*` marks a required field.

## Shared types

| Type | Definition |
|---|---|
| `StableId` | Boundary form `tc:{authority}:{family}:{local-id}`. Authority `[a-z0-9][a-z0-9-]*`, family from the closed list (segment pattern `[a-z][a-z0-9_-]*`, a superset of the legacy pattern so `bibliography_entry` fits), local-id `[A-Za-z0-9][A-Za-z0-9._:-]*` (imports) or `{family}-{6 digits}` (minted). Unique per family. |
| `Origin` | `legacy` \| `minted` |
| `Lifecycle` | `proposed, researching, verified, ready_for_build, in_build, qa, publishable, published, superseded, blocked` (ADR 0003) |
| `Release` | `held` \| `released`, default `held` |
| `Confidence` | `secure, probable, possible, conjectural, unknown` |
| `GeometryProvenance` | `source_geometry, georeferenced_trace, scholarly_reconstruction, generalized_editorial, modern_reference` |
| `HistoricalDate` | An EDTF level 0-1 string with four-digit signed years: `0106`, `-0106`, `1595-03`, `159X`, `15XX`, `1595?`, `1595/1602` (ADR 0007). Precision (`day, month, year, decade, century, range`; `unknown` when missing) is **derived** from it, never authored. |
| `EvidenceType` | `textual, cartographic, archaeological, archival, other` (extensible only by ADR) |
| `SilenceState` | `non_survival, non_survey, non_request, alternative_naming, outside_frame, source_not_applicable, meaningful_silence` |
| `LocatorState` | `verified, pending` |
| `SameAs` | `{ authority*, id* }`, authority from the allowlist |
| `Rights` | `{ licence*, attribution, reproduction_cleared: boolean, text_public_domain: boolean }` (out-of-copyright text and reproduction rights are separate, Constitution VI) |

## Entity (every family)

| Field | Rule |
|---|---|
| `id*` | `StableId`; must match filename and `family` directory (US1.1, 1.4) |
| `family*` | closed list: essay, map, cartographer, place, source, attestation, dataset, layer, collection, route, event, period, room, bibliography_entry, evidence, person (FR-001; `person` added by spec 012, ADR 0023) |
| `origin*` | `Origin` |
| `title*`, `slug*` | mutable; slug unique among live slugs |
| `slug_history[]` | former slugs; none may equal a live slug (FR-013) |
| `lifecycle*` | `Lifecycle`; essays derive it from stage and must not set it (US5.4) |
| `release*` | `Release` |
| `same_as[]` | `SameAs` (FR-003) |
| `relations[]` | declared references, each a `StableId`; every one must resolve (FR-005) |
| `superseded_by` | `StableId`, required when `lifecycle = superseded` and a successor exists (FR-013) |
| `private` | optional block of private fields; never projected (FR-009) |
| `vocabulary` | optional name of a specialist vocabulary (`vocab-mappings/<name>.yaml`); the record's `lifecycle`, `confidence`, `evidence_type` and `geometry_provenance` may then use that corpus's own terms (TC-D016) |
| `legacy_family`, `legacy_confidence`, `legacy_review_state`, `legacy_layer_status`, `legacy_reviewer`, `legacy_review_date`, `legacy_normalization_method`, `editor_confirmed`, `confirmed_by`, `confirmed_on` | optional, imports only (FR-014, FR-011). The `IMPORT-*` rules constrain a record only until the import is **confirmed**: `editor_confirmed: true` with `confirmed_by` (a person, never an automated tool) and `confirmed_on`. A bare flag confirms nothing and is reported by `IMPORT-CONFIRMED`; afterwards the record follows its own lifecycle. A row with `legacy_normalization_method: llm_assisted` needs `adjudicated_by` and `adjudicated_on` before it is `publishable` (`AUTO-UNADJUDICATED`). |
| `legacy_record_scope`, `legacy_custody`, `legacy_publication_status` (maps) | optional, imports only: the original legacy values (spec 008 FR-013, `MIG-LEGACY`); a legacy record also keeps its legacy local-id as its slug or in `slug_history` (`MIG-SLUG`) and withholds an image until the editor clears it (`MIG-IMAGE-CLEARED`). See [spec 008's data model](../008-migration-cutover/data-model.md). |

## Evidence record (`family = evidence`)

| Field | Rule |
|---|---|
| `target*` | `{ entity: StableId, feature?: string }`; entity must resolve; `feature` must exist in the referenced geometry file when given |
| `source*` | `StableId` of a source; finding aids are rejected (stage-5 rule) |
| `locator` | `{ value*, state*: LocatorState, proposed_by*: person | ai, verified_by?, verified_on?, consulted_copy?, archived_copy?, archived_on? }`; `verified` requires all three of `verified_by`, `verified_on`, `consulted_copy` (US2.2); `consulted_copy` is `{ edition*, url?, shelfmark? }` with at least one of `url` (an `https` URL of the scan) or `shelfmark`, never free text (T109, clarified 2026-12-01); a locator with `proposed_by = ai` cannot be `verified` unless `verified_by` names a person; `archived_copy` (an `https` web-archive snapshot of the consulted copy) and `archived_on` (`YYYY-MM-DD`, not in the future) come together or not at all, and never change the verification (spec 010 FR-018, `LOC-ARCHIVED`) |
| `evidence_type*` | `EvidenceType` |
| `valid_from`, `valid_to` | `HistoricalDate`; the start is not definitely later than the end (`DATE-INVALID`, `DATE-ORDER`) |
| `date_label` | free text for display; `date_precision` is derived and a record that sets it fails (`DATE-PRECISION-AUTHORED`) |
| `geometry_provenance` | required when the target is a feature; `scholarly_reconstruction` also requires `reconstruction: true` (US2.1) |
| `reconstruction` | boolean; reconstructions are always flagged |
| `confidence*` | `Confidence` (`secure` · `probable` · `possible` · `conjectural` · `unsupported` · `unknown`, ADR 0020); `secure` forbidden if any supporting locator is `pending` (US2.5) |
| `analytical_dimensions` | list of `AnalyticalDimension` (13 values, `FRAMEWORK.md`); unknown values fail `ENUM-INVALID`; one or more required from `ready_for_build` (`DIM-MISSING`; constitution XI, ADR 0020) |
| `rights` | `Rights`; required from `ready_for_build` (US2.3). Families that carry rights: evidence, layer, dataset, map, attestation, essay. A place is an authority record: its rights ride on its sources and evidence. |
| `last_verified` | date |
| `provenance_chain[]` | refs to `provenance/` steps (FR-008) |

## Attestation (`family = attestation`)

place × source × form. `place*`, `source*` (StableIds), `form*` (`name, depiction, silence`, extensible by ADR). When `form = silence`, exactly one `silence_state*` is required and `confidence = secure` additionally requires `source_coverage_verified: true` (FR-004). `silence_state` on any other form or family is a violation.

## Reference fields

Every field that points at another record. `referenceFields(record)` returns them all and `REF-UNKNOWN` checks each one.

| Family | Reference fields |
|---|---|
| all | `relations[]`, `superseded_by` |
| evidence | `target.entity`, `source`, `provenance_chain[]` (resolves to provenance steps) |
| attestation | `place`, `source` |
| collection | `members[]`, `default_layers[]` |
| map | `makers[]` (cartographer IDs), `coverage[]` and `publication_place` (place), `attribution_evidence[]` (evidence), `bibliography[]` (bibliography entry) |
| layer | `dataset`, `georef.map` (an overlay's map, spec 005) |
| essay | `evidence[]`, `maps[]`, `places[]`, `sources[]` |
| bibliography_entry | `edition_of`, `translation_of`; inside each item of `place_roles[]`: `place` and `evidence[]`; of `attribution_history[]`: `place` and `source`; of `people[]`: `person` and `evidence[]` (spec 012) |
| person | `bibliography[]` (bibliography entries; spec 012) |

Typed references must point at the right family (`REF-FAMILY`): essay `maps[]` → map, `places[]` → place, `sources[]` → source, `evidence[]` → evidence; collection `members[]` and `default_layers[]` → layer; map `makers[]` → cartographer, `coverage[]` and `publication_place` → place, `attribution_evidence[]` → evidence, `bibliography[]` → bibliography entry; cartographer, dataset and layer `bibliography[]` → bibliography entry; source `entry`, bibliography entry `edition_of` and `translation_of` → bibliography entry; layer `dataset` → dataset and `georef.map` → map; evidence `source` → source; attestation `place` → place and `source` → source; bibliography entry `place_roles[].place` and `attribution_history[].place` → place, `place_roles[].evidence[]` → evidence, `attribution_history[].source` → source (a field in a list of objects names the item: `place_roles[0].place`); `superseded_by` → the record's own family. `relations[]` and an evidence `target.entity` may point at anything.

## Family fields

Minimum fields per family beyond the Entity base. Everything not listed is optional or defined by a later spec. A field that no schema defines for the family is an error (`FAM-UNKNOWN`), so a later spec adds its fields to the family's schema before records may carry them.

| Family | Required | Optional |
|---|---|---|
| map | `makers[]`, `witness_kind` (an object record only, `MAP-SCOPE`) | the fields of [spec 004's data model](../004-collection-catalogue/data-model.md) (replaces `edition_state`, `repository`, `images: string[]` and the physical-object placeholder) |
| cartographer | `kind` | `names`, `roles`, `life_dates`, `active`, `bibliography` (spec 004's data model) |
| place | `place_type` (a port is `port`) | `location_status`, `names`, `location` (spec 005's data model; judged by `PLACE-NAMES` and `PLACE-LOCATION` from `ready_for_build`) |
| source | `is_finding_aid` (boolean, default `false`) | `source_kind`, `entry` (the bibliography entry the source is cited as; `SRC-ENTRY`, [spec 006's data model](../006-bibliography/data-model.md)), `evidence_tier` (`A`–`G`, the evidence hierarchy) and `bias_audit[]` (`{sheet, unit, scored_by, scored_on}` pointers to score sheets; ADR 0027, `ESSAY-BIAS-AUDIT`) |
| dataset | `version` (the project's own label for the dataset), `question` (the historical question it answers, Constitution I; T124, 2026-12-01) | `licence`, `bibliography[]` (spec 006), `upstream` (`url`, `pin`: the release of someone else's data the dataset was built from, as a DOI, release tag or sha256; `DATASET-PIN`, TCX-65) |
| layer | `role` (`context, historical, evidence, map-overlay`), `asset` (path, or a derived asset: `derived:place-roles`, spec 012; `derived:residence-intervals`, ADR 0029; `derived:vlach-mentions`, ADR 0030; `derived:hydronym-forms`, ADR 0031), `dataset` | `geometry_provenance`, and from [spec 005's data model](../005-atlas/data-model.md) `theme`, `tags`, `synonyms`, `envelope`, `time_mode`, `facets`, `documentation`, `georef` (judged by the `LAYER-*` rules; the layer's source path is never projected), and `bibliography[]` (spec 006) |
| collection | `question` (the historical question its layers answer together; T124, 2026-12-01) | `description`, `members[]`, `default_layers[]` ([spec 005's data model](../005-atlas/data-model.md); `REF-COLLECTION-SUBSET`) |
| route, event, period | none | `valid_from`, `valid_to`, `date_label` |
| bibliography_entry | `csl` (path to CSL-JSON) | `section` (spec 003), `edition_of`, `translation_of` (entries; `BIB-EDITION`) and `digital_copy` (an `https` URL); the CSL-JSON is one item whose `id` is the entry's stable ID (`BIB-CSL`); identifiers and keywords live there, not in the YAML ([spec 006's data model](../006-bibliography/data-model.md)). An edition may also carry `place_roles[]` (ADR 0021: at most one `produced_at`, dated `held_at` with holder; each with `basis`, `confidence` and `evidence[]`; `PLACE-ROLE-*`), `attribution_history[]` (superseded attributions, each `place`, `source`, `note`; never drawn) and `survival` (`surviving`, `none_known`, `unknown`), and `people[]` (person links: `person`, `role` from `person_role`, `basis`, `confidence`, `evidence[]`; `PERSON-LINK`, ADR 0023) ([spec 012's data model](../012-printing-network/data-model.md)) |
| person | — | `names[]` (`name`, `language`, `kind`; one or more from `ready_for_build`, `PERSON-NAMES`), `life_dates` (EDTF, `DATE-INVALID`), `bibliography[]` (ADR 0023; [spec 012's data model](../012-printing-network/data-model.md)) |

Modern reference geometry is context only: a layer whose `geometry_provenance` is `modern_reference` MUST have role `context`, and an evidence record MUST NOT have geometry provenance `modern_reference` (`PROV-MODERN-AS-EVIDENCE`, Constitution III).

## Essay (`family = essay`)

`stage*` (the nine editorial stages) and `design_qa_passed` (boolean, used only to tell `qa` from `publishable`, ADR 0003 §2); optional `portal_dimensions[]`, each one of `Measure, Witness, Use, Cosmos, Power, Silence` (FR-012, no UI in v1); references `evidence[]`, `maps[]`, `places[]`, `sources[]`.

Spec 003 extends the essay with `question`, `thesis`, `rooms`, `layers[]`, `bibliography[]`, `accent`, `authors`, `published_on`, `stage_history`, `open_questions[]`, `interactions[]`, `signoffs`, `legacy_url`, `redirect_switched` and `jira`, and a bibliography entry with `section`; see [spec 003's data model](../003-essay-framework/data-model.md). An essay's body is the `.mdx` beside its record, attached in memory by the loader as `body` and never a field of the YAML.

## Collection (`family = collection`)

`members[]` (layer IDs), `default_layers[]`; `default_layers ⊆ members` (US3.2). A collection owns defaults, never geometry. Spec 005 adds no collection field: a collection's derived overview and rooms are computed (spec 005 data-model.md).

## Room (`family = room`)

Exactly seven, fixed IDs: `tc:tc:room:earth`, `map`, `city`, `border`, `road`, `archive`, `theatre`, in that order. A missing or extra room is a violation (ADR 0003 §7). Spec 007 adds `order` (1 to 7, the room's place in that order), `short_description` and `copy_status` (`draft` or `final`, absent means draft); the long description is the `.md` beside the record, attached in memory by the loader as `body` and never a field of the YAML. All seven are published and released (`ROOM-PUBLIC`); see [spec 007's data model](../007-rooms/data-model.md).

## Specialist vocabulary (`vocab-mappings/`)

A corpus whose evidence or lifecycle terms are stricter than the shared ones (the legacy Atlas's `in-preparation`, say) keeps them. A mapping file `vocab-mappings/<name>.yaml` says what each term means in the shared vocabularies; records opt in with `vocabulary: <name>`.

```yaml
vocabulary: atlas            # must equal the file name
lifecycle: { in-preparation: in_build, planned: proposed }
confidence: { high: probable }   # also: evidence_type, geometry_provenance
```

- Stored records are never rewritten. `validateRegistry` swaps each mapped term for its shared meaning before the rules run, so severity follows the mapped lifecycle.
- A term with no mapping is left as written and fails the ordinary rule (`LIFE-VALUE`, `ENUM-INVALID`).
- The file is strict: a misspelt table name, a name that differs from the file, or two files declaring one vocabulary is a load error (`LOAD-PARSE`).
- `VOCAB-UNKNOWN` (no such mapping file), `VOCAB-TARGET` (maps to a term the shared vocabulary lacks), `VOCAB-SHADOW` (a specialist term that is also a shared term must map to itself, so no corpus's `published` can mean something else).
- Not mapped: `silence_state`, `locator.state` and other enumerations, `release`, and `origin`. Only the four fields above.
- The public projection and reverse relationships read stored records and recognise shared terms only. A record that still uses a specialist `lifecycle` term is therefore never public until it is normalised, which is the safe direction. Applying the mapping before projection is part of the site build (T119).

## Provenance step (`provenance/`)

`id*`, `tool*`, `tool_version*`, `input*` (source ref + locator), `ran_on*`, `parameters`, `artefact` (`{ url | shelfmark, sha256 }` for large artefacts), `status*` (`proposed` \| `adjudicated`), `adjudicated_by`, `adjudicated_on` (both required when adjudicated). A publishable record whose chain holds a `proposed` step fails (FR-008).

## Derived (never stored)

- **Availability** of a layer: a runnable asset exists at build time. `published` + missing asset fails (US5.5).
- **Essay lifecycle**: from editorial stage (ADR 0003 §2).
- **Reverse relationships**: for each declared reference, the referring entities that are `published` and `released` (FR-007). Only public targets get an entry, so a held entity's id is never handed out.
- **Public record**: the allowlist projection of an entity that is `published` and `released` (FR-009, FR-015).
- **Redirects and tombstones**: one 301 per former slug to the current page; a superseded record keeps its own address as a tombstone linking to its live successor (null when there is none), and its former slugs redirect to the tombstone, never past it (FR-013, spec 002 FR-011). Every record's current slug stays claimed, a superseded record's included, so no live record can reuse the address a redirect starts from. `renderRedirects` writes the Cloudflare `_redirects` text and refuses a path that could inject extra rules.

## Residence intervals (`data/layers/residence-intervals.yaml`, ADR 0029)

Not records: the rows of the residence-intervals layer, read by the loader and judged by the `RESIDENCE-*` rules (amended 2026-12-09, TCX-85). The file is a mapping with one list, `intervals`. Each row:

| Field | Type / constraint |
|---|---|
| `id*` | `ri-NNNN`, unique, never reused or renumbered; Evidence targets it as `{ entity: <the layer>, feature: <id> }` |
| `place*` | a Place with a location; the build draws the interval there |
| `prince*` | a Person |
| `valid_from*`, `valid_to*` | EDTF; the dates of the first and last archival Evidence for the row, unless `reconstruction` |
| `confidence*` | shared confidence; `secure` needs non-archival Evidence and more than one day |
| `reconstruction` | `true` when a bound is inferred beyond the charters |
| `note` | free text, shown in the Atlas |

## Ethnonym mentions (`data/layers/vlach-mentions.yaml`, ADR 0030)

Not records: the rows of a mentions layer, one file per layer, read by the loader and judged by the `MENTION-*` rules (amended 2026-12-14, TCX-112). The file is a mapping with one list, `mentions`. Each row:

| Field | Type / constraint |
|---|---|
| `id*` | the layer's prefix and four digits (`vm-NNNN`), unique, never reused or renumbered; Evidence targets it as `{ entity: <the layer>, feature: <id> }` |
| `kind*` | `mention_kind`: `ethnonym` (the passage names the people) or `speech` (it records words of a Romance vernacular) |
| `place*` | a Place, located or not; only a located place is drawn |
| `valid_from*`, `valid_to*` | EDTF: the date the passage reports, not when its source was written (each Evidence carries that in its own `valid_from`) |
| `confidence*` | shared confidence; at most `possible` when `contested` or when every source was composed more than a century after `valid_to`; `secure` needs two independent sources and a verified locator |
| `form` | `{ text, language }`: the ethnonym or the words as the edition prints them; empty until a person reads the passage |
| `contested` | `true` when scholars dispute what the passage shows; each reading is its own Evidence |
| `derived_evidence` | Evidence ids whose source took the passage from another's; they do not count toward `secure` |
| `reconstruction` | `true` when a reported date is inferred |
| `note` | free text, shown in the Atlas |

## Hydronym forms (`data/layers/hydronym-forms.yaml`, ADR 0031)

Not records: a held river-name layer kept outside CND until CND is accepted, read by the loader and judged by the `HYDRONYM-*` rules (amended 2026-12-14, TCX-113). The file is a mapping with two lists, `forms` and `derivations`. Evidence targets either kind of row as `{ entity: <the layer>, feature: <id> }`.

Each form, one dated written form of a river's name in one source (Attestation-shaped):

| Field | Type / constraint |
|---|---|
| `id*` | `hf-NNNN`, unique, never reused or renumbered |
| `river*` | a Place with `place_type: river`; its standard modern names are on the Place's `names`, not rows |
| `source*` | the Source the form is read in |
| `locator*` | `{ value, state, proposed_by }`, as on Evidence; `pending` until a person reads it |
| `form*` | `{ text, language }`: the name as the source writes it, and the language of the *text*, never the name's language of origin |
| `valid_from*`, `valid_to*` | EDTF: the date of the document carrying the form (composition, issue or inscription); a later copy keeps the original's date and says so in `note` |
| `confidence*` | shared confidence, rating only the identification of the form with the river; at most `possible` when `contested`; `secure` needs a verified locator |
| `corpus` | `none`, required until the row names its CND attestation |
| `attestation` | the CND Attestation the row became, once CND is accepted |
| `contested` | `true` when scholars dispute which river the form names |
| `note` | free text |

Each derivation, one transmission path a scholar gives for a river's name:

| Field | Type / constraint |
|---|---|
| `id*` | `hd-NNNN`, unique, never reused or renumbered |
| `river*` | a Place with `place_type: river` |
| `path*` | `transmission_path`: `direct`, `via_slavic`, `via_hungarian` or `other` |
| `note` | free text; required for `other` |

Each derivation rests on at least one textual Evidence citing the scholar; its confidence rates the attribution, never the etymology. The project adopts no derivation.

## Lifecycle behaviour

States and order per ADR 0003. A rule's severity depends on lifecycle (R6):

| Check group | Error from | Below that |
|---|---|---|
| ID syntax, family, lifecycle value, duplicates, reference resolution, enum values | `proposed` (always) | n/a |
| Provenance, locator, rights fields | `ready_for_build` | warning |
| Full rule set (rights cleared, held-leak preconditions, adjudicated chain) | `publishable` | warning or lower rule |

Transitions are not enforced by the registry beyond value validity; the editor moves records. `superseded` and `blocked` are side states reachable from any state. For severity, `blocked` ranks as `proposed` (it is not progressing, so it can wait with gaps) and `superseded` ranks as `ready_for_build`: provenance, locator and rights rules still bind a retired record because it was public, but publication checks (asset availability, cleared images, adjudication) do not. The rank table is typed against the lifecycle vocabulary, so a new value cannot silently rank as `proposed`.

## Release behaviour

`held` is the default and the safe state. Public pages, payloads, search indexes, exports and redirects include an entity only when `lifecycle = published` and `release = released`. A held entity may still be referenced by another held or released entity; the reference is valid but never surfaces publicly (spec edge case).

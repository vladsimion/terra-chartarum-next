# Contract: rule IDs

Stable string IDs. Tests and CI assert on these, never on message text. "From" is the lowest lifecycle at which the rule is an error; below it the rule is a warning (`always` = every state). Each mutation in `tests/registry/mutations.test.ts` names the rule it must trigger (SC-003).

| Rule ID | Checks | Spec | From |
|---|---|---|---|
| `LOAD-PARSE` | file parses as YAML and matches its schema shape | FR-005 | always |
| `LOAD-PATH` | filename equals local-id and directory equals family | FR-002 | always |
| `ID-SYNTAX` | ID matches the boundary pattern; minted IDs match counter form | US1.4 | always |
| `ID-DUPLICATE` | no two records share a canonical ID; names both files | US1.3 | always |
| `ID-AUTHORITY` | authority is `tc` or on the allowlist | FR-002 | always |
| `ID-FAMILY` | family is in the closed list | FR-001 | always |
| `ID-ORIGIN` | `origin` present; `legacy` IDs match the legacy pattern | FR-002 | always |
| `LIFE-VALUE` | lifecycle is a known value | FR-005 | always |
| `LIFE-ESSAY-DERIVED` | essay lifecycle matches its stage, not set by hand | US5.4 | always |
| `ESSAY-QUESTION` | an essay at Concept or later has a `question` (spec 003; the rule is a stage check and is an error whenever it applies) | 003 FR-001 | always |
| `ESSAY-ROOMS` | `rooms.primary` is a room; at most two secondary rooms, each a room, none equal to the primary (from Concept) | 003 FR-014 | always |
| `ESSAY-HISTORY` | `stage_history` is contiguous from Concept, each stage once, with `on` and `by`; the last entry equals `stage` (from Concept) | 003 FR-003 | always |
| `ESSAY-ACCENT` | `accent`, when present, is a named accent slot (from Concept) | 003 FR-008 | always |
| `ESSAY-TIER` | `tier`, when present, is an `essay_tier` value (from Concept); from Corpus, `tier`, `tier_reason` and `tier_confirmed` (`by` and a valid `on`) are present | ADR 0025 §2 | always |
| `ESSAY-INHERITED` | an essay of tier `inherited` has `legacy_url` and a valid `first_published_on`; no other tier carries `first_published_on` (from Concept) | ADR 0026 §2 | always |
| `ESSAY-FIELD-NOTE` | an essay of tier `field_note` has at most 3 maps and no interaction declarations, and its body at most 2,500 words (from Corpus) | ADR 0025 §1 | always |
| `ESSAY-KEY-CLAIMS` | a `field_note` or `inherited` essay lists no `key_claims` (from Concept); from Research every key claim is one the essay cites; an `essay` that reached Research on or after 2026-11-30 lists at least one, each rated (not `unknown`) and tagged with an analytical dimension; more than 15 warns | ADR 0028 | always |
| `ESSAY-HYPOTHESES` | a `research_essay` that reached Research on or after 2026-11-29 lists at least two `hypotheses`, each with `statement` and `weakened_by`; for an `essay` reaching Research from 2026-11-30, each key claim rated `possible` or lower is named (`claims[]`) by two or more such hypotheses (ADR 0028 §3) (from Research) | ADR 0003 §5 | always |
| `ESSAY-CORPUS` | every ID in `maps[]` resolves and its record carries rights (from Corpus) | 003 FR-002 | always |
| `ESSAY-RESEARCH` | `evidence[]` present with locators; `open_questions` key present (from Research) | 003 FR-002 | always |
| `ESSAY-OUTLINE` | `thesis` present (from Outline) | 003 FR-001 | always |
| `ESSAY-INTERACTION` | each declaration has `question`, `interpretation` and resolving evidence; every body `<Interaction id>` is declared; from Build every declaration is used (from Outline) | 003 FR-007 | always |
| `ESSAY-DRAFT` | the `.mdx` body exists; every `<Cite>` and `<EvidencePanel>` names resolving Evidence whose source is not a finding aid (from Draft) | 003 FR-004, FR-010 | always |
| `ESSAY-BIAS-AUDIT` | a `research_essay` that reached Draft on or after 2026-11-29: every tier-`G` source it cites through its evidence has a `bias_audit` pointer with `sheet` (a Markdown file under `docs/research/` that exists), `unit`, `scored_by` and a valid `scored_on`; a cited source with no `evidence_tier` is reported (from Draft); also an `essay` reaching Research from 2026-11-30, for the tier-G sources behind its key claims (ADR 0028 §6) | ADR 0027, ADR 0028 | always |
| `ESSAY-BODY-DYNAMIC` | every prop of a framework tag in the body is a string literal (from Draft) | 003 FR-004 | always |
| `ESSAY-BUILD` | `layers[]` and `bibliography[]` resolve; every map the body shows exists (from Build) | 003 FR-004 | always |
| `ESSAY-SIGNOFF` | three named, dated sign-offs (historical, cartographic, data), or for tier `inherited` only `signoffs.inheritance`, and `design_qa_passed` (from Publish) | 003 FR-011, ADR 0026 §2 | always |
| `ESSAY-COOLING-OFF` | from Publish, for tiers `field_note`, `essay` and `research_essay` that reached Publish on or after 2026-11-29: `review_frozen_on` is a day and every sign-off is at least 2 / 7 / 14 days after it | ADR 0025 §4 | always |
| `ESSAY-VERSION` | `version` (`v1`, `v1.1`) and a `changelog` of `{version, on, note}` whose last entry is the current version (from Publish, every tier) | ADR 0025 §5 | always |
| `ESSAY-REVISION` | No `revision` block on a published essay: a revision is prepared on a branch and folded by `essay:revision --publish` before it merges; malformed block fields are named (from Publish, every tier; spec 013) | ADR 0032 | always |
| `ESSAY-PUBLISH` | `release: released` and a valid EDTF `published_on` (from Publish) | 003 FR-012 | always |
| `ESSAY-BODY-PUBLIC` | every map, citation and evidence panel in the body is published and released (from Publish) | 003 FR-017 | always |
| `ESSAY-CROSSLINK` | when `legacy_url` is set, `redirect_switched` has `by` and a valid `on` (from Cross-link) | 003 FR-013 | always |
| `MAP-FIELD-STATUS` | each displayed field of a map has a value or a `field_status` entry; every status is one of the four; a `recorded` entry has a value; another status on a field with a value is a mismatch (warns from `ready_for_build`) | 004 FR-002 | `publishable` |
| `MAP-BASIS` | a held witness's `provenance` and `atlas_context` each carry `basis` observed or inferred when filled; an institutional witness has no `basis` (warns from `ready_for_build`) | 004 FR-002 | `publishable` |
| `MAP-VERIFICATION` | `verification` is one of three; `last_verified` is a real date unless `unverified`; `inspected` only on a held witness | 004 FR-015 | always |
| `MAP-IMAGE` | each image has a valid `type`, an `https` `url`, `attribution`, a `static_url` for `iiif` and `deepzoom`, and the record's `witness_kind`; `alt` present (the `alt` finding warns from `ready_for_build` and errors from `publishable`) | 004 FR-001, FR-004, FR-017 | always |
| `MAP-ATTRIBUTION` | `attribution` is `unresolved` if and only if some maker is a workshop | 004 FR-011 | `ready_for_build` |
| `MAP-DEALER-ONLY` | attribution evidence is not only dealer or auction material; a map at `publishable` has some (warns from `ready_for_build`) | 004 FR-016 | `publishable` |
| `MAP-MAKER-HELD` | every maker of a released map is published and released (warns from `ready_for_build`) | 004 FR-012 | `publishable` |
| `MAP-PRIVATE-FIELD` | no key at any depth, in any family, is an acquisition word (`price`, `paid`, `cost`, `negotiation`, `vendor`, `dealer_contact`, `invoice`, `receipt`); the value is never repeated | 004 FR-010 | always |
| `MAP-SCOPE` | `record_scope` is `object`, `work` or `concept`; an object has a valid `witness_kind`; a work or concept has no `witness_kind`, images, inspected verification or basis (warns from `ready_for_build`) | 004 FR-003 | `publishable` |
| `CART-KIND` | a cartographer's `kind` is `person` or `workshop`, `roles[]` are from the three, and a workshop has no `life_dates` | 004 FR-001, FR-011 | `ready_for_build` |
| `LAYER-THEME` | a layer's `theme` is one of the seven (warns from `ready_for_build`) | 005 FR-001 | `publishable` |
| `LAYER-TIME` | `envelope` is a valid EDTF interval whose earliest start is not after its latest end, and `time_mode` is `per_feature` or `envelope_only` (warns from `ready_for_build`) | 005 FR-001, FR-013 | `publishable` |
| `LAYER-FACET` | each facet has `property`, `label` and a `kind` of `category` or `range`; properties are unique; a per-feature layer does not use `valid_from` or `valid_to` | 005 FR-014 | always |
| `LAYER-GEOREF` | a `map-overlay` layer has a complete `georef` whose `map` is a map record, `residual_error_m` ≥ 0, `control_points` ≥ 3, `transformation` and `confidence` from their sets, and is not per-feature; any other role has none | 005 FR-019 | `ready_for_build` |
| `LAYER-ASSET-SIZE` | the source named by `asset` is within the host's per-file limit (25 MiB); judged only when the loader supplies sizes | 005 FR-006 | always |
| `PLACE-NAMES` | at least one name; each has a name, a BCP 47 `language`, a `kind` of `historic` or `modern`, valid EDTF `valid_from`/`valid_to` in order, and is not repeated (warns from `ready_for_build`) | 005 FR-009 | `publishable` |
| `PLACE-LOCATION` | `location` has numeric `lon` in -180 to 180 and `lat` in -90 to 90 (warns from `ready_for_build`) | 005 FR-009 | `publishable` |
| `SRC-ENTRY` | a source's `entry` is present and resolves to a bibliography entry, and a public source's entry is published and released (warns from `ready_for_build`) | 006 FR-006 | `publishable` |
| `BIB-EDITION` | `edition_of` and `translation_of` resolve to other bibliography entries and form no cycle through either field | 006 FR-010 | always |
| `BIB-CSL` | the file `csl` names exists, parses as exactly one CSL-JSON item with a `type`, a `title` and an `id` equal to the entry's stable ID; judged only when the loader supplies the files | 006 FR-014 | always |
| `BIB-LISTED-HELD` | a released essay, map, cartographer, dataset or layer lists only entries that are published and released in `bibliography[]` (warns from `ready_for_build`) | 006 FR-013 | `publishable` |
| `LIFE-AVAILABILITY` | `published` layer has a runnable asset | US5.5 | `published` |
| `LIFE-SUPERSEDED` | `superseded` has `superseded_by` resolving, or is withdrawn, not both; `withdrawn` only on a `superseded` record (T110) | FR-013 | always |
| `REL-VALUE` | release is `held` or `released` | FR-015 | always |
| `REF-UNKNOWN` | every declared reference resolves; names entity, field, missing ID | US3.1 | always |
| `REF-FAMILY` | a typed reference points at the right family: an essay's `maps[]` at maps, a successor of the same family; `relations[]` and an evidence target are untyped | FR-002, data-model.md "Reference fields" | always |
| `REF-FEATURE` | evidence `target.feature` exists in the geometry file; for the residence-intervals layer, it is an interval id in `data/layers/residence-intervals.yaml` (amended 2026-12-09, ADR 0029); for a mentions layer, it is a mention id in that layer's file, `data/layers/vlach-mentions.yaml` (amended 2026-12-14, ADR 0030); for the hydronym layer, it is a form or a derivation id in `data/layers/hydronym-forms.yaml` (amended 2026-12-14, ADR 0031) | FR-003 | always |
| `REF-COLLECTION-SUBSET` | `default_layers ⊆ members` | US3.2 | always |
| `REF-FINDING-AID` | no evidence or attestation cites a source that is a finding aid | ADR 0003 §5 | `ready_for_build` |
| `ENUM-INVALID` | any enumerated field holds a known value | FR-005 | always |
| `FAM-REQUIRED` | the fields a family needs are present (data-model.md "Family fields"; a collection's and a dataset's `question` since T124, 2026-12-01) | FR-003 | `ready_for_build` |
| `FAM-UNKNOWN` | no field outside the fields the family's schema defines; a misspelt field is otherwise dropped silently (T122) | FR-003 | always |
| `DATASET-PIN` | a dataset with an `upstream` names it by an `https` url and pins one release of it: `doi:10.…/…`, `tag:<release>` or `sha256:<64 hex>` (TCX-65) | FR-003 | `ready_for_build` |
| `VOCAB-UNKNOWN` | a record's `vocabulary` names a mapping file in `vocab-mappings/` (TC-D016, T118) | FR-011 | always |
| `VOCAB-TARGET` | every mapping lands on a term the shared vocabulary has | FR-011 | always |
| `VOCAB-SHADOW` | a specialist term that is also a shared term maps to itself | FR-011 | always |
| `DATE-INVALID` | `valid_from` and `valid_to` are EDTF level 0-1 with four-digit signed years (ADR 0007) | FR-003 | always |
| `DATE-ORDER` | the start is not definitely later than the end (earliest start vs latest end, so imprecise dates that may overlap pass) | FR-003 | always |
| `DATE-PRECISION-AUTHORED` | `date_precision` is derived from the date and never authored (ADR 0007) | FR-003 | always |
| `PROV-GEOMETRY` | geometry provenance present for feature targets, except a feature of a derived layer, whose geometry is its Place's (ADR 0029) | US2.1 | `ready_for_build` |
| `PROV-RECONSTRUCTION` | `scholarly_reconstruction` carries `reconstruction: true` | US2.1 | `ready_for_build` |
| `PROV-SOURCE` | evidence has a source and evidence type | FR-003 | `ready_for_build` |
| `DIM-MISSING` | evidence names one or more analytical dimensions (constitution XI, ADR 0020); an error only for a claim a `research_essay` cites or any essay lists in `key_claims`, otherwise a warning (ADR 0028 §5) | FR-003 | `ready_for_build` |
| `PROV-MODERN-AS-EVIDENCE` | no evidence record, and no layer with role `historical`, `evidence` or `map-overlay`, has geometry provenance `modern_reference` | Constitution III | always |
| `LOC-VERIFIED-FIELDS` | `verified` requires `verified_by`, `verified_on`, and `consulted_copy` as `{ edition, url \| shelfmark }`: a non-blank `edition`, at least one of `url` or `shelfmark`, and any `url` an `https` URL; free text fails (T109, 2026-12-01) | US2.2 | always |
| `LOC-SECURE-PENDING` | `secure` claim with a `pending` locator | US2.5 | always |
| `LOC-AI-VERIFIED` | AI-proposed locator cannot be `verified` without a person | FR-008 | always |
| `LOC-ARCHIVED` | a locator's `archived_copy` (an `https` snapshot URL) and `archived_on` (`YYYY-MM-DD`, not in the future) come together | spec 010 FR-018 | always |
| `PLACE-ROLE-PRODUCED` | an edition has at most one `produced_at` place role; a superseded place goes to `attribution_history` | spec 012 FR-001, ADR 0021 | always |
| `PLACE-ROLE-HOLDING` | a `held_at` place role names its `holder` and its `valid_from` (EDTF; an uncertain date is fine, a blank is not) | spec 012 FR-002, FR-003 | always |
| `PLACE-ROLE-LINK` | `place_roles` is a list of objects, each naming its `place`, `role`, `basis` and `confidence`, with EDTF dates in order | spec 012 FR-001, FR-002 | always |
| `PLACE-ROLE-FAMILY` | `place_roles` and `people` only on a bibliography entry; a map is refused until its own migration | spec 012 FR-002, ADR 0021 decision 6, ADR 0023 | always |
| `PLACE-ROLE-EVIDENCE` | every place role and person link cites one or more Evidence records | spec 012 FR-011, Principle VI | `ready_for_build` |
| `PLACE-ROLE-SECURE` | a place role or person link rated `secure` cites at least one Evidence record whose locator is `verified` | spec 012 FR-011, SC-005 | always |
| `EDITION-SURVIVAL` | an edition's `survival: none_known` has no copy held now (a `held_at` without `valid_to`); `surviving` with no `held_at` is a warning from `ready_for_build` that never becomes an error | spec 012 FR-010 | always |
| `PERSON-LINK` | `people` on an edition is a list of objects, each naming its `person`, a `role` from the person-role vocabulary, a `basis` and a `confidence` | spec 012 FR-009, ADR 0023 | always |
| `PERSON-NAMES` | a person record has one or more names, each with its name, language and kind | spec 012 FR-015, ADR 0023 | `ready_for_build` |
| `RESIDENCE-ROW` | each row of `data/layers/residence-intervals.yaml` is a mapping with a unique `ri-NNNN` id and its `place`, `prince`, `valid_from`, `valid_to` and `confidence` (amended 2026-12-09) | ADR 0029 | always |
| `RESIDENCE-PLACE` | an interval's `place` is a Place record with a location | ADR 0029 §8 | always |
| `RESIDENCE-PRINCE` | an interval's `prince` is a Person record | ADR 0029 §7 | always |
| `RESIDENCE-DATES` | an interval's `valid_from` and `valid_to` are EDTF, and it does not end before it begins | ADR 0029 §2 | always |
| `RESIDENCE-CHARTER` | at least one Evidence record with `evidence_type: archival` targets the interval | ADR 0029 §4 | always |
| `RESIDENCE-BOUNDS` | unless `reconstruction: true`, an interval's ends are the dates (`valid_from`) of its first and last archival Evidence, each of which carries one | ADR 0029 §3 | always |
| `RESIDENCE-CONFIDENCE` | an interval's `confidence` is a shared confidence value; `secure` needs non-archival Evidence and more than one day | ADR 0029 §5 | always |
| `MENTION-ROW` | each row of a mentions file (`data/layers/vlach-mentions.yaml`) is a mapping with a unique id of the layer's prefix (`vm-NNNN`) and its `kind`, `place`, `valid_from`, `valid_to` and `confidence`; `contested` and `reconstruction` are booleans, `derived_evidence` a list of ids, and `form`, when given, states its `text` and `language` (amended 2026-12-14) | ADR 0030 §2 | always |
| `MENTION-KIND` | a mention's `kind` is `ethnonym` or `speech` (`mention_kind`) | ADR 0030 §3 | always |
| `MENTION-PLACE` | a mention's `place` is a Place record, located or not | ADR 0030 §6 | always |
| `MENTION-DATES` | a mention's reported `valid_from` and `valid_to` are EDTF, and it does not end before it begins | ADR 0030 §4 | always |
| `MENTION-EVIDENCE` | at least one Evidence record with `evidence_type: textual` targets the mention; each carries its source's composition date in `valid_from`; `derived_evidence` names only those passages | ADR 0030 §4–5 | always |
| `MENTION-CONFIDENCE` | a mention's `confidence` is a shared confidence value; `contested: true`, or only sources composed more than a century after `valid_to`, allow at most `possible`; `secure` needs passages from two different Sources, not listed in `derived_evidence`, and a verified locator | ADR 0030 §5 | always |
| `HYDRONYM-ROW` | each row of `data/layers/hydronym-forms.yaml` is a mapping with a unique id of its kind's prefix: a form (`hf-NNNN`) states `river`, `source`, `locator`, `form` (`{ text, language }`), `valid_from`, `valid_to`, `confidence`, and `corpus: none` until it names its CND `attestation`, with `contested` a boolean; a derivation (`hd-NNNN`) states `river` and `path`; `note` is text (amended 2026-12-14) | ADR 0031 §4–5 | always |
| `HYDRONYM-PLACE` | a form's or a derivation's `river` is a Place with `place_type: river`, located or not | ADR 0031 §3 | always |
| `HYDRONYM-SOURCE` | a form's `source` is a Source record and its `locator` has a state, `pending` or `verified` | ADR 0031 §4 | always |
| `HYDRONYM-DATES` | a form's `valid_from` and `valid_to` (the dates of the document carrying it) are EDTF, and it does not end before it begins | ADR 0031 §4 | always |
| `HYDRONYM-PATH` | a derivation's `path` is a `transmission_path` value; `other` needs a `note` | ADR 0031 §5 | always |
| `HYDRONYM-EVIDENCE` | at least one Evidence record with `evidence_type: textual` targets each derivation, citing the scholar who gives it | ADR 0031 §5 | always |
| `HYDRONYM-CONFIDENCE` | a form's `confidence` is a shared confidence value; `contested: true` allows at most `possible`; `secure` needs a verified locator | ADR 0031 §6 | always |
| `RIGHTS-MISSING` | rights/licence present | US2.3 | `ready_for_build` |
| `RIGHTS-CLEARED` | reproduction rights cleared for images | ADR 0003 §5 | `publishable` |
| `SIL-STATE` | silence attestation has exactly one silence state | US2.4 | always |
| `SIL-MISPLACED` | silence state only on a silence attestation | FR-004 | always |
| `SIL-SECURE` | silence rated `secure` without verified source coverage | FR-004 | always |
| `AUTO-UNADJUDICATED` | publishable record with an unadjudicated automated step | FR-008 | `publishable` |
| `AUTO-LOG` | automated step has tool, version, input, date | FR-008 | `ready_for_build` |
| `AUTO-ARTEFACT-HASH` | large artefact reference carries a checksum | FR-008 | `ready_for_build` |
| `ROOM-SET` | exactly the seven fixed rooms exist (registry-level: runs only with `completeness`, which `check` turns on) | ADR 0003 §7 | always |
| `ROOM-PUBLIC` | every room is `published` and `released`, at every lifecycle | 007 FR-005 | always |
| `ROOM-COPY` | `order` is the room's place in the canonical seven; `copy_status` is `draft` or `final`; `short_description` and the body file `<id>.md` are present (warns from `ready_for_build`); a room marked `final` has both | 007 FR-004 | `publishable` |
| `MIG-SLUG` | a record with `origin: legacy` has its legacy local-id as its current slug or in its `slug_history` | 008 FR-001 | always |
| `MIG-LEGACY` | `legacy_record_scope`, `legacy_custody` and `legacy_publication_status` appear only on `origin: legacy` records, hold only the legacy value sets, and agree with `record_scope` and `witness_kind` | 008 FR-013 | always |
| `MIG-IMAGE-CLEARED` | an image of an `origin: legacy` map has `reproduction_cleared: true` only when the record is confirmed by a named person and date | 008 FR-015 | always |
| `SLUG-UNIQUE` | current slugs are unique per family, a superseded record's included (its redirect starts there) | FR-013 | always |
| `SLUG-HISTORY-COLLISION` | a former slug equals a live slug | FR-013 | always |
| `SAMEAS-SYNTAX` | `same_as` authority allowlisted and ID syntax valid | FR-003 | always |
| `PRIV-LEAK` | private value or held ID found in built output (scan) | FR-009 | n/a (scan) |
| `IMPORT-FAMILY` | `port` imports only as `place` with a port type | FR-014 | always |
| `IMPORT-CONFIDENCE` | imported claim is not auto-`secure`; `legacy_confidence` kept | FR-014 | always |
| `IMPORT-REVIEW` | imports start at `researching`; `legacy_review_state` kept | FR-014 | always |
| `IMPORT-LAYER-LIFECYCLE` | an imported layer's lifecycle matches the FR-011 mapping of `legacy_layer_status`; unknown legacy terms fail | FR-011 | always |
| `IMPORT-CONFIRMED` | a confirmed import names who confirmed it and when; an automated tool cannot confirm | FR-014 | always |
| `IMPORT-REVIEWER` | `verified_by`/`verified_on` from legacy only when `editor_confirmed` | FR-014 | always |

Adding a rule means adding its ID here, its test, and its mutation.

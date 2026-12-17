# GLOSSARY — Shared Domain Language

This glossary is maintained by `/grill-with-docs`. Specs, plans, code identifiers and Jira tickets use these terms exactly. If a term is wrong or missing, change it here first (with an ADR when the change is material) and then propagate.

## Publication

| Term | Meaning | Not to be confused with |
|---|---|---|
| **Essay** | A long-form visual argument answering one historical question, composed over shared evidence. Owns its narrative and local bibliography, never private data. | A blog post; a layer description |
| **Trench** | An essay inside a Corpus programme, each a separate "excavation" with its own lens. | A chapter |
| **Pit** | One of the four Sondaje test pits of Trench A, each with its own strata. | A trench |
| **Cell** | One name at one stratum of a pit in Trench A: pit, stratum, name, language, reading, note. Its `reading` is one of the Corpus's own attestation classes — `exact`, `variant`, `alternative`, `textual_only`, `reconstructed`, `extra_muros`, `source_silent`, `survival_unknown` — or `local` where the Corpus holds nothing for it (settled by the author, 18 November 2026), so a Cell and the Attestation that will back it line up without a translation step. Where the sheet does not cover the ground (`extra_muros`) or covers it and does not name the place (`source_silent`) the Cell has no name, and the reading is why. It is the essay's own local data (`corpus: none`) until a CND Attestation backs it; adding the Attestation ID is the only retrofit change. | A row, an Attestation |
| **Trench A** | The v1 anchor essay, *Terra Sigillata · Lapidarium Dacicum* (slug `dacia-lapidarium`): the whole essay, its Lapidarium and its trench section together. Its sections keep their own titles. | The section titled "the trench"; the Corpus Chartarum Daciae programme |
| **Lapidarium** | The first part of Trench A: an exhibition of Stones, each shown as a carved plate above the ground line. | The Archive room; the frozen archive |
| **Stone** | One exhibit of the Lapidarium, anchored to one Corpus source (the satellite is anchored to none). | A map; a source; a Pit |
| **Corpus (programme)** | A deep research programme (pattern: Corpus Chartarum) with several essays sharing one evidence corpus, GIS, object records and bibliography. | A collection of layers |
| **Room** | One of seven reader-facing conceptual paths: Earth, Map, City, Border, Road, Archive, Theatre. Membership is metadata, never a folder or a data taxonomy: an essay declares its rooms, and a map or layer is in a room only through the public essays that use it. All seven rooms are always public; each has its own page. | Theme, Collection |
| **Portal facet** | Optional additive essay tag: Measure, Witness, Use, Cosmos, Power, Silence. Never replaces an essay's native lenses. Formerly "portal dimension" (renamed by ADR 0020); the field keeps its old name, `portal_dimensions`, until it is migrated. | Theme; Analytical dimension |
| **Programme stage** | One of the project's large research divisions, each covering a territory: I Dacia, II Transylvania, III Wallachia and Moldavia. A stage runs in phases (Stage II: Phases 0–3). One analytical framework governs every stage (`FRAMEWORK.md`). | Editorial stage |
| **Editorial stage** | One of: Concept, Corpus, Research, Outline, Draft, Build, Design QA, Publish, Cross-link. Contributors see them grouped as Draft (Concept to Draft), Review (Build, Design QA) and Live (Publish, Cross-link) (ADR 0025). | Lifecycle state; Programme stage |
| **Editorial tier** | How much of the research apparatus an essay carries: `field_note`, `essay`, `research_essay` or `inherited` (field `tier`). The author proposes it; the editor confirms it, with a reason, on leaving Concept (ADR 0025). Tiers decide which claims enter the evidence register, never the rules applied to a claim once it is there. | Editorial stage; Programme stage |
| **Field note** | An essay of tier `field_note`: at most 2,500 words and 3 maps, shared components only, no key claims, and a page that shows citations without ratings (ADR 0025, ADR 0028). | A blog post; an essay at Draft |
| **Key claim** | A claim the essay's argument depends on: if it fell, the conclusion would change. An essay lists them in `key_claims[]`, Evidence IDs it also cites; the same claim can be key in one essay and background in another. In the `essay` tier only key claims must be rated and tagged, and a key claim rated `possible` or lower needs two competing hypotheses (ADR 0028). | Any sentence with a citation; an Evidence record |
| **Inherited essay** | A published first-edition essay brought into the successor as published, with tier `inherited`, a banner, its old address in `legacy_url`, its first-edition date in `first_published_on` and one `inheritance` sign-off for its eligibility screen (ADR 0026). Upgraded to another tier by passing that tier's checks. | A rebuilt essay; the frozen archive |
| **Always-blocking check** | One of the checks that fail the build whatever the tier: integrity gate, rights, a `secure` claim on a pending locator, modern geometry shown as historical, accessibility and performance, citations resolving, held-leak scan (ADR 0025 §3). Every other stage check is a warning for tiers that do not require it. | A warning |
| **Open items** | What an essay still owes, shown to readers in its status panel: pending locators, untagged claims, open questions, undeclared inherited interactions. | Open questions (research questions the essay logs) |
| **Cooling-off** | The wait between freezing a draft for review (`review_frozen_on`) and a solo author's self-review sign-offs: 2 days (field note), 7 (essay), 14 (research essay) (ADR 0025 §4, `ESSAY-COOLING-OFF`). Inherited essays have none. | Release embargo |
| **Status panel** | The reader's summary at the head of an essay page: tier, version and date, last reviewed, open items and version history, with an inherited essay's banner; never a claim's rating (ADR 0025 §5, TCX-104). | The essay's status (stage) |
| **Superseded version** | An earlier version of a published essay, kept at `/essays/<slug>/<version>/` and built from the commit its changelog entry records (ADR 0025 §5). | A draft; the frozen archive |
| **Revision** | The next version of a published essay while it is prepared: a branch on which the essay record carries a `revision` block (version, `minor` or `major`, base commit, change ledger, its own freeze date and sign-offs). It never reaches `main` unpublished: `ESSAY-REVISION` fails while the block is present, and `essay:revision --publish` folds it into the changelog (ADR 0032). | A Draft (the published version stays public); a Superseded version |
| **Change ledger** | The table of every paragraph a revision changes or removes, one file per version (`docs/review/<slug>-<version>-changes.md`): previous and proposed text, reason, register item, source, status and approval. A paragraph of the previous version missing from the new body with no row fails the revision-fidelity test (ADR 0032). | The spec 009 port ledger (`anchor-essay-changes.md`, frozen with v1); a changelog entry |
| **Pre-check** | `registry precheck <essay>`: rule-based suggestions (analytical dimensions, key-claim candidates, missing evidence tiers and bias audits, broken citations) written to `reports/precheck/<essay>.json`, each `pending` until a named person accepts it; one confirmation in five is re-checked at review (ADR 0025 §7, TCX-105). | The integrity gate; an AI review |
| **Stage history** | The recorded sequence of an essay's editorial stages, each with a date and the person who promoted it. It must be contiguous. | The version-control log; Lifecycle |
| **Sign-off** | A named person's confirmation, with a date, that a quality check (historical, cartographic or data QA, an inherited essay's eligibility screen, or a switched redirect) is done. A tool cannot sign. | A passing automated check |
| **Interaction declaration** | An essay's statement, before Build, of what a bespoke interaction asks, which evidence it rests on, and the interpretation it expects. | The interaction's code |
| **Claim citation** | A citation in an essay that points at an Evidence record, so the reader sees source, locator and verification state. | A bibliography entry (general reading) |
| **Held / released** | Release state of any entity, separate from lifecycle. Everything starts held; only a released entity at lifecycle `published` is public. Held metadata must never leak into public pages, payloads or URLs. | Draft; lifecycle `published` |

## Scholarly entities

| Term | Meaning |
|---|---|
| **Stable ID** | Immutable scholarly identifier, qualified at boundaries as `tc:{authority}:{family}:{local-id}`. Never a title or slug. |
| **Authority** | The namespace that issued an ID: `tc` for records this project mints (and for legacy IDs, kept verbatim), or a registered external code such as `pleiades`. |
| **Slug history** | The list of former public slugs of an entity; each keeps resolving to the entity's current page. |
| **Evidence record** | A first-class entity, with its own stable ID, stating that a source supports a claim about a target (an entity, or a feature of a layer). Essays and layers cite evidence records and never embed provenance. |
| **Tombstone** | The page a superseded entity keeps at its own address, linking to its live successor when there is one. A tombstone with no successor is a withdrawal: the old address shows a notice, never an error. |
| **Map object** | One witness of a map (edition/state-specific), held, institutional or unlocated, when its record scope is `object`; one canonical record per witness. A `work` or `concept` record is not a witness. |
| **Witness** | One concrete copy of a map that a record describes: **held** (an object this project owns) or **institutional** (an institution's copy, known through its scan). Each witness is its own Map object record. Not the edition, and not the abstract map. A record is a witness only when its scope is `object`; an **unlocated** witness is an object whose location is not known. |
| **Workshop** | A Cartographer record for a family or firm (for example "Visscher") whose individual maker is not established. A map attributed to one is marked unresolved. Not an individual Cartographer. |
| **Field status** | The explicit state of one displayed field of a record: recorded, not applicable, not yet verified or unknown. A blank is never presented as complete. Not Lifecycle, not Confidence. |
| **Verification** | How far a map record has been checked: unverified, checked online or inspected (held witnesses only), with the date last checked. Not Field status, not Confidence. |
| **Enrichment queue** | The editor-only ranked list of records that most need work (publication impact × scholarly risk × reuse value). Never published. Not a to-do list on the site. |
| **Record scope** | What a Map object record stands for: an `object` (a concrete witness), a `work` (an edition known from the literature) or a `concept` (an idea with no artefact). Not a lifecycle state. |
| **Cartographer** | A maker (cartographer, engraver, publisher) with a profile record. |
| **Person** | Someone who made, sponsored or handled the objects the project studies, such as a printer of books, or who acts in the evidence it studies, such as a prince who issued charters; with names and life dates. One person record, whatever the roles; a Cartographer profile describes a maker of maps and may point to the person. Added for the printing network (spec 012), 22 November 2026; widened to actors in the evidence in the TCX-85 grill, 9 December 2026. |
| **Place** | A historical place authority with alternate names and temporal validity. |
| **Source** | A primary or secondary work cited as evidence, pointing at one Bibliography entry. A finding aid (a work used only to find sources) is recorded as a Source flagged as a finding aid and is never cited as evidence. |
| **Attestation** | place × source × form: evidence that a source names or depicts a place. A source's silence about a place is also an Attestation (form `silence`) carrying one silence state. |
| **Locator** | Page / folio / plate / record reference inside a source. `verified` only if read by this project; otherwise `pending`. |
| **Bibliography entry** | The canonical citation record, whose CSL-JSON holds the citation fields. Essays, maps, cartographers, datasets and layers list entries by ID. |
| **Cited as evidence** | The route by which an entry is cited through a claim citation: essay → Evidence record → Source → entry, with the locator and its verification state. Not merely listed. |
| **Listed in bibliography** | The route by which a record names an entry in its `bibliography[]`, without a locator. Not a claim citation. |
| **Edition relation** | A link from one Bibliography entry to another that it is an edition of (`edition_of`) or a translation of (`translation_of`). Not a version of a record. |
| **Dependents** | Every record, held or public, that relies on a given record directly or through others: what a correction to it would touch. Not "Cited in" or "Used by", which list public, direct referrers only. |
| **Place role** | How a record is tied to a place: `produced_at` (where it was made) or `held_at` (where a copy is kept, over a dated interval; a closed interval reads as "formerly at"). Each link says whether the record itself states the place or scholarship attributes it, and carries its own confidence. A place shown for an object always says which role it shows. What a map or source shows of a place is not a place role: that is coverage or an Attestation with form `depiction`. Settled in the Stage III grill (TCX-80), 22 November 2026. |
| **Princely seat** | A place where a prince of Wallachia or Moldavia resided and held court, over dated residence intervals; a prince could have more than one. A place is a princely seat because it has a residence interval, never by a stored type. Not a capital: call a seat a capital (or "old capital") only when quoting a source that does. Settled in the TCX-84 grill, 5 December 2026; refined in the TCX-85 grill, 9 December 2026. |
| **Residence interval** | The span over which one prince is attested holding court at one seat: from the first to the last dated charter issued there, never stretched to the limits of the reign unless a source says so (and then marked as a reconstruction). One per prince per seat; a reign that used two seats has two, and they may overlap. Every interval rests on at least one charter dated at the place; a chronicle or foreign report can extend or support it but alone gives at most `possible`. An authored interpretation, not computed from charter dates, because a charter's place shows where the chancery was that day. Settled in the TCX-85 grill, 9 December 2026. | A reign; a `held_at` place role (a copy's custody) |
| **Ethnonym mention** | One passage of one source that places a people, or Romance speech, at a place and a reported time: kind `ethnonym` when the passage names the people (Βλάχοι, *Blachi*), kind `speech` when it records words of a Romance vernacular without necessarily naming anyone. An authored row of a mentions layer (`data/layers/vlach-mentions.yaml`), not a registry record; its date is the one the passage reports, and each Evidence for it carries its source's composition date, so the gap between them stays visible. A mention at a region or an unlocated place is listed, never pinned. The Romanian-emergence plan's "witness layer of Vlach attestations" is this layer. Settled in the TCX-112 grill, 14 December 2026 (ADR 0030). | An Attestation (a source naming a *place*; CND); a Witness (a copy of a map); a Residence interval |
| **Hydronym form** | One dated written form of a river's name in one source (*Marisia*, *Morisius*, Mureș), with its locator: Attestation-shaped (place × source × form) but an authored row of the hydronym-forms layer marked `corpus: none`, held outside CND until CND is accepted, when it gains the Attestation's id and CND becomes canonical. Only river names, for T-PN's transmission path; settlement names wait for CND. How the name reached Romanian (its **transmission path**: `direct`, `via_slavic`, `via_hungarian`, `other`) is never a field of the form: each derivation a scholar gives is a separate cited claim, and the project adopts none. Settled in the TCX-113 grill, 14 December 2026 (ADR 0031). | An Attestation (CND's record, which it will become); an Ethnonym mention (places a people, not a name) |
| **Term (record)** | A word or phrase whose history is itself studied, such as "Carpato-Danubiano-Pontic": its ancient witnesses, first documented use and later critiques are each evidence about it, and who coined it is a stated value that may be `unknown`. A modern analytical term is never presented as an ancient identity. Not a Glossary entry, which defines this project's own language. |
| **Research register** | A validated working table the author keeps beside the registry, such as the edition register, a bias-audit sheet or the substrate consensus register. It is not a registry record: nothing cites it until its contents are released as a Dataset record at a stated version. A result computed from it cites that Dataset at its version, not an Evidence record. Not a Dataset, which is registered and published. |
| **Bias-audit pointer** | An entry in a Source's `bias_audit[]`: the score sheet's path, the unit audited, and the person and day that scored it. The scores themselves live only on the sheet (ADR 0027). | The scores; a research register |
| **Evidence tier** | A Source's place in the evidence hierarchy, `A`–`G` (`FRAMEWORK.md`); tier `G`, modern scholarship, is what the bias audit calls a secondary source (ADR 0027). | Confidence; editorial tier |

## Evidence and uncertainty

| Term | Meaning |
|---|---|
| **Evidence type** | What kind of witness supports a claim (textual, cartographic, archaeological, archival, …). |
| **Geometry provenance** | `source_geometry`, `georeferenced_trace`, `scholarly_reconstruction`, `generalized_editorial`, `modern_reference`. |
| **Historical date** | A date written in EDTF levels 0-1 with four-digit signed years (`0106`, `-0106`, `159X`, `1595?`, `1595/1602`); uncertainty and approximation are part of the value (ADR 0007). |
| **Date precision** | Precision of a temporal claim (day, month, year, decade, century, range), derived from the date and never authored; independent of geometry precision. |
| **Reconstruction** | An editorial inference, always flagged as such and distinguished from documentary evidence. |
| **Silence state** | Typed historical absence: non-survival, non-survey, non-request, alternative naming, outside frame, source-not-applicable, meaningful silence. |
| **Continuity sense** | Which persistence a claim about "continuity" means, from `FRAMEWORK.md` rule 6: territorial, demographic, linguistic, toponymic, cartographic, political, legal, confessional or self-identified (ADR 0033): the `continuity_sense` vocabulary, recorded on Evidence in the optional field `continuity`. Evidence for one sense is never evidence for another without an independent link. |
| **Guiding question** | Terra Chartarum's declared question (`FRAMEWORK.md`, Values and position): when a territory survives but its political identity, the names given to it and to its people, its boundaries and its maps change, what is preserved? Optional for any essay; never replaces an essay's own question (ADR 0033). |
| **Confidence** | Ordinal, criteria in `FRAMEWORK.md`: `secure` (4: two independent tier A–C sources, no credible contrary evidence, verified locator) · `probable` (3: one strong source plus consistent indirect evidence) · `possible` (2: consistent but not directly supported, or contested) · `conjectural` (1: inference or late sources) · `unsupported` (0: contradicted or without basis, kept to show it refuted) · plus `unknown`, which is not a level. |
| **Analytical dimension** | One of the 13 lenses of the analytical framework (`FRAMEWORK.md`, constitution Principle XI), stored in a claim's `analytical_dimensions`: empirical `historical`, `geographical`, `social_demographic`, `anthropological_archaeological`, `linguistic`, `religious`, `economic`, `political`; interpretative `historiographical`, `sociological`, `mythological`, `philosophical`; validation `methodological`. Not a Portal facet. |
| **Lifecycle** | Shared state of any entity: proposed → researching → verified → ready_for_build → in_build → qa → publishable → published; superseded / blocked. For essays it is derived from the editorial stage. |
| **Availability** | Derived build-time fact that a layer's runnable asset exists. Never stored; never a lifecycle value. |
| **Pending locator** | A locator not yet read against `consulted_copy` by a person. Publishable, shown as pending; cannot support a `secure` claim. |
| **Archived copy** | A web-archive snapshot of the copy a verified locator was read against, recorded so that the reading stays checkable after the live scan moves or disappears. Not the frozen archive, and not the Archive room. |

## Atlas

| Term | Meaning |
|---|---|
| **Atlas** | The interactive historical-GIS workspace: a historical argument-building instrument, not a file manager. |
| **Layer (GeoLayer)** | One canonical registered dataset rendering; role is `context`, `historical`, `evidence` or `map-overlay`. |
| **Upstream pin** | The release of someone else's data a dataset was built from, as `upstream.pin` on the dataset: a DOI, a release tag or a sha256 checksum, never a moving name such as `latest`. Distinct from the dataset's `version`, which is this project's own label. |
| **Map Context** | Physical geography and modern reference layers. Never historical evidence. |
| **Theme** | One of seven canonical meaning-based families (Territories & Boundaries, Networks & Circulation, Places & Settlements, Names/Peoples/Attestations, Conflict/Campaigns/Frontiers, Cartographic Evidence, Historical Map Overlays). |
| **Collection** | A curated bundle of canonical layers that together answer a historical question. Owns defaults; never owns geometry. |
| **Active Layers** | The reader's current map composition, distinct from any discovery lens. |
| **Inspector** | The single panel exposing a layer's provenance, licence, documentation, essays and facets. |
| **Atlas Handbook** | The interpretive companion teaching readers how to *read* the Atlas. "Handbook", never "Help". |
| **Atlas view** | The complete state a reader can share: year, active layers, focused layer, lens, collection context and per-layer facets. It lives in the address and nowhere else. Not a saved map; not Active Layers (one part of it). |
| **Temporal envelope** | The span of years a layer as a whole covers. A layer with no per-feature dates shows while the year is inside it. Not a feature's own dates. |
| **Time mode** | Whether a layer's features carry their own dates (`per_feature`) or only the envelope applies (`envelope_only`). Not date precision. |
| **Facet** | A feature property a layer declares as filterable (a category or a range), applied and reset per layer. Not Theme; not lens. |
| **Out of range** | An active layer whose envelope does not include the chosen year. It stays active and is marked, never removed. Not inactive; not hidden. |
| **Present-day reference** | Modern geography shown as context, labelled as such and never styled as historical evidence. Not a historical layer. |

## Shell and design system

| Term | Meaning | Not to be confused with |
|---|---|---|
| **Shell** | The shared frame every page sits in: header, footer, breadcrumbs, skip link and the visual language. It owns no scholarly content. | A page template for one essay; the Atlas interface |
| **Lens** | One of the seven header destinations (Essays, Rooms, Atlas, Collection, Cartographers, Bibliography, About), each a way of entering the material. | Room (a curatorial path), Theme (a layer family) |
| **Design token** | A named visual value (colour, type, spacing, motion, radius) defined once, with a value for each colour scheme. Components use tokens and never raw values. | A theme; a CSS class |
| **Colour scheme** | The dark or light set of token values. Dark is the identity and the default; light is derived and served when the reader's system asks for it. | Theme (a family of layers, above); the spec's earlier "light and dark themes" |
| **Accent slot** | A named accent colour in the token set, with a passing contrast pair in each colour scheme. An essay picks one by name. | A free colour value |
| **Stub page** | A placeholder at a Lens or footer destination that a later spec owns, marked "in preparation" and replaced by its owner. None may remain at cutover. | A 404; a draft essay |
| **Draft copy** | Placeholder prose for the home, About or Colophon pages, the Handbook topics and the seven room introductions, marked `draft: true` (or `copy_status: draft` on a room) until the author writes the final text. None may remain at cutover. | A held record |

## Migration

| Term | Meaning | Not to be confused with |
|---|---|---|
| **Legacy site** | The live terra-chartarum.pages.dev site before cutover, whose repository is the source of the import. | The successor |
| **Frozen archive** | The legacy site after cutover: read-only, with an "archived edition" banner and `noindex`. Called the frozen archive to keep it apart from the Archive room. | The Archive room (one of the seven rooms) |
| **Import profile** | A named set of legacy registries the importer reads in one run (v1: the `atlas` authority and the Dacia anchor records); each profile arrives with the essays it serves, and everything it imports is held. | A migration of the whole legacy site |
| **Import snapshot** | The pinned checkout of the legacy repository, at a recorded commit, that the importer reads. | A backup |
| **Redirect inventory** | Every old URL with its one outcome: served in place by the frozen archive, or one redirect rule. | The redirect file (which is generated from it) |

## Vocabulary values

One table per shared vocabulary, one row per value. The editor schemas (spec 010 US3) show these definitions as hover text, and generation fails if a value of the vocabulary's constant in `src/registry/schemas/shared.ts` has no row here, or a row names a value the constant does not have. The analytical dimensions have no table here: their definitions live once, in `FRAMEWORK.md` (Principle XI).

### `lifecycle`

| value | definition |
|---|---|
| `proposed` | Recorded as a candidate; research has not started. An essay at Concept. |
| `researching` | Sources are being found and read. An essay at Corpus or Research. |
| `verified` | What the record states has been checked against its sources. An essay at Outline or Draft. |
| `ready_for_build` | Complete enough to build from; the gate's `ready_for_build` checks apply. |
| `in_build` | Being built into pages, layers or assets. |
| `qa` | Under quality assurance: accessibility, performance and the scholarly sign-offs. An essay at Design QA. |
| `publishable` | Every check passed; becomes public once released. |
| `published` | Live; public only when also released. An essay at Publish or Cross-link. |
| `superseded` | Replaced by its successor (`superseded_by`) or withdrawn; its address keeps a tombstone. Reachable from any state. |
| `blocked` | Stopped by a problem that must be solved before it can move on. Reachable from any state. |

### `release`

| value | definition |
|---|---|
| `held` | Not public. Every entity starts held, and held metadata never appears in public pages, payloads or URLs. |
| `released` | Released by the editor; public once its lifecycle is `published`. |

### `confidence`

| value | definition |
|---|---|
| `secure` | 4: two or more independent tier A–C sources agree, no credible contrary evidence, and a verified locator. |
| `probable` | 3: one strong source plus consistent indirect evidence. |
| `possible` | 2: consistent with the evidence but not directly supported, or contested. |
| `conjectural` | 1: resting on inference or late sources; editorial inference. |
| `unsupported` | 0: contradicted, or no evidential basis; recorded so it can be shown as refuted. |
| `unknown` | Not yet assessed. Not a level, and never treated as the lowest one. |

### `geometry_provenance`

| value | definition |
|---|---|
| `source_geometry` | Geometry taken directly from a source. Documentary. |
| `georeferenced_trace` | Traced from a georeferenced historical map. Documentary. |
| `scholarly_reconstruction` | Reconstructed by scholarly inference, not read off a source; the record also carries `reconstruction: true`. |
| `generalized_editorial` | Simplified or generalised by the editor for display; an editorial reading, not evidence. |
| `modern_reference` | Present-day geometry used for orientation. Never historical evidence, so only on context layers. |

### `silence_state`

| value | definition |
|---|---|
| `non_survival` | The source, or the part that would name the place, does not survive. |
| `non_survey` | The source's makers did not survey or visit the area. |
| `non_request` | The source records places, but its commission, questionnaire or brief did not ask for places of this kind (a military survey that omits monasteries, a tax census that omits deserted sites). |
| `alternative_naming` | The place may be in the source under another name that has not been matched. |
| `outside_frame` | The place lies outside the area or period the source covers. |
| `source_not_applicable` | The source records no places of any kind (a liturgical text, a grammar), so its silence says nothing about the place. |
| `meaningful_silence` | The source covers the place and would be expected to name it; the omission is itself evidence. |

### `continuity_sense`

The senses of "continuity" (`FRAMEWORK.md` rule 6, ADR 0033); Evidence field `continuity` (optional, a list). Evidence for one sense is never evidence for another without an independent link.

| value | definition |
|---|---|
| `territorial` | The persistence of the place: land, settlement, river, road. |
| `demographic` | The persistence of a population living there. |
| `linguistic` | The persistence of a speech community or language. |
| `toponymic` | The persistence or revival of a name for the place. |
| `cartographic` | The persistence of a representation: coordinates, outlines and conventions inherited from map to map. |
| `political` | The persistence of a sovereignty or administration over the place. |
| `legal` | The persistence of a legal status, estate or privilege. |
| `confessional` | The persistence of a church or confession. |
| `self_identified` | The persistence of a group's own name for itself and its claimed descent. |

### `locator.state`

| value | definition |
|---|---|
| `verified` | Read against `consulted_copy` by a person, who is named with the date (`verified_by`, `verified_on`). |
| `pending` | Not yet read against the page by a person, including every locator found or proposed by AI. Shown to readers as pending; cannot support a `secure` claim. |

### `evidence_type`

| value | definition |
|---|---|
| `textual` | A single written document or narrative: chronicle, charter, letter, itinerary, colophon, or an inscription read for its text. An inscription's object, setting and find spot are `archaeological`. |
| `cartographic` | A map, chart or plan. |
| `archaeological` | Material remains: excavated features, finds, survey data. |
| `archival` | A serial administrative record, kept in runs by an office: census, tax register, cadastre, court book. A single charter is `textual`, wherever it is kept. |
| `other` | A witness of a kind not listed; the record says what it is. |

### `place_role`

| value | definition |
|---|---|
| `produced_at` | Where the edition was made (printed). At most one per record (ADR 0021). |
| `held_at` | Where one copy is kept, by a named holder, for a dated interval. A closed interval reads "formerly kept here". Custody, never production. |

### `basis`

| value | definition |
|---|---|
| `stated` | The book or document itself says so: a colophon, an epilogue, an inscription. |
| `attributed` | Inferred by scholars from other evidence; the book itself does not say so. |

### `person_role`

| value | definition |
|---|---|
| `printer` | The person who printed the edition, named in it or attributed to it (ADR 0023). |

### `survival`

| value | definition |
|---|---|
| `surviving` | At least one copy is known to survive. |
| `none_known` | No copy is known to survive. Stated as a value, never read from an empty list of holdings. |
| `unknown` | Whether any copy survives has not been assessed. |

### `essay_tier`

| value | definition |
|---|---|
| `field_note` | A short piece on one map or one question: at most 2,500 words and 3 maps, shared components only. No evidence register; every claim is stored as `unknown` and shown as unrated (ADR 0025). |
| `essay` | The standard argued essay. Only its key claims enter the evidence register, rated and tagged with analytical dimensions (ADR 0025). |
| `research_essay` | A research-gated argument: every claim registered, rated and tagged, every secondary source bias-audited, competing hypotheses written. Mandatory for contested origin or continuity questions and for quantitative registers (ADR 0025). |
| `inherited` | A published first-edition essay brought across as published, under a banner saying it is not yet reviewed under the current standards; its claims are `unknown`, its interactions exempt from Principle IV until it is upgraded, and one `inheritance` sign-off replaces the three QA sign-offs (ADR 0026). |

### `evidence_tier`

| value | definition |
|---|---|
| `A` | Contemporary documents produced for practical purposes: charters, tax registers, inscriptions, censuses (`FRAMEWORK.md`, "Evidence hierarchy"). |
| `B` | Physical evidence in dated context: excavated settlements, coin finds, cemeteries. |
| `C` | Linguistic evidence: loanword layers, sound changes, place-name attestation dates. |
| `D` | Contemporary narrative sources. |
| `E` | Later narrative sources. |
| `F` | Maps and images. |
| `G` | Modern scholarship: context only, always traced back to tiers A–F. A tier-G source cited by a research essay needs a bias audit (ADR 0027). |

### `mention_kind`

| value | definition |
|---|---|
| `ethnonym` | The passage names the people (an ethnonym such as Βλάχοι or *Blachi*) and places them somewhere. |
| `speech` | The passage records words of a Romance vernacular, whether or not it names the people who spoke them. |

### `transmission_path`

How, by one scholar's derivation, a river's name reached Romanian (ADR 0031). The project records each path as a cited claim and adopts none.

| value | definition |
|---|---|
| `direct` | From the ancient (Latin, or pre-Latin through Latin) form straight into Romanian, by Romanian sound changes. |
| `via_slavic` | Through a Slavic intermediary. |
| `via_hungarian` | Through a Hungarian intermediary. |
| `other` | Any other path (for example German or Turkic); the derivation states it in a note. |

## Rule of thumb
*The essay interprets; the Atlas spatialises; the Handbook documents; the dataset substantiates.*

# ADR 0006 — Registry identity, record model and release state

**Status**: Accepted · **Date**: 2026-10-16 · **Jira**: TCX-2 · **Refines**: ADR 0003 · **Spec**: 001

## Decision
1. **IDs**: boundary form `tc:{authority}:{family}:{local-id}`. Authority is `tc` for everything this project mints, plus an allowlisted set of external codes. New `local-id`s are opaque, lowercase, family-prefixed counters (e.g. `place-000123`), minted by a registry command, never derived from titles and never hand-typed. Legacy IDs are kept verbatim as `local-id` under `tc` (see items 11–14). The mint command takes the highest number across the working tree and `main`; a cross-branch collision is caught by the duplicate-ID gate and the later branch re-mints. An ID is immutable only once merged to `main`.
2. **Storage**: one file per entity in an Astro content collection, validated by Zod. The filename is the `local-id`, so renames never move files. Bulk geometry stays in GeoJSON/FlatGeobuf files that records reference by path; no database, no monolithic CSV.
3. **Release state**: `held | released` is a flag separate from lifecycle, default `held`. Public output requires lifecycle `published` and `released`. Reverse relationships and held-leak scans filter on it.
4. **Evidence records** are first-class entities with their own IDs, pointing at a target and a source. Essays and layers cite them by ID and never embed provenance.
5. **URL stability**: each entity keeps a slug history. The build generates the `_redirects` rules and fails on collisions with current slugs. A superseded entity keeps its own address as a tombstone linking to its live successor (see the 2026-10-16 amendment: this replaced a redirect to the successor), and its former slugs redirect to the tombstone.
6. **Progressive strictness**: ID, family, lifecycle and reference resolution are errors at every lifecycle state. Provenance, rights and locator rules are errors from `ready_for_build` upward and warnings below it. `publishable` and `published` fail on the full rule set.
7. **Silence** is an Attestation with `form = silence` and exactly one typed silence state. It is source-bound and citable, and cannot be rated `secure` unless the source's coverage is verified. Silence states are invalid on anything that is not an Attestation.
8. **Automated extractions** keep small raw extractions and a transformation log (tool, version, input, date, parameters) under `provenance/` beside the evidence they feed. Large raw artefacts stay out of git, referenced by checksummed URL or shelfmark. A step stays `proposed` until a named person adjudicates it; the gate fails any publishable record whose chain contains an unadjudicated automated step.
9. **Integrity report**: versioned `integrity-report.json` plus rendered HTML, CI artefacts, not committed. Stable rule IDs (e.g. `ID-DUPLICATE`); tests assert on rule IDs, not message text. Non-zero exit on any error; warnings are counted, never failing.
10. **Families** are a closed enumeration owned by the registry: the 14 in FR-001 plus `evidence`. The seven rooms are fixed entities with permanent IDs. A new family needs a spec amendment.
11. **Imported `local-id` syntax** is the live site's pattern, preserved verbatim: authority `[a-z0-9][a-z0-9-]*`, family `[a-z][a-z0-9-]*`, local-id `[A-Za-z0-9][A-Za-z0-9._:-]*`. Newly minted IDs use the counter form. Every record carries `origin: legacy | minted`.
12. **Legacy families**: `port` is imported under family `place` with a port place type, the one recorded exception to "family never changes", logged in the ID map. `project` is a delivery concept and is not imported. Real record counts are audited before the import spec is written.
13. **Legacy confidence** maps `high → probable`, `medium → possible`, `low → conjectural`; never auto-`secure`. The original is kept as `legacy_confidence` and each imported claim is flagged for editor review.
14. **Legacy review state** is not lifecycle. Imports enter at `researching`; `llm_assisted` rows count as unadjudicated automated steps (item 8). The original is kept as `legacy_review_state`. Legacy reviewer and review date become `verified_by`/`verified_on` only after the editor confirms them in the import report.
15. **Private fields** (acquisition, price, etc.) live in a separate private block. Public output is projected from a per-family allowlist, so new fields are private by default. A post-build scan of `dist/` fails the build on any private value or held ID.
16. **Dates** — superseded by [ADR 0007](0007-historical-dates-use-edtf.md): `valid_from`/`valid_to` are EDTF level 0-1 strings, `date_precision` is derived and never authored, `date_label` stays optional free text. (Originally: signed integer years with an authored closed `date_precision`.)
17. **External authority links** are a `same_as[]` list of `{authority, id}` validated by syntax against the authority allowlist; the gate never touches the network.

## Alternatives considered
Title-derived or hand-typed IDs; a database or single CSV registry; provenance embedded in essays; folding held into lifecycle; strict validation at every state; a hosted redirect service.

## Consequences
- Spec 001 FR-002, FR-003, FR-005, FR-007 and US1/US4 are sharpened accordingly.
- The `registry mint` command and the ID allowlist become part of spec 001's scope.
- GLOSSARY.md gains Authority, Slug history, Evidence record, Withdrawn entity and a revised Held / released.

## Amendments

### 2026-12-01 — the question a collection or dataset answers (spec 001 T124, decided by the author)
- **A collection and a dataset state their historical question** in a `question` field (text). Constitution Principle I says every dataset MUST answer a stated historical question, and the GLOSSARY defines a Collection as layers that together answer one; neither schema had a place for it. `FAM-REQUIRED` asks for it like any family field: a warning before `ready_for_build`, an error from there on, so no collection or dataset is published without one. The description stays free prose; the question is the one line a reader and the gate can rely on.
- **The rest of T124 already had a home**, given by later specs: place `names` (spec 005), `bibliography[]` on map, cartographer, dataset, layer and person (specs 006 and 012), layer `theme` (spec 005), room `order` and `short_description` with the long description as the room's Markdown body (spec 007), and a layer's time as its `envelope` and per-feature dates rather than `valid_from` (spec 005). The branch fixtures' other shapes are not adopted.
- No real record carried a question when this was decided; the 7 collections and 30 datasets under `content/` are all `proposed` or `researching`, so each now carries one `FAM-REQUIRED` warning until its question is written.


### 2026-10-16 — dates
- **Item 16 is superseded by [ADR 0007](0007-historical-dates-use-edtf.md)** (EDTF). The decision was made first on the parallel branch `001-scholarly-registry`, whose own ADR 0006 (`0006-edtf-historical-dates`) is renumbered 0007 on `main`, so that two ADRs do not share a number.

### 2026-10-16 — tombstones
- **Item 5 (URL stability) now uses tombstones instead of redirecting a superseded record to its successor.** A superseded record keeps its own address as a tombstone that links to its live successor, or to nothing when there is none; its former slugs redirect to the tombstone, never past it. This follows spec 002 FR-011 and the decision recorded on the parallel branch (2026-10-15): an old citation must land on the record it cited. The GLOSSARY term "Withdrawn entity" became "Tombstone"; a tombstone with no successor is a withdrawal.

### 2026-10-16 — code review of the first implementation (PR #1)
- **Item 11 (ID syntax).** The family segment of the boundary form is `[a-z][a-z0-9_-]*`, not the legacy `[a-z][a-z0-9-]*`, so that `bibliography_entry` fits. It is a superset of the legacy pattern: every legacy ID still matches. Counter form is enforced for `origin: minted` whatever the authority; legacy IDs are never constrained beyond the pattern.
- **Items 13–14 (legacy import).** An import is *confirmed* only by `editor_confirmed: true` together with `confirmed_by` (a person) and `confirmed_on`; a bare flag confirms nothing (`IMPORT-CONFIRMED`). Until confirmed, every `origin: legacy` record (not only those with a legacy review state) is held at `researching`. A row normalised with `legacy_normalization_method: llm_assisted` needs `adjudicated_by` and `adjudicated_on` before `publishable`.
- **Lifecycle strictness (ADR 0003 §1 side states).** `superseded` ranks as `ready_for_build` for severity: provenance and rights still bind a retired record, publication-only checks do not.
- **Rights scope.** `RIGHTS-MISSING` covers evidence, layer, dataset, map, attestation and essay. A place is an authority record; its rights ride on its sources and evidence.
- **Item 5 (URL stability).** A superseded record's current slug stays claimed, so no live record can take the address its redirect starts from.
- **Item 15 (public output).** The leak scan also matches HTML-, JSON- and URL-escaped copies of a private value and the page address of a non-public entity. Titles are not scanned: they are free text and would flag ordinary prose. Private values under five characters are not searched for, for the same reason.
- **Essay record fields (spec 003 grill, 2026-10-16; closes T123 and the essay part of T124).** `rooms: {primary, secondary[]}` is an **essay-only** field, at most two secondary rooms; spec 007 decides whether other families get room membership. The essay schema also gains `question`, `thesis`, `layers`, `bibliography` (bibliography-entry IDs), `accent` (an accent-slot name, ADR 0008), `authors`, `published_on` (EDTF), `legacy_url`, `jira` (never on the public allowlist), `open_questions`, `interactions`, `signoffs`, `redirect_switched` and `stage_history` (ADR 0010). `FAM-UNKNOWN` keeps rejecting anything else.

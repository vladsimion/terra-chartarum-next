# Research: Revising a published essay — Trench A v2

Phase 0 of [plan.md](plan.md). No `NEEDS CLARIFICATION` remained in the Technical Context; these are the design decisions, checked against `main` at 44954a7.

## R1 — Where the revision path is recorded

- **Decision**: ADR 0032, "Revising a published essay", amending ADR 0025 §5 (versioned publication) and freezing spec 009's port check.
- **Rationale**: The constitution routes rule changes through ADRs; ADR 0025 §5 defines versions but not how a published essay is revised. Spec 009 is closed and must not be reopened.
- **Alternatives**: Amend ADR 0025 in place (rejected: accepted ADRs are not rewritten); document in the spec only (rejected: the rule outlives this spec, FR-013).

## R2 — Freezing the port check (Q1: A)

- **Decision**: `port-fidelity.test.ts` compares the legacy manifest with the **v1 body read from git at the commit recorded on Trench A's v1 changelog entry**, once the changelog has more than one entry; while v1 is current it reads the working body as today.
- **Rationale**: Keeps the guarantee "v1 holds the whole legacy text or a ledger row" permanently, with no new manifest. `src/essays/versions.ts` already reads superseded bodies from git; CI has full history.
- **Alternatives**: Copy the v1 body into the repo (rejected: duplicates text, Principle V spirit); delete the test (rejected by the clarification).

## R3 — Change ledger format

- **Decision**: One Markdown ledger per published version: `docs/review/<slug>-<version>-changes.md`, a table with ten columns — `id | line | previous | proposed | reason | item | source | status | approved_by | date`. `line` names lines of the **previous** version's body (same wording rules as spec 009: "130", "2093 to 2200", lists). `item` is a register id (e.g. A2) or `—`; `source` is an Evidence or bibliography ID or `—`. `ledger.ts` gains a `parseRevisionLedger` beside `parseLedger`; statuses and approval rules are reused.
- **Rationale**: Same author workflow and tooling as the port ledger; two extra columns satisfy FR-003 (register item, source).
- **Alternatives**: YAML records in the registry (rejected: they are editorial working files, not scholarly entities; ADR 0024 keeps such sheets outside the registry); widening the spec 009 ledger (rejected: it is frozen).

## R4 — How a revision is prepared while the published version stays public

- **Decision**: The revision is a branch and PR. While it is prepared the essay record carries a `revision` block (version, kind, base commit, ledger path, `review_frozen_on`, sign-offs). `main` only ever holds published states; a `revision` block on `main` fails the gate unless its review is complete and it is published in the same PR (`essay:revision --publish` folds it).
- **Rationale**: `main` builds the public site, so v1 stays public until the PR merges (US1 scenario 3) with no new publication state. Fresh sign-offs and cooling-off live in the block, leaving the published `signoffs` untouched until publish.
- **Alternatives**: Return the essay to Draft (rejected: unpublishes on `main`); a `draft_body` file beside the published one (rejected: two bodies to keep in step, and the public build would need to ignore one).

## R5 — Review rules for a revision

- **Decision**: The review conditions are checked by `revisionProblems` (in `essay:revision` and before the fold): `major` → `review_frozen_on` set, cooling-off by tier (ADR 0025 §4) before every sign-off, at least one `[argument]` row, no pending rows; `minor` → one editor sign-off, no pending rows, no cooling-off. The gate rule `ESSAY-REVISION` fails while any `revision` block is present (reporting what remains), and paragraph fidelity against git runs as a test, because the gate is pure and reads no git (checked 2026-12-16: git is read only by `src/integrations/registry.ts` via `prepareVersions`, and by tests).
- **Rationale**: Mirrors ADR 0025: a minor version is corrections and resolved locators; a major version an argument change. Trench A v2 is major (argument change in Aula II if Hereford falls; VACAT redefinition).
- **Alternatives**: Treat every revision as major (rejected: deters fixes such as v1.1).

## R6 — VACAT cause (FR-009, US4)

- **Decision**: An inline `SilenceCause` component, `<SilenceCause state="non_survey" />`, placed at the start of each VACAT verdict of 1 or more. It renders the GLOSSARY label for the `silence_state` value. A unit test parses every Six-Readings table in the body and fails if a VACAT row ≥ 1 lacks exactly one valid cause.
- **Mapping of the review's six causes to the ADR 0003 vocabulary** (no new values needed): outside coverage → `outside_frame`; unknown to the maker → `non_survey`; not needed for purpose → `non_request`; deliberate omission → `meaningful_silence`; lost from the copy → `non_survival`; censored or classified → **RASVRA**, not VACAT (by FR-009). `alternative_naming` and `source_not_applicable` remain available.
- **Second review (2026-12-17)**: its categories map onto the same vocabulary, so no new list: selection of subject or period → `outside_frame` or `non_request` (VACAT); suppression, censorship, classification and distortion → RASVRA. An antiquarian frame (Ortelius) is therefore VACAT `outside_frame`, not RASVRA (register B8).
- **Rationale**: Principle III and the shared vocabulary rule (unknown values fail); no fork of ADR 0003.
- **Alternatives**: A new `vacat_cause` enum (rejected: duplicates `silence_state`); prose only (rejected: Principle III).

## R7 — Scores display (FR-008, US5)

- **Decision**: `SectionRadar.astro` shows its value table on the 0–5 half-point scale (one decimal only for halves), removing the `percent()` helper; the radar geometry may keep internal normalisation. The two "Scale anchors" tables gain a `2.5` column with a definition for each Reading and Seal.
- **Rationale**: Removes the only place percentages appear; mid-point anchors make the scale arguable.
- **Alternatives**: Keep percentages with a note (rejected by FR-008).

## R8 — Previous-version commit for superseded pages

- **Decision**: At publish, `essay:revision --publish` writes the previous changelog entry's `commit` as the latest commit on `main` that touched the essay's MDX before the revision branch (`git log -1 origin/main -- content/essay/<id>.mdx`, checked to be an ancestor of HEAD and to hold the same body as `revision.base_commit`; if `main` changed the body after the base, the command refuses until the revision is rebased on it: analysis finding D1, 2026-12-16).
- **Rationale**: `ESSAY-VERSION` already requires `commit` on superseded entries, and `versions.ts` builds the page from it; Trench A's v1 entry has none yet.
- **Alternatives**: The original publication commit b8819d12 (rejected: later published edits, e.g. Cross-link, would be lost from the v1 page).

## R9 — Research sources for the register items (US3)

Leads only; each needs a person-verified locator before a claim is rated above `possible` (Principle VI).

| Item | Lead sources |
|---|---|
| A2 Hereford | Westrem, *The Hereford Map* (2001), inscription catalogue; Hereford Cathedral digital map; Nacu (*Revista Transilvania*) for the *Dacia hec et Rusia* reading |
| A3 Honterus | *History of Cartography* vol. 3, East-Central Europe chapter (219 German names; *Blechisdörfer*); Bartos-Elekes, cartometric study of Honterus and Lazarus |
| A4 Portolans | Dalorto/Dulcert 1325/30 and 1339; Pizigani 1367; Catalan Atlas 1375 (BnF); Nacu |
| A5 Cantemir | Starikova & Shlyakhov (2024) on the *Descriptio Moldaviae*; Alexandrescu (2011), RESEE XLIX; the Cantacuzino-lineage claim (dealer note) to confirm in the literature; the "Peter's school" claim to verify or drop |
| A6 Cantacuzino | Cruceru on authorship (Komnenos), functions and sources |
| A7 Charta | Bartos-Elekes et al. (Fligely survey, 112 + 3 sheets, 1855–1864) |
| A8 Secret century | Eastern Bloc map-distortion cartometric literature; one Romanian public vs classified comparison |
| A9 Decrees | Decree 799/1964 (count of localities); Decree 197/1972 (Drobeta) |
| A10 Present | ROMPOS (ETRS89, Stereo 70 transformations); ESA Sentinel-2 mission page (10/20/60 m) |

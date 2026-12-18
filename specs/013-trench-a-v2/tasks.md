---

description: "Tasks for spec 013 — revising a published essay (Trench A v2)"
---

# Tasks: Revising a published essay — Trench A v2

**Input**: Design documents from `/specs/013-trench-a-v2/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: Required. Constitution Principle X (non-negotiable): every acceptance scenario has a test written first and seen failing (`tdd` skill, red–green–refactor, one vertical slice at a time). The acceptance-to-test map is in [quickstart.md](quickstart.md).

**Organization**: By user story. US1 and US2 build the general revision path; v1.1 ships through it as its first live use; US3–US6 are Trench A v2's content; the final phase reviews and publishes v2.

**Marks**: **[P]** can run in parallel (different files, no dependency). **[author]** needs Vlad: reading a source and verifying a locator (Principle VI: never AI-verified), approving a ledger row, or signing off.

## Format: `[ID] [P?] [Story] Description`

---

## Phase 1: Setup

**Purpose**: Record the decisions and put the register under version control.

- [X] T001 Write `docs/adr/0032-revising-a-published-essay.md` from research R1–R8 (amends ADR 0025 §5; freezes spec 009's port check); add it to the ADR list in `GLOSSARY.md`/`README.md` where ADRs are indexed
- [X] T002 [P] Copy the Project register into `docs/review/anchor-essay-register.md` (fields per data-model.md "Register item"); from here on the repository copy is canonical, the Project doc points to it
- [X] T003 [P] Jira: epic "Spec 013 — revising a published essay / Trench A v2" in TCX, one story per user story (US1–US6) plus a "v2 review and publish" story; Spec Kit task IDs as checklists in the story descriptions (CLAUDE.md; not `/speckit-taskstoissues`)
- [X] T004 [P] GLOSSARY.md: add **Revision** (a published essay's next version in preparation; `revision` block) and **Change ledger** (per-version record of changed paragraphs), each with "not" columns (not a Draft stage; not the spec 009 port ledger)

---

## Phase 2: Foundational (blocks every story)

- [X] T005 Test first: `tests/essays/unit/ledger.test.ts` — `parseRevisionLedger` reads the ten-column table (`id | line | previous | proposed | reason | item | source | status | approved_by | date`), ignores other tables, and `ledgerProblems` applies to its rows unchanged (fixtures: valid, wrong column count, unknown status, approved without name/date)
- [X] T006 Implement `parseRevisionLedger` in `src/essays/ledger.ts` (R3); keep `parseLedger` untouched
- [X] T007 [P] Test first: `tests/registry/unit/essay-schema.test.ts` — an essay record with a `revision` block loads and is not dropped; a malformed block is reported by the rule, not by the loader
- [X] T008 [P] Add `revision: z.unknown().optional()` and `changes` on changelog entries (loose) to `src/registry/schemas/essay.ts`; regenerate editor schemas (`npm run schemas`)

**Checkpoint**: ledger and record shape exist; no behaviour yet.

---

## Phase 3: User Story 1 — Revise a published essay with an audit trail (P1) 🎯 MVP

**Goal**: A revision can be prepared on a branch, every change from the published body is recorded, and nothing unpublished can reach `main`.

**Independent Test**: quickstart scenarios 1–3 on a fixture essay.

### Tests (write first, see them fail)

- [X] T009 [P] [US1] `tests/essays/unit/revision.test.ts` — `unrecordedChanges(previous, current, rows)`: an unchanged body → none; a reworded paragraph with no row → its previous line span; with a row naming its lines → none; a removed paragraph → reported; markup-only changes → none (US1-1, US1-2)
- [X] T010 [P] [US1] same file — `revisionProblems`: minor needs one editor sign-off and no pending rows; major needs `review_frozen_on`, sign-offs on or after frozen + cooling-off by tier (2/7/14 days), at least one `[argument]` row, no pending rows; version must increase; kind must match the version jump
- [X] T011 [P] [US1] same file — `foldRevision`: changelog gains `{version, on, note, changes}`, previous entry gains `commit`, `version`/`signoffs`/`review_frozen_on` replaced, `revision` removed; refuses when `revisionProblems` is non-empty (US1-4)
- [X] T012 [P] [US1] `tests/registry/unit/essay-revision.test.ts` — `ESSAY-REVISION` fails for any record with a `revision` block, with a message listing what remains; reports malformed fields by name; passes for records without one (US1-3)
- [X] T013 [P] [US1] same file — `ESSAY-REVISION` is always-blocking for every tier (fixture per tier, inherited included: FR-013)
- [X] T014 [US1] `tests/essays/unit/revision.test.ts` (integration block) — for every essay in the registry with a `revision` block or more than one changelog entry, read the previous body from git (temporary fixture repo in the test) and assert `unrecordedChanges` is empty; a missing commit fails with the commit named. Only the latest pair is checked (`revisionUnderCheck`)

### Implementation

- [X] T015 [US1] Create `src/essays/revision.ts`: `unrecordedChanges` (reusing `legacyManifest`/`missingParagraphs` from `src/essays/port-fidelity.ts`), `revisionProblems`, `foldRevision`, `previousBody` (git reader injected, as in `src/essays/versions.ts`)
- [X] T016 [US1] Add rule `ESSAY-REVISION` to `src/registry/rules/essay.ts` and register it at Publish in `src/registry/stages.ts` `STAGE_CHECKS`; add its id to the rule registry, `specs/001-scholarly-registry/contracts/rule-ids.md` (enforced by `rule-coverage.test.ts`) and spec 003's `contracts/essay-rule-ids.md`; a named mutation in `tests/registry/support/mutations.ts`; `stages.test.ts` counts 24 rules; `npm run status -- --write`
- [X] T017 [US1] `scripts/essay-revision.ts` + `"essay:revision"` in `package.json`: report mode (exit 1 while anything blocks) and `--publish` (R8 commit via `git log -1 origin/main -- content/essay/<id>.mdx`, ancestor check, then `foldRevision`, then write YAML preserving comments/order). Also refuses when the R8 commit's body differs from `base_commit`'s (analysis D1); `--main <ref>` overrides `origin/main`; only changed fields are rewritten (`writeFold`)
- [X] T018 [US1] Freeze the port check (FR-002, R2): in `tests/essays/unit/port-fidelity.test.ts`, when Trench A's changelog has more than one entry, check the v1 body from `git show <changelog[0].commit>:content/essay/essay-000001.mdx`; add a fixture test for both branches of that condition. Also while a revision is prepared on v1 (its `base_commit`): without it the check failed on the revision branch (`firstVersionCommit`)
- [X] T019 [US1] `docs/essays/revising.md`: the author's procedure (branch, `revision` block, ledger, `essay:revision`, `--publish`), linked from ADR 0032

**Checkpoint**: on a fixture, quickstart 1–3 pass; on `main` nothing changed.

---

## Phase 4: User Story 2 — Keep v1 citable, via the v1.1 release (P1)

**Goal**: The first real revision (v1.1, minor) publishes through the path; v1 stays at its versioned URL.

**Independent Test**: after v1.1 merges, `/essays/dacia-lapidarium/v1/` shows the v1 body with a superseded notice and a link to v1.1 (quickstart 4–5).

### Tests (write first)

- [X] T020 [P] [US2] `tests/essays/e2e-anchor/superseded.spec.ts` — the v1 page renders, carries the superseded notice and links to the current version; JavaScript off (US2-1) Red on the branch until the fold, because the preview refuses an unpublished revision; green on a folded scratch copy.
- [X] T021 [P] [US2] `tests/essays/unit/versions.test.ts` — a changelog entry whose commit is absent from history fails `prepareVersions` with the commit named (US2-2; add only if not already covered) Already covered: `versions.test.ts` "fails, naming the version, when the history does not hold the commit". Added instead: `prepareVersions` reads history from the repository a preview copy came from (`REGISTRY_HISTORY`), which the fold on a scratch copy showed was missing.
- [X] T022 [P] [US5] `tests/essays/build/anchor-essay.test.ts` — no radar value table contains `%`; values appear as 0–5 with halves as `.5`; table caption says "scored 0–5" (US5-1) Also in `components-build.test.ts` (the fixture): caption "Each seal scored 0–5" and worked values (0.9 → 4.5).
- [X] T023 [P] [US2] `tests/essays/e2e-anchor/anchor-essay.spec.ts` — the Vesconte and Hereford strata headings render without stray list markers or `###` (register C7) In this build the defect was a paragraph inside each `<h3>`, not `###`; the test checks both.

### Implementation

- [X] T024 [US5] `src/essays/bespoke/SectionRadar.astro`: remove `percent()`, show 0–5 (R7); update `specs/009-anchor-essay/contracts/components.md` only by a forward note pointing to spec 013
- [X] T025 [US2] `content/essay/essay-000001.mdx`: put the Vesconte (lines ~1668–1670) and Hereford (~1685–1687) stratum `<h3>` on one line each, as the other strata
- [X] T026 [US2] Branch `essay/dacia-lapidarium-v1.1`: add `revision` (v1.1, minor, `base_commit`, `changes: docs/review/dacia-lapidarium-v1.1-changes.md`, note) and the ledger (probably empty: the heading fix keeps the same words, which is what the fidelity check compares, and the radar values are component output, not body text) — confirm with `npm run essay:revision -- dacia-lapidarium` Done on `claude/fervent-galileo-ebhw99` (the session's branch) rather than `essay/dacia-lapidarium-v1.1`. The report names no unrecorded change, so the ledger is empty; the only open item is the editor sign-off. Folding on a scratch copy also showed the status panel's "Version history" summary under 44px, now fixed in `EssayStatus.astro`.
- [X] T027 [author] [US2] Approve the v1.1 ledger rows and add the editor sign-off Signed 2026-12-17 (`signoffs.editor`, Vlad Simion); the ledger has no rows to approve.
- [X] T028 [US2] `npm run essay:revision -- dacia-lapidarium --publish`; gate, tests, build and e2e green; merge — v1.1 is live, v1 is superseded (quickstart 3–5) Folded on #316: v1 recorded at 079044f, `version: v1.1`; gate PASS (721 entities), 3,719 unit tests, 21 anchor e2e specs (the v1 page with scripts off, axe in both schemes). Live when #316 merges.

**Checkpoint**: the revision path has shipped once in production. Register B2 and C7 closed.

---

## Phase 5: User Story 3 — Corrected and sourced readings (P1)

**Goal**: Every register item A1–A10 is closed with a source and locator, or rejected with a reason.

**Independent Test**: the register test passes with no open Accept/Verify item in A; each revised claim is a key claim with confidence and locator.

### Tests (write first)

- [X] T029 [P] [US3] `tests/essays/unit/register.test.ts` — parses `docs/review/anchor-essay-register.md`; when a `revision` block for v2 exists, every item with verdict accept/verify/partial and release v2 is `changed` (names ledger rows that exist) or `rejected` (has a reason) before `--publish`; unknown ids or verdicts fail (US3-1) Done as `src/essays/register.ts` (`parseRegister`, `registerProblems`) read through an optional `revision.register` path by `revisionProblems`, so `essay:revision` and `--publish` refuse while an item is open; the test also holds the register to the rules for each version already published (v1.1). An A item changes only through a row with a source; B2/C7-style markup changes name no row.
- [ ] T030 [P] [US3] `tests/essays/build/anchor-essay.test.ts` — Drobeta-Turnu Severin is dated 1972 and Cluj-Napoca 1974 in the pit and the closing paragraph, each with a source line (US3-3); still 13 stones and 4 × 13 cells (US3-4). *Written on the v2 branch (#324), beside the text it checks (moved there from #321); left open until it is green (Principle X; T070 finding D1). Red for the reason intended: the Napoca pit gives 1974 with no note. It goes green with the decree notes (T047, from T038). The stone and cell counts are the file's existing tests.*

### Research and records (each item: read, verify locator, create records, close in the register)

- [ ] T031 [author] [US3] A2 Hereford: read Westrem (2001) inscription catalogue and the Cathedral's digital map for every DACIA label and its position; decide whether Aula II's Find stands; record the transcription(s) as an Evidence record with verified locator *Lead sheet: `docs/research/trench-a-v2/a2-hereford.md` (leads only; the reading and the decision are the author's).*
- [ ] T032 [author] [US3] A3 Honterus: *History of Cartography* vol. 3 (name count, language, *Blechisdörfer*), Bartos-Elekes (Lazarus geometry, settlement density); Evidence records *Lead sheet: `docs/research/trench-a-v2/a3-honterus.md` (leads only; the reading and the decision are the author's).*
- [ ] T033 [author] [P] [US3] A4 portolans: Dalorto/Dulcert 1325/30 and 1339, Pizigani 1367, Catalan Atlas 1375 — confirm the *Septem Castra* representations on the originals or facsimiles; Evidence records (no new strata, FR-007) *Lead sheet: `docs/research/trench-a-v2/a4-portolans.md` (leads only; the reading and the decision are the author's).*
- [ ] T034 [author] [P] [US3] A5 Cantemir: Starikova & Shlyakhov (2024), Alexandrescu (2011); confirm or drop the Cantacuzino lineage and the "Peter's school" claim *Lead sheet: `docs/research/trench-a-v2/a5-cantemir.md` (leads only; the reading and the decision are the author's).*
- [ ] T035 [author] [P] [US3] A6 Cantacuzino: Cruceru on Komnenos, functions, sources *Lead sheet: `docs/research/trench-a-v2/a6-cantacuzino.md` (leads only; the reading and the decision are the author's).*
- [ ] T036 [author] [P] [US3] A7 Charta: Bartos-Elekes et al. (Fligely, 1855–1864, 112 + 3 sheets) *Lead sheet: `docs/research/trench-a-v2/a7-charta.md` (leads only; the reading and the decision are the author's).*
- [ ] T037 [author] [P] [US3] A8 secret century: one Romanian public-vs-classified comparison from the cartometric literature *Lead sheet: `docs/research/trench-a-v2/a8-secret-century.md` (leads only; the reading and the decision are the author's).*
- [ ] T038 [author] [P] [US3] A9 decrees: Decree 197/1972 (Drobeta) and Decree 799/1964 (count of localities; keep or replace "hundreds") *Lead sheet: `docs/research/trench-a-v2/a9-decrees.md` (leads only; the reading and the decision are the author's).*
- [ ] T039 [author] [P] [US3] A10 present: ROMPOS (ETRS89, Stereo 70) and ESA Sentinel-2 (10/20/60 m, revisit vs cloud-free) *Lead sheet: `docs/research/trench-a-v2/a10-present.md` (leads only; the reading and the decision are the author's).*
- [ ] T040 [US3] For every new source from T031–T039: source and bibliography records (`registry new`), tier, bias-audit sheet (ADR 0027), `analytical_dimensions` on each Evidence (ADR 0020); add Evidence IDs to `key_claims[]` and `evidence[]` in `content/essay/essay-000001.yaml`; extend the release list (FR-010) *A7 and A10 scaffolded on #324 (17 Dec 2026), held and proposed: bibliography entries 000106 to 000108, sources 000052 to 000054, Evidence 000233 to 000235, each with locator `pending` and a note that the work was not read. None is cited in the body yet: the gate refuses a Cite of a held record, so the Cites go in when the author has read the source and published the record.*
- [ ] T041 [US3] Update `docs/review/anchor-essay-register.md`: each A item `changed` (rows, sources) or `rejected` (reason); A1 rejected with Decree 197/1972 as evidence

### Text (on branch `essay/dacia-lapidarium-v2`, `revision` v2 major)

- [X] T042 [US3] Open the v2 revision: `revision` block (v2, major, `base_commit` = v1.1), ledger `docs/review/dacia-lapidarium-v2-changes.md` Opened 2026-12-17 on `claude/tender-sagan-mx9adp` (draft PR): `base_commit` 6f275ae (the last commit on `main` touching the body, v1.1), `register: docs/review/anchor-essay-register.md` so `essay:revision` lists the open items (T029). The branch fails `ESSAY-REVISION` and the anchor-essay preview build until the fold, by design (ADR 0032 §2).
- [ ] T043 [US3] Rewrite Aula II / Hereford stela and the Hereford lens per T031 (`[argument]` row if the Find changes); thesis qualified ("most maps…") per B7 *Thesis drafted on #324 as ledger row C011, approved 17 Dec 2026, which closes register item B7; the Hereford rewrite waits on T031.*
- [ ] T044 [P] [US3] Rewrite the Honterus stela, stratum and Nota per T032 (hierarchy of visibility)
- [ ] T045 [P] [US3] Add the portolan witnesses as peripheral witnesses inside the Hereford and Vesconte lens text, and restate the trench hiatus as the absence of a surviving regional map tradition made inside the region, per T033 (register A4)
- [ ] T046 [P] [US3] Cantemir and Cantacuzino entries per T034–T035; Charta entry names Fligely and shows coverage next to "The country prints its own name" per T036 *Charta part drafted on #324 as ledger rows C005 and C006, approved by the author on 17 Dec 2026: Fligely named, 112 + 3 sheets, coverage after the Find; Fligely's years left out until read.*
- [ ] T047 [P] [US3] Secret century, decree locators and present-survey qualifications per T037–T039 *Present-survey part drafted on #324 as ledger rows C007 to C009, approved by the author on 17 Dec 2026; their Evidence (000233, 000234) is still unread, so A10 stays open until T039.*
- [ ] T048 [US3] Ledger rows for every changed paragraph (item + source columns filled); `npm run essay:revision -- dacia-lapidarium` shows no unrecorded change

**Checkpoint**: A items closed; the v2 branch is red only for pending rows and review.

---

## Phase 6: User Story 4 — Absence explained by its cause (P2)

**Goal**: VACAT means unrepresented space with a typed cause; RASVRA only for demonstrated erasure.

**Independent Test**: quickstart 6.

- [ ] T049 [P] [US4] Test first: `tests/essays/unit/silence-cause.test.ts` — every Six-Readings table row VACAT ≥ 1 starts with exactly one `<SilenceCause state="…"/>` whose state is in `SILENCE_STATE_VALUES`; no cause on other rows; every RASVRA row > 0 contains a `<Cite>` (US4-1, US4-2); Ortelius's antiquarian blank is VACAT `outside_frame`, not RASVRA (US4-3) *Written in `tests/essays/unit/silence-cause.test.ts` on #324, read from the body source. Red by design until T053 and T071, and left open until then (Principle X; T070 finding D1): 10 VACAT verdicts of 1 or more have no cause (Ortelius's has `outside_frame`), and none of the 13 RASVRA verdicts above 0 on the wall cites anything, so each needs a `<Cite />` or a lower score; seven of them, at 0.5 or 1, say there was no erasure ("nothing struck out", "nothing suppressed", "no erasure"). The Ortelius test (US4-3) fails on v1.1 and passes on v2.*
- [X] T050 [P] [US4] Test first: component test — `SilenceCause` renders the GLOSSARY label for each state and fails the build on an unknown state Done: `tests/essays/unit/silence-cause.test.ts` holds the labels to the GLOSSARY's **Silence state** line and refuses unknown values; `components-build.test.ts` renders it in the interactions fixture essay.
- [X] T051 [US4] Create `src/essays/components/SilenceCause.astro` (contracts/components.md); document it in `docs/essay-components.md` Done, with its labels in `src/essays/silence-cause.ts`; registered on the essay page and the superseded-version page.
- [X] T052 [US4] Redefine VACAT in the Six Readings table (line ~45) as unrepresented space, with the cause rule; RASVRA reserved for demonstrated erasure, censorship, classification (ledger rows) Drafted on #324 as ledger row C001, approved by the author on 17 Dec 2026, which closes register item B1, with a cause-rule paragraph after the table.
- [ ] T053 [author] [US4] Assign a cause to each VACAT verdict ≥ 1 (mapping in research R6) and review each RASVRA verdict > 0: cite or lower; re-score where the new definitions change a value (ledger rows, `[argument]` where a Collatio/Sectio verdict changes) *RASVRA part begun on #324: the seven verdicts that read no erasure (Ptolemy, Hereford, Vesconte, Honterus, Ortelius, Cantacuzino, Cantemir) lowered to 0 at the author's decision (17 Dec 2026), ledger rows C014 and C010 (re-opened), with the Collatio III/IV row and its prose as `[argument]` row C015; all three approved by the author on 17 Dec 2026. Still to do: cite or lower Peutinger 1, the Josephine survey 4.5, the Russian staff 4, the Charta 1, the secret century 5 and the present survey 2.5, and the ten VACAT causes.*
- [ ] T071 [author] [US4] Ortelius (register B8): move "the Ottoman present struck from the frame" from RASVRA to a VACAT verdict with cause `outside_frame`, re-score RASVRA, keep the interpretive point in the prose; record the re-check of every RASVRA verdict > 0 in the register (Josephine passes; the Charta's restriction documented or the score lowered) Ortelius drafted on #324 as ledger rows C010 (the stela) and C012 (the stratum note), approved 17 Dec 2026; the re-check of the others is still to do. Ortelius's RASVRA then lowered from 0.5 to 0 with the others that strike nothing (C010 re-opened and approved again, 17 Dec 2026).

---

## Phase 7: User Story 5 — Inspectable scores (P2)

**Goal**: one scale everywhere, with a defined middle. (0–5 display shipped in v1.1, T022–T024.)

- [X] T054 [P] [US5] Test first: build test — both "Scale anchors" tables have columns 0, 2.5 and 5, with a definition in every cell (US5-2) As `tests/essays/unit/scale-anchors.test.ts`, read from the body source: `essay:preview` does not build an unpublished revision.
- [X] T055 [author] [US5] Write the 2.5 anchor for each of the six Readings and five Seals in `content/essay/essay-000001.mdx` (ledger rows) Ledger rows C003 and C004, approved by the author on 17 Dec 2026 (#325). The VACAT anchor follows C001.
- [X] T056 [US5] Frame the Collatio and Sectio deltas as differences between interpretive readings (one sentence above each delta table; ledger rows) Drafted on #324: one sentence above the Collatio table and one after the Sectio introduction, both additions, so no row.

---

## Phase 8: User Story 6 — A clearer reading path (P3)

- [X] T057 [P] [US6] Test first: build test — an abstract of 100–150 words precedes the opening; each Latin term of the two instruments has an English gloss at first use; the core sample has a 1916–1989 band element spanning 11.0–3.7 cm with a text label; a synthesis precedes "Site notes" inside the final section; still six sections (US6-1–US6-4); the five continuities (place, people, name, map, authority) named in the opening and again in the synthesis (US6-5); the Collatio III/IV question asks about the same emptiness for different reasons (US6-6) *Written in `tests/essays/build/anchor-essay.test.ts` on #324: the band test first (red, then green once drawn); the abstract, glosses, six sections with the synthesis before the site notes, the five continuities, and the Collatio question afterwards, against text already drafted. Each of those fails against the v1.1 text (MDX and record at the base commit) and passes on v2.*
- [X] T058 [US6] Abstract, Dacia/Romania opening paragraph (C1), Leiden note (B5) and glosses (C2) in `content/essay/essay-000001.mdx` Drafted on #324: the abstract (139 words) and the C1 paragraph in the brief, the Leiden paragraph after the Six Readings table (all additions), and the glosses in both instrument tables (C001, C002, pending). Register C1 and C3 closed 17 Dec 2026 (C3 with T063 still to do).
- [X] T059 [US6] Time-scale explanation (wall: square root; trench: 1 mm per year, top down) and the 1916–1989 band in the core-sample SVG (C4) *Text drafted on #324 (both scales, and the band described). The band is drawn in the core-sample SVG (3.7 to 11.0 cm, labelled 1916–1989), its test written first under T057.* Register C4 closed 17 Dec 2026; the band's row is C013, approved.
- [X] T060 [US6] "Why these thirteen?" note (B6) and the worked example relating the two instruments (B4) Drafted on #324 as additions: the worked example reads the Josephine survey through both instruments; the exclusions' dates are the review's and need the author's check. Register B4 and B6 closed 17 Dec 2026 (B6 with the date check still to do); B5 likewise.
- [ ] T061 [author] [US6] Closing synthesis ("What remains when the map disappears?") inside the final section, before the site notes (C5) *Drafted on #324 for the author to rewrite: "What remains when the map disappears?" at the end of the test pits, by the five continuities.*
- [X] T072 [US6] Opening: name the five continuities (place, people, name, map, authority) beside the Dacia/Romania distinction (register C9, with T058); the synthesis (T061) answers the guiding question for Dacia (`FRAMEWORK.md`, ADR 0033) and keeps each sense apart (rule 6); tag the Evidence it relies on with `continuity` once TCX-125 has shipped the field The opening paragraph is drafted on #324; the synthesis is drafted (T061) and keeps the five apart; the `continuity` tags are still to do. The `continuity` tags are on all 14 of the essay's Evidence records, drafted from each claim's title and its use in the synthesis, and kept by the author on 17 Dec 2026: `cartographic` on every one, `toponymic` on 000001, 000002 and 000005, `territorial` on 000003 and 000004, `political` on 000002, 000006–000009, 000012 and 000014; `demographic` on none, since the synthesis leaves the people unjudged.
- [X] T073 [P] [US6] Rewrite the Collatio III/IV question (register C8): why do two maps made within a decade of each other leave the same territory empty for different reasons? (ledger row) Drafted on #324. The question is the `hereford-against-vesconte` interaction's, in the record, not the body, so it needs no ledger row. Register C8 closed 17 Dec 2026.
- [X] T062 [US6] Ledger rows for every changed v1.1 paragraph from T058–T061; additions that replace nothing need no row *Rows C001, C002 and C013 cover the changed v1.1 paragraphs and drawing; the abstract, C1, Leiden, scale and synthesis paragraphs are additions with no row. The revision-fidelity test finds no unrecorded change; it will hold any rewrite of the synthesis (T061) to a row too.*

---

## Phase 9: v2 review and publish

- [ ] T063 [author] Read SC-007: two readers state territory, period and central claim from the abstract alone; record in the register
- [ ] T064 [author] Set `revision.review_frozen_on`; wait the 14-day research-essay cooling-off (ADR 0025 §4); then approve every ledger row and add the tier's sign-offs dated on or after the end of the cooling-off
- [ ] T065 `npm run essay:revision -- dacia-lapidarium --publish`; `npm run gate`, `npm test`, build, `test:e2e:essays`, axe and Lighthouse (ADR 0004 budgets, accessibility 100) green (SC-008)
- [ ] T066 Merge; confirm `/essays/dacia-lapidarium/` shows v2, `/v1/` and `/v1.1/` show their texts with superseded notices; status panel lists v2 (SC-003)

---

## Phase 10: Polish and cross-cutting

- [ ] T067 [P] Workflow step 4: repository copies of the spec 013 dossier, Build Log section and Decision Log draft (ADR 0032) in `docs/confluence/`, then publish to Confluence after merge
- [ ] T068 [P] Update the Project docs: `claude/trench-a-revision-register.md` points to the repository register; `claude/spec-013-trench-a-v2-outline.md` marked superseded (done)
- [X] T069 [P] Follow-up spec stub for per-score records and inter-reader agreement across essays (Clarifications Q2) in GRILL-AGENDA.md *Added under "Still open" in `GRILL-AGENDA.md`, with the questions for its grill.*
- [X] T070 `/speckit-analyze` across specs 003, 009 and 013 (constitution workflow step 5) *Run 17 Dec 2026: one critical finding, D1 (T030 and T049 were checked while their tests are red, against Principle X; both reopened), two medium (I1: the Absence cause entity listed censorship as a VACAT cause, now the R6 silence states with censorship as RASVRA; I2: spec 009, ADR 0017 and ADR 0025 now point to ADR 0032 and the frozen port check) and stale counts (T049, T053, T071; the register ids in Key Entities), fixed. Open: whether T068's Project docs are both done. Every FR and SC has a task. Run again if the spec changes before Publish.*

---

## Dependencies & Execution Order

- **Phase 1 → Phase 2 → US1 (Phase 3) → US2/v1.1 (Phase 4)**: strict; v1.1 is the path's first live test.
- **US3 research (T031–T039)** can start at once, in parallel with Phases 1–4: it is reading, not code.
- **US3 text (T042–T048), US4, US5 (T054–T056), US6** start after v1.1 is published (v2's base) and run on the same v2 branch; US4–US6 are independent of each other.
- **Phase 9** after US3–US6; it includes a fixed 14-day wait.
- **Phase 10** T067 with each merge; T070 before Phase 9 publish.

### Parallel opportunities

- Phase 1: T002, T003, T004 together.
- US1 tests T009–T013 together (different files or independent blocks).
- US2/v1.1 tests T020–T023 together.
- US3 research T033–T039 together (T031–T032 first: they can change the argument).
- US3 text T044–T047 together after T043.
- US4 T049–T050; US5 T054; US6 T057 — all test-first tasks in parallel once the v2 branch exists.

## Implementation Strategy

1. **MVP** = Phases 1–4: the general revision path plus v1.1 in production (radar 0–5, headings fixed, v1 citable). Valuable alone; proves the mechanism.
2. **v2** = research first (it can overturn Aula II), then text, method and reading path on one branch, then the cooling-off and publish.
3. Stop and validate at each checkpoint; never mark a task done with a failing or skipped test (Principle X).

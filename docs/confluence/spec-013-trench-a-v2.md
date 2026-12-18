This is the programme dossier for spec 013. It follows the fourteen-point contract in [Programme Dossier Contract & Reconciliation Register](https://vladsimion.atlassian.net/wiki/spaces/~7012186ee7d7085f34fff9bc2bf8fbe8de309/pages/18481169), like the dossiers for specs 001 to 012. Published as a child of "Terra Chartarum Next — Spec Dossiers" (page 52723812) after its first story merged; the page and version are recorded in `README.md`.

## 1. Programme metadata

| | |
|---|---|
| Programme type | Editorial capability and research revision. It adds a general path for revising a published essay, then uses it for Trench A v1.1 and v2. |
| Status | **US1 merged (2026-12-16).** Specified, planned and tasked (#303, merged 2026-12-16). Phase 1 merged with #305 on 2026-12-16: ADR 0032, the review register and the glossary. Phases 2 and 3 (T005 to T019, the revision path) merged with #309 on 2026-12-16, with `gate` green. US2 (v1.1) merged with #316 on 2026-12-17 with `gate` green: v1.1 is live and v1 is at its own address. US3 started on 2026-12-17: the register check merged with #322 (T029); the Drobeta/Napoca build test is on the v2 branch (#324), and lead sheets for the research items (#321) wait for the author's reading; v2's text has not started. |
| Jira | **TCX-117** is the epic. **TCX-118** (US1, the revision path) is Done (2026-12-16, #309 merged). **TCX-119** (US2, v1.1) is Done (2026-12-17, #316 merged). **TCX-120** (US3, the research closure) is In Progress. |
| Canonical parent | [Terra Chartarum Next — Spec Dossiers](https://vladsimion.atlassian.net/wiki/spaces/~7012186ee7d7085f34fff9bc2bf8fbe8de309/pages/52723812) (page 52723812), with the other successor dossiers. |
| Repository | https://github.com/vladsimion/terra-chartarum-next (public). The spec is in `specs/013-trench-a-v2/`. The decision is `docs/adr/0032-revising-a-published-essay.md`; the register is `docs/review/anchor-essay-register.md`; the author's procedure is `docs/essays/revising.md`. |
| Last reconciliation | 2026-12-16, on `claude/fervent-galileo-ebhw99`. The counts this spec does not own are generated below. |

<!-- status:begin -->
- Registry rules: 134
- Named mutations: 174
- Entities: 735 (5 errors, 137 warnings)
<!-- status:end -->

## 2. Purpose / thesis

How can a published essay be corrected, with every change sourced and traceable, while the version readers have cited stays citable?

The falsifiable claim: an essay can move from v1 to v2 with no paragraph of v1 changed or removed unless a change-ledger row records it with its reason, register item and source. v1 stays public until v2 publishes, then keeps its own page. Trench A is the first use: an external review (December 2026) produced 27 register items.

## 3. Scope and non-goals

### In scope
- The revision path for any published essay of any tier, inherited essays included (US1, US2; FR-001 to FR-004, FR-013).
- Freezing spec 009's port check to Trench A's v1 (FR-002).
- Trench A v1.1 (section-comparison values on 0–5, two stratum headings), then v2: register items A1 to A10 closed with sources, VACAT by cause, mid-point anchors, and the reading path (US3 to US6).

### Non-goals
- Per-score records and inter-reader agreement for the Six Readings and Five Seals: a separate, cross-essay spec.
- The register's section D (Ottoman sources, the economics of map-making and the rest).
- CND attestations (ADR 0002).

## 4. Outputs / deliverables

- **US1 (TCX-118):** the `revision` block, the change ledger, revision fidelity against git, `ESSAY-REVISION`, `npm run essay:revision`, the port check frozen to v1.
- **US2:** v1.1 published through the path; v1's superseded page.
- **US3 to US6:** Trench A v2's content.
- **v2 review and publish**, after the 14-day cooling-off.

## 5. Research, sources and rights framework

The register lists the leads for each item (research R9). Each lead is verified by a person before use (Principle VI). A claim stays at `possible` or below until its locator is verified, and no revised key claim is `secure` without two independent A–C sources. Every source newly cited in v2 gets a bibliography entry, a tier and a bias-audit sheet (ADR 0027).

## 6. Evidence and data architecture

- **New fields on an essay record:** `revision` (version, kind, base commit, change ledger, note, freeze date, sign-offs), present only on a branch; `changes` on a changelog entry, naming its ledger.
- **New rule:** `ESSAY-REVISION`, at Publish and at every tier. It fails while a `revision` block is present and names any malformed field.
- **New files:** one change ledger per version, `docs/review/<slug>-<version>-changes.md`, ten columns. It is an editorial working file, outside the registry (ADR 0024's reasoning).
- **Read from git, never stored:** the previous published body (revision fidelity) and v1's body (the frozen port check).

## 7. Essay and editorial architecture

A minor version needs one editor sign-off. A major version needs a review freeze, the tier's sign-offs after its cooling-off, and at least one `[argument]` row (ADR 0025 §4–5). The nine stages are unchanged: a revised essay stays at its stage, and its next version lives in the block.

## 8. Interaction and technical implementation

Nothing a reader sees changes in US1. The gate stays pure: git is read only by the build (superseded pages) and by tests, so revision fidelity is a test, not a rule. `essay:revision --publish` writes only the fields that change into the record's YAML, keeping comments, quoting and line folding elsewhere.

## 9. Implementation phases and dependency model

Setup (ADR, register, Jira, glossary) → Foundational (ledger, schema) → US1 → US2 (v1.1) → US3 research, which can start at once → US3 text, US4, US5 and US6 on one v2 branch → v2 review and publish → Polish. The task list is `specs/013-trench-a-v2/tasks.md` (canonical, 70 tasks).

The test seams for US1 are those of `contracts/revision-tooling.md`:
1. `parseRevisionLedger` and `ledgerProblems`;
2. `src/essays/revision.ts` (`unrecordedChanges`, `revisionProblems`, `foldRevision`, `previousBody`, `firstVersionCommit`, `revisionReport`, `writeFold`);
3. `ESSAY-REVISION` through `validateRegistry`;
4. revision fidelity against git, over the real registry.

## 10. Jira hierarchy and reconciliation history

- 2026-12-16: specified and clarified. The port check is frozen, not retired; per-score records belong to a separate spec; the revision path is general. Planned and tasked (#303).
- 2026-12-16: Phase 1 merged (#305): ADR 0032, the register, the glossary terms.
- 2026-12-16: `/speckit-analyze` before Phases 2 and 3. One critical finding: the user stories did not name their audiences (constitution, Audience). Fixed on #309 together with the smaller findings: the report command exits 1 while rows are pending (quickstart 1 said 0), FR-005's "before Review" now reads "before the revision publishes", and the publish fold refuses when `main` changed the body after `base_commit`.
- 2026-12-16: Phases 2 and 3 built test-first on #309 and merged with `gate` green (unit, e2e and axe, Lighthouse); TCX-118 moved to Done.
- 2026-12-17: US2 opened on #316 (T020 to T026): scores 0–5 (B2), the lens headings (C7), and the v1.1 revision block with an empty ledger. Folding it on a scratch copy found two defects, both fixed there: the preview could not read v1 from git, and the version-history control was under 44px.
- 2026-12-17: the editor signed v1.1 off (T027) and `essay:revision --publish` folded it on #316 (T028), recording v1 at 079044f. Register B2 and C7 are `changed`.
- 2026-12-17: #316 merged with `gate` green, after two CI fixes on the branch (the e2e and Lighthouse checkouts fetch full history, and the git reader fetches a missing commit in a shallow clone); TCX-119 moved to Done.
- 2026-12-17: US3 started (TCX-120). T029 landed in #322 (built in parallel in another session; this branch's own version was dropped for it on merge). T030, the anchor build test asking for a source line on each renaming date (Drobeta-Turnu Severin 1972, Cluj-Napoca 1974), red until v2 adds the decree notes, written on #321 and moved to the v2 branch (#324) so that #321 can merge. On #321: T031 to T039, one lead sheet per research item in `docs/research/trench-a-v2/`, leads only. On the Hereford sheet: a public-domain photograph of the map shows two DACIA legends, *Dacia hec et rusia* by the Tisza and *dacia* in the north, to be read against Westrem (A2).

## 11. Programme acceptance criteria

As of 2026-12-17:

- **SC-001 (every Accept or Verify item closed before v2): not met.** A1 is rejected with its decree; the rest are open. Enforced from T029 (#322): once the v2 revision block names the register, `essay:revision` refuses to publish while any is open.
- **SC-002 (every changed v1 paragraph on an approved row): enforced.** The revision-fidelity test and `essay:revision` check it; v1.1 passed it with no changed paragraph (#316).
- **SC-003 (v1 reachable after v2): shown for v1.1.** `superseded.spec.ts` reaches `/essays/dacia-lapidarium/v1/` with scripts off, marked superseded and linked to v1.1 (#316); v2 repeats it.
- **SC-004 to SC-007: not started.**
- **SC-008 (accessibility and budgets): held.** US1 changed no page; on v1.1 axe is clean in both schemes and the version-history control is 44px tall.

## 12. Verification ledger

| Date | What | Result |
|---|---|---|
| 2026-12-16 | `ledger.test.ts` (T005) | the ten-column table is read, other tables and a spec 009 ledger ignored; `ledgerProblems` judges its rows unchanged |
| 2026-12-16 | `revision.test.ts` (T009 to T011, T014, T017, T018) | 38 tests: unrecorded changes by previous line span; the review rules by kind and tier (cooling-off 2/7/14 days, inherited); the fold; the git reader on a fixture repository, a missing commit named; fidelity over the registry; the report; the YAML write; v1's commit for the frozen port check |
| 2026-12-16 | `essay-revision.test.ts` (T012, T013) | `ESSAY-REVISION` fails a published essay with a block and names malformed fields, at every tier; a named mutation; 24 essay stage rules |
| 2026-12-16 | quickstart 1, 2, 3 and 8 on a scratch copy of Trench A | an unrecorded reworded paragraph named by its v1 lines; the gate red with `ESSAY-REVISION`; the frozen port check green on the revision branch; `--publish` folded v1.1 with v1 at 079044f and the gate green; a major revision signed on its freeze day refused |
| 2026-12-16 | `npm test`, typecheck, the gate, `status --check` | 3,718 passed (13 skipped), clean, PASS (0 errors), clean after `--write` |
| 2026-12-17 | US3: `anchor-essay.test.ts` (T030), now on the v2 branch (#324) | red as intended: the Napoca pit gives 1974 with no note; every other test passes |
| 2026-12-17 | US2 on #316: `components-build.test.ts`, `anchor-essay.test.ts`, `anchor-essay.spec.ts`, `superseded.spec.ts`, `versions.test.ts` | each red first; on the branch 3,708 pass and only the anchor preview build fails, refused by `ESSAY-REVISION` by design; on a scratch copy folded with a placeholder sign-off, the gate PASS, 21 anchor e2e specs (axe in both schemes, the v1 page with scripts off) and 11 build tests pass |

## 13. Canonical ownership and propagation

The repository is canonical (CLAUDE.md step 4). This dossier, the Build Log section (`build-log-spec-013.md`) and the Decision Log entry TC-D050 (`decision-log-tc-d050.md`) are published from their files after merge.

## 14. Current checkpoint and delivery authority

US1 (#309) and US2 (#316) are merged; TCX-118 and TCX-119 are Done, and v1.1 is live. US3 (TCX-120) is under way: #322 makes publishing wait on the review register (T029), and #321 added the lead sheets for T031 to T039 in `docs/research/trench-a-v2/`. The v2 revision branch is open (T042), as a draft PR (#324) that fails CI by design until v2 is published; it carries all of v2's text, with its ledger rows, and the renaming-date test (T030, red until v2's text). US4 (TCX-121) is under way: #323 adds the `SilenceCause` component (T050, T051); on the v2 branch, the new VACAT and RASVRA definitions (T052, ledger row C001) are approved and close register item B1; the test for the verdicts' causes and citations is written first (T049, red until T053); the seven RASVRA verdicts that read no erasure are lowered to 0, with the Collatio III/IV row and prose that follow (C014, C010 re-opened, C015 `[argument]`, approved 17 Dec 2026); the six remaining RASVRA citations and the VACAT causes (T053, T071) follow. The v2 drafts for register items B4, B5, B6, C1, C3 and C8 are closed as changed (17 Dec 2026); B6's exclusion dates and C3's two readers (T063) are still to check before publishing. Every B and C item is closed: the qualified thesis (B7, ledger row C011), Ortelius re-read as VACAT `outside_frame` (B8, C010 and C012; the re-check of the other RASVRA verdicts stays with T071), the five continuities (C9), the two time scales and the 1916–1989 band, drawn in the core sample (C4), the closing synthesis (C5) and the stratum-to-stela links (C6), the rows approved 17 Dec 2026. US6 (T057) is tested on the v2 branch, and the essay's 14 Evidence records carry `continuity` tags (ADR 0033), kept by the author on 17 Dec 2026 (T072). `/speckit-analyze` across specs 003, 009 and 013 ran on 17 Dec 2026 (T070): its critical finding, two tasks checked while their tests are red (T030, T049), is fixed by reopening them, and spec 009, ADR 0017 and ADR 0025 now point to ADR 0032. US5 (TCX-122) is drafted on the v2 branch (#325): a test that both scale-anchor tables define 0, 2.5 and 5, the 2.5 anchors (ledger rows C003 and C004, approved 17 Dec 2026, closing register item B3) and the delta framing. Next is the author's reading, Hereford (T031) and Honterus (T032) first. For A7 and A10, the two accepted items, the records (T040) are scaffolded on the v2 branch, held and unread, and the text is drafted as ledger rows C005 to C009, all approved 17 Dec 2026; both items stay open in the register until the author reads the sources (T036, T039) and closes them (T041). The other records, the register closings and the rest of v2's text (T042 to T048) follow from the reading.

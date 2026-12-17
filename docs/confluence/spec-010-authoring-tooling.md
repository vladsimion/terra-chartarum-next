Programme dossier for spec 010, written against the fourteen-point contract in [Programme Dossier Contract & Reconciliation Register](https://vladsimion.atlassian.net/wiki/spaces/~7012186ee7d7085f34fff9bc2bf8fbe8de309/pages/18481169), as the dossiers for specs 001 to 009 are.

## 1. Programme metadata

| | |
|---|---|
| Programme type | Tooling: four maintainer tools that remove authoring friction without weakening a validation rule; no automation writes a canonical record |
| Status | **Under way.** Grilled (#122, ADR 0018 and ADR 0019), specified (#125), planned and tasked (#126), analysed and amended (#127). **US1, `registry new <family>`, merged with #127 (21 November 2026; TCX-62 Done). US2, the dependents graph and `registry deps`, merged with #136 (22 November 2026). US3, editor schemas, built on #138 and carried to `main` by #140 (22 November 2026). US4, the link and manifest checker, merged with #141 (22 November 2026). Polish (T063 to T066) done by 4 December 2026.** Author tasks open (§14): T039, T061, T062. |
| Jira | **TCX-59** epic (In Progress); stories **TCX-62** (US1 scaffolding), **TCX-63** (US2 dependents), **TCX-61** (US3 editor schemas), **TCX-64** (US4 link and manifest checker); **TCX-65** (the grill's carried checks, Done, #125); TCX-60 (the grill, Done) |
| Canonical parent | [Terra Chartarum Next — Spec Dossiers](https://vladsimion.atlassian.net/wiki/spaces/~7012186ee7d7085f34fff9bc2bf8fbe8de309/pages/52723812) (page 52723812), with the other successor dossiers, since 2026-12-14 (documentation audit 2026-12-14, Q2). |
| Repository | https://github.com/vladsimion/terra-chartarum-next (public). Spec `specs/010-authoring-tooling/`; code so far `src/registry/{checklist,new-record,scaffold}.ts` and the `requires` declarations on the rules; decisions `docs/adr/0018`, `docs/adr/0019` |
| Last reconciliation | 2026-11-21, US1 on `claude/modest-noether-nlycur`. The counts this spec does not own are generated below. |

<!-- status:begin -->
- Registry rules: 134
- Named mutations: 174
- Entities: 722 (0 errors, 135 warnings)
<!-- status:end -->

## 2. Purpose / thesis

How can one maintainer keep every claim traceable to its evidence as the registry grows, without loosening the rules that make it traceable? The falsifiable claim: **no ID is typed by hand; the checklist a new record carries is exactly what the gate will ask of it; the editor sees what a correction touches before making it; typos are caught in the editor; a dead citation becomes a ticket within eight days; and the set of rules, with their thresholds, is the same at the end as at the start, apart from rules this spec adds.**

## 3. Scope and non-goals

### In scope
- `registry new <family> <title>` for every family but `room` and `essay`, with the provenance checklist read from the rules (US1).
- The dependents graph, held records included, as a CI artefact, and `registry deps <id>` (US2).
- Generated, uncommitted editor schemas with glossary definitions and ID suggestions (US3).
- A weekly link and IIIF manifest checker that opens Jira issues and one archived-copy pull request, and never writes a record (US4).

### Non-goals
- A rename codemod (IDs never change, slugs already redirect); extracting the engine as a package (after v1); a public dependents page; a reader-facing link status.
- Publication requirements for collection, route, event and period records (FR-019): an empty one passes at `publishable` today, and that gap belongs to the first spec that publishes such a record.
- The R minter helper, until the first R pipeline (research R5): this spec fixes the CLI contract R will call.

## 4. Outputs / deliverables

Four pull requests after the specification, one per story. US1: `registry new <family>`, the checklist, the shared rollback, the R calling contract.

## 5. Research, sources and rights framework

Not applicable: the tooling makes no scholarly claim. It must not weaken Principle VI: nothing is guessed at creation (every field a person supplies is a commented key), and a dead link never changes a locator's `verified` state.

## 6. Evidence and data architecture

- **`Rule.requires`** (US1): each rule declares the fields it reports missing on a bare record of each family; the checklist is read from these, and a test holds the declarations to what the rules actually report in every family (SC-002).
- **Locator `archived_copy` / `archived_on`** and the rule `LOC-ARCHIVED` (US4, merged with #141).
- Derived, never committed: the dependents graph, the editor schemas, the link checker's state in the workflow cache.

## 7. Essay and editorial architecture

`registry new essay` is unchanged (FR-006); it now shares the slug and rollback helpers with `registry new <family>`.

## 8. Interaction and technical implementation

No deployed interaction. The dependents viewer is a static editor artefact with no script.

## 9. Implementation phases and dependency model

Setup and the rule guard (SC-003) → US1 → US2 → US3 → US4 → polish. The stories are independent; US2 and US3 may swap. Task list: `specs/010-authoring-tooling/tasks.md` (canonical).

## 10. Jira hierarchy and reconciliation history

- 2026-11-18: grill done (TCX-60), ADR 0018 and ADR 0019 merged (#122).
- 2026-11-21: TCX-65 done (#125); spec 010 specified (#125), planned and tasked (#126); `/speckit-analyze` found one critical finding (no historical question named, Principle I) and four high ones, all fixed in the spec (#127); US1 built on #127.
- 2026-11-22: constitution 1.1.0 (ADR 0020, #133). `/speckit-analyze` re-run for TCX-70: one critical finding (the plan had no Principle XI line) and three high or medium ones on US3 (the analytical-dimension vocabulary, its definitions' home in `FRAMEWORK.md`, a mistyped value count), all fixed in the spec, plan, research, contract and tasks before US3 starts.
- 2026-11-30: polish (T063 to T065). The quickstart run and the code review against f0a9230 found four faults, fixed with a test first (the dry run's URL list, `deps` on a referenced id with no record, the unknown-family message, state lost when Jira or GitHub fails); three smaller findings are left to the author (§12).
- 2026-12-17: constitution 1.4.0 (ADR 0033, #314). `/speckit-analyze` across the open specs (010, 012, 013): no critical finding; for 010 a LOW one only (the plan's re-check line predates 1.4.0; nothing in the tooling conflicts). TCX-125: the editor schemas gain `continuity` on Evidence, an array of the `continuity_sense` vocabulary with its GLOSSARY.md definitions, as `analytical_dimensions` already is.

## 11. Programme acceptance criteria

SC-001 to SC-008 of the spec. Met so far: SC-002 (the checklist test, 12 families) and the guard for SC-003.

## 12. Verification ledger

| Date | What | Result |
|---|---|---|
| 2026-11-21 | `rules-not-weakened` (SC-003) | the 92 rules registered at f0a9230 with their thresholds, all still registered; seen failing with one threshold changed |
| 2026-11-21 | `checklist.test.ts` (SC-002, FR-019) | 32 tests: in each of 12 families an untouched stub fails on exactly its checklist at `ready_for_build` and at `publishable`; collection, route, event and period empty |
| 2026-11-21 | `new-record.test.ts` (US1 scenarios 1, 4, 5) | 20 tests: 13 families, the two headings, refusals, rollback on a real slug collision, a registry with an existing error |
| 2026-11-21 | `mint-contract.test.ts` (FR-007) | the real CLI as a child process: one line from `mint`, ID then path from `new`, failures non-zero with nothing on stdout |
| 2026-11-21 | quickstart US1 on a copy of the real registry | `new place "Apulum"` and `new evidence …` wrote valid stubs; gate PASS, 313 entities, 0 errors; `new room` exit 2 |
| 2026-11-22 | `dependents.test.ts`, `dependents-html.test.ts`, `deps-cli.test.ts` (US2 scenarios 1 to 6) | chain, held, cycle, unknown target, `same_as[]` and edges equal to `referenceFields` over 200 synthetic records; `deps` exit 1 on an unknown id; `check --out` writes both files, schema-valid, pass or fail |
| 2026-11-22 | SC-004 on the real registry (at 0ea65b2) | 311 nodes, 389 edges; `tc:tc:map:hereford` 10 direct, 15 indirect, 2 ms |
| 2026-11-22 | `npm run build`, then `registry scan dist` | PASS; no `dependents.*` in `dist/` |
| 2026-11-22 | `glossary.test.ts`, `editor-schema.test.ts` (US3 scenarios 1 to 5, SC-005) | every vocabulary value defined both ways; the real registry validates; ten seeded typos rejected by schema and gate; suggestions end in a plain string; VS Code mapping for all 15 families |
| 2026-11-22 | `locator-archived.test.ts` and `tests/linkcheck/*` (US4 scenarios 1 to 4, SC-006, SC-008) | `LOC-ARCHIVED` valid and invalid cases; probe outcomes, backoff and host spacing on a fake clock; manifest fingerprints for Presentation 2 and 3; Jira dedupe by label over two runs; unreachable reported on the third run; record files byte for byte unchanged; no import path from the gate or the build to `src/linkcheck/` |
| 2026-11-22 | `scripts/link-check.ts --dry-run` on the real registry | 28 URLs on 2 hosts, all map images; no request, no state written |
| 2026-11-22 | T038, one glossary row removed | `npm ci` exit 0 with the value named; `npm run build` exit 1 with the value named |
| 2026-11-30 | quickstart end to end (T063) | as written, bar the US4 dry run, which printed only totals; it now lists 32 URLs on 3 hosts, 2 IIIF manifests, each with its records and fields. US1 on a copy: one stub, one warning, no error; `new room` exit 2. Whole-spec line green: 3,466 tests, gate PASS (354 entities, 0 errors) |
| 2026-11-30 | `code-review` against f0a9230 (T064), two-dot over spec 010's paths | fixed: `deps` exited 0 for a referenced id with no record (FR-010); the unknown-family message named no families (cli.md); a failed Jira or GitHub step lost the run's state, so the unreachable streak could not advance (FR-016). Left for the author: `held` in the dependents graph means "not public", not the glossary's release state (renaming it changes the schema); a weekly run reopens an archived-copy pull request for locators still unmerged; the probe falls back to GET on 403 and 501 too; small duplication |
| 2026-11-30 | `rules-not-weakened` (T065) | 93 of 93; 111 rules registered, the 92 of f0a9230 unchanged; spec 010 added `LOC-ARCHIVED`, the other 18 came from spec 011, ADRs 0025 to 0028 and spec 012 |
| 2026-12-01 | T064's duplication finding | done: one calendar-day check and one https check (`values.ts`, 2 + 8 + 8 tests) in place of four copies; one locator shape and reader in place of three; one GitHub request path in `pull-request.ts`, its behaviour pinned first by 5 characterization tests. 3,499 tests, gate PASS (354 entities, 0 errors) |
| 2026-12-01 | T064's two findings the author decided | the dependents graph's flag is `public` (true when published and released), not `held`; `registry deps` and the viewer say "not public"; 9 tests changed first and seen red. A link-check run leaves out records an open archived-copy pull request already changes, before any Wayback request; 3 tests first. FR-010, US2 scenario 2, data-model.md, cli.md and link-check.md amended |

## 13. Canonical ownership and propagation

The repository is canonical (CLAUDE.md step 4). This dossier, Build Log section AD (`build-log-spec-010.md`) and the Decision Log entry (`decision-log-tc-d042.md`, TC-D042) are published from their files after merge.

## 14. Current checkpoint and delivery authority

All four stories are merged: US1 (#127, 21 November 2026), US2 (#136), US3 (editor schemas, TCX-61; #138, carried to `main` by #140) and US4 (link and manifest checker, TCX-64; #141), the last three on 22 November 2026. The author approved the Vocabulary values definitions on 4 December 2026 (T033), with three definitions sharpened (#227). Polish (T063 to T066) is done: T063 to T065 on 30 November 2026 (#215, with #219 and #221 after the code review), and T066 on 4 December 2026, when the TCX-59 description was brought up to date. T041 was recorded as done: TCX-61 moved to Done when #140 merged with `gate` green. Open in `tasks.md`, all the author's: the by-hand check in VS Code (T039), the Jira Actions secrets (T061) and two manual runs of the `link-check` workflow (T062). The epic TCX-59 stays In Progress until those three are recorded.

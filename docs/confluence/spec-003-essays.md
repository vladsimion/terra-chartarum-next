Programme dossier for spec 003, written against the fourteen-point contract in [Programme Dossier Contract & Reconciliation Register](https://vladsimion.atlassian.net/wiki/spaces/~7012186ee7d7085f34fff9bc2bf8fbe8de309/pages/18481169) §1. One of the successor dossiers under [Terra Chartarum Next — Spec Dossiers](https://vladsimion.atlassian.net/wiki/spaces/~7012186ee7d7085f34fff9bc2bf8fbe8de309/pages/52723812), with the [spec 002 dossier](https://vladsimion.atlassian.net/wiki/spaces/~7012186ee7d7085f34fff9bc2bf8fbe8de309/pages/37617686); its source is `docs/confluence/spec-003-essays.md` and the two are kept identical. Facts below were checked on **2026-10-18** against `main` (`cc97b75`), Jira and CI.

## 1. Programme metadata

| | |
|---|---|
| Programme type | Editorial framework: the essay record, the nine-stage pipeline, the essay page and its components |
| Status | **Implemented on `main`.** Foundation, User Stories 1 to 4 (with US3's site half) and Polish are merged (PRs #35 to #38); PR #40 settled the two decisions the code review left open (page paths and what `promote` checks). These Confluence records were published on 2026-10-18. T034 and T002 were closed on 2026-12-01 (#220): TCX-23 already carried its checklist, and the fixture tree T002 named was never needed. User Story 5 is out of v1. |
| Jira | **TCX-4** epic, Done (closed 16 November 2026); stories **TCX-23** (US1 read an essay), **TCX-24** (US2 nine stages), **TCX-25** (US3 hold an essay safely), **TCX-26** (US4 shared components), **TCX-27** (US5, out of v1). TCX-23 to TCX-26 are Done (16 November 2026); TCX-27 (US5, out of v1) was closed on 9 December 2026 as not built; a real case reopens it with its own grill. Related, not a child: **TCX-51** (Terra Sigillata rebuild). |
| Canonical parent | [Terra Chartarum Next — Spec Dossiers](https://vladsimion.atlassian.net/wiki/spaces/~7012186ee7d7085f34fff9bc2bf8fbe8de309/pages/52723812) (page 52723812), with the other successor dossiers, since 2026-12-14 (documentation audit 2026-12-14, Q2). |
| Repository | https://github.com/vladsimion/terra-chartarum-next (public). Spec `specs/003-essay-framework/`; code `src/registry/` (rules, stages, promote, new essay, body scanner), `src/essays/`, `src/pages/essays/`; decisions `docs/adr/0010`; components `docs/essay-components.md` |
| Last reconciliation | 2026-10-18 (1249 Vitest tests in 91 files, all passing, on `main` at `cc97b75`) |

## 2. Purpose / thesis

An essay is an argument over shared evidence, and the system will not publish one that has not earned it. The falsifiable claim: **an essay cannot reach Publish unless every stage's checks hold, and an essay that is not public leaves no trace in any built output.**

## 3. Scope and non-goals

### In scope
- The essay record (question, thesis, rooms, layers, bibliography, accent, authors, interactions, sign-offs, history) and an MDX body that takes only record ids.
- Nine stages (Concept, Corpus, Research, Outline, Draft, Build, Design QA, Publish, Cross-link), each adding checks; `registry promote` and `registry new essay`.
- The essay page at `/essays/<slug>/`: thesis first, figures from map records, numbered Chicago notes with source, locator and verification state (also without JavaScript), seven-section bibliography, rooms and related essays, BibTeX/RIS/CSL-JSON exports.
- The `Interaction` wrapper, the citation/export control and the evidence panel, each documented; held-essay leak guarantees.

### Non-goals
- US5 (research-gated, outcome-dependent paths), and the timeline, compare slider, scrollytelling and map-linked annotation components (built when an essay's Outline needs one).
- The Terra Sigillata essay itself (TCX-51).

## 4. Outputs / deliverables

`src/registry/rules/essay.ts` (fifteen `ESSAY-*` rules, one named mutation each), `routes.ts` (the one route table for page paths), `stages.ts`, `promote.ts`, `new-essay.ts`, `essay-body.ts`; `src/essays/` (citations, exports, bibliography, figure, related, page model, cells, components); `src/pages/essays/`; `docs/essay-components.md`; the fixture registry `tests/essays/fixtures/registry`; the Chicago notes-bibliography style, vendored unmodified.

## 5. Research, sources and rights framework

A claim citation points at an Evidence record, never at free text; finding aids cannot be cited. A locator is `verified` only if read by this project (who and when shown) and otherwise marked pending in words. Captions, credits and rights come from the map's record. The vendored Chicago style is CC BY-SA 3.0 and stays separate from the MIT code; its colophon credit is still open. At Publish, everything the body embeds or cites, down to the source and bibliography entry, must be published and released (FR-017).

## 6. Evidence and data architecture

The page reads the registry only through the public projection, so a held essay, map or source cannot reach a page. Interaction declarations live in the essay record and are referenced by id; the gate checks both directions. Trench A cells that CND will later own are the essay's local data marked `corpus: none`, and a retrofit adds only an `attestation` ID.

## 7. Essay and editorial architecture

Nine stages with a derived lifecycle (ADR 0003 section 2) and cumulative checks. `promote` moves one stage at a time, writes `stage` and `stage_history`, and refuses a skipped stage, a failing check or an unknown essay. Sign-offs (historical, cartographic, data) name a person and a date. Accessibility and performance are proved by CI on the pull request, not by `promote`, which prints the requirement (the essay page type in the CI template list, a green `gate`) rather than testing it (ADR 0010, amended 18 October 2026); Cross-link needs `redirect_switched` when a rebuilt essay supersedes a `legacy_url` (ADR 0010, spec 008).

## 8. Interaction and technical implementation

### 8.1 Seams (where tests live)
1. Pure modules: `stages`, `essay-body`, the `ESSAY-*` rules, `citations`, `exports`, `bibliography`, `figure`, `related`, `cells`, and `buildEssayPage`.
2. The registry commands, through `main()` in integration tests.
3. The built fixture site, through Playwright (chromium dark and light, no JavaScript) and axe.

### 8.2 Rules that tests enforce
- A body names only record ids; a title or caption typed into the body is a build error.
- A component has a documented question, keyboard model, reduced-motion behaviour and no-JavaScript fallback (`component-docs.test.ts`).
- A held essay has no page and none of its title, slug, id or anchors appears anywhere in the build.

### 8.3 CI and repository
The essay page type is in the CI template list (spec 002). Essay end-to-end specs run with `npm run test:e2e:essays`.

## 9. Implementation phases and dependency model

Foundation (T003 to T010), US2 (rules, promote, new essay), US3 registry half, US1 (pure modules, then the page), US4, US3 site half, Polish. Phases 1 to 4 run without Astro; the page needs spec 002's shell and the registry integration.

## 10. Jira hierarchy and reconciliation history

TCX-4 holds TCX-23 to TCX-27; each story's description carries its Spec Kit checklist. TCX-23 to TCX-26 were moved to Done, and the epic closed, on 16 November 2026; TCX-27 (US5, out of v1) stayed To Do until 9 December 2026, when it was closed as not built. The Source field `entry` was pulled forward from spec 006 (ADR 0014) without `SRC-ENTRY`.

## 11. Programme acceptance criteria

- Every acceptance scenario of US1 to US4 has a passing automated test.
- The integrity gate, accessibility and performance checks pass on the pull request (`gate`).
- No `[NEEDS CLARIFICATION]` remains in the spec.

## 12. Verification ledger

| Claim | Evidence |
|---|---|
| Fifteen essay rules, each stage-gated, each with a mutation | `tests/registry/unit/essay-*.test.ts`, `mutations.ts` |
| promote and new essay | `tests/registry/integration/{promote,new-essay}.test.ts` |
| Held essay leaves no trace | `tests/registry/integration/held-essay.test.ts`, `tests/essays/e2e/held-essay.spec.ts` |
| Citations, notes and exports | `tests/essays/unit/{citations,exports}.test.ts`, `e2e/citation.spec.ts` |
| Essay page and accessibility | `tests/essays/e2e/essay-page.spec.ts` (axe) |
| Components | `tests/essays/e2e/components.spec.ts`, `unit/component-docs.test.ts` |
| Trench A cells and CND retrofit (FR-016) | `tests/essays/unit/cells.test.ts` |
| Page paths, redirects and the leak scan read one route table | `tests/registry/unit/routes.test.ts` |
| Browsers and budgets | Firefox, WebKit, the 360 px phone and the Lighthouse budgets pass in the `gate` check on `cc97b75` (CI, not run locally) |
| Not test-first | `components.spec.ts` and `cells.ts` were written after, not before, their code |

## 13. Canonical ownership and propagation

Owned here: the essay record, the stage table and the body tags. Spec 001 owns the registry and its rule ID table (the `ESSAY-*` rows are there, but the `ESSAY-BODY-PUBLIC` row still describes the rule as it was before PR #38 and needs the source, bibliography-entry and interaction-evidence checks added); spec 002 owns the shell and the CI template list; specs 004 to 006 add their own rows to the route table (`src/registry/routes.ts`); spec 008 owns the redirect rules generated from `legacy_url`. The Build Log carries shipped work; no new Decision Log entry is needed (the decisions are in ADR 0010).

## 14. Current checkpoint and delivery authority

**Counts on `main`** (generated by `npm run status -- --write` from the repository; never edit by hand):

<!-- status:begin -->
- Registry rules: 134
- Named mutations: 173
- Entities: 721 (0 errors, 135 warnings)
<!-- status:end -->

Foundation, User Stories 1 to 4 and Polish are merged (PRs #35 to #38, with the plan in PR #17 and the grill in PR #16). PR #40 put page paths in one route table, so essays are at `/essays/<slug>/` for the pages, the redirects and the leak scan alike, and amended ADR 0010 to say `promote` prints the CI requirement. 1249 Vitest tests on `main`. Open: the colophon credit for the CC BY-SA style; the `ESSAY-BODY-PUBLIC` row in spec 001's rule table; small refactors the review left (duplicate string helpers, the length of `buildEssayPage`). `main` and the TCX board are the delivery authority; this page summarises them.

**Proportionate editorial tiers (epic TCX-98, 29 to 30 November 2026).** Stories TCX-99 to TCX-107 are merged (PRs #199 to #206, #208 and #209), with ADRs 0025 to 0028 and constitution 1.3.0. Every essay has a tier the editor confirms on leaving Concept (`field_note`, `essay`, `research_essay`, `inherited`), which decides which checks block, which warn and how long the cooling-off is. The essay tier rates and tags only its key claims. Research essays audit their tier-G sources from Draft. Published essays are versioned, with a status panel and stable pages for superseded versions. `registry precheck` suggests and a named person confirms. Spec 003 tasks T047 to T072 and spec 008 US5 (T047 to T049) track the work. The Build Log section is AF (`build-log-editorial-tiers.md`, reconciled against `ce5dbea`).

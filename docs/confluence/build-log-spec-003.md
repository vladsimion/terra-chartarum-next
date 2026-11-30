# Confluence entry: Build Log (page 2490370)

Published 2026-10-18 as section W (page version 127), directly after section V and before "2. In progress"; the header pointer "sections U and V" became "sections U, V and W". Updated in place in version 128 to add PR #40 and reconcile against `cc97b75`. The rest of the page was left unchanged (checked by reading the page back each time). The text below is what was published.

## W. The successor build: essay framework and editorial pipeline (spec 003)

Merged to `main` of [github.com/vladsimion/terra-chartarum-next](https://github.com/vladsimion/terra-chartarum-next), 16 to 18 October 2026. Jira epic TCX-4. Reconciled on 18 October 2026 against `main` at `cc97b75`. Working detail is in the [spec 003 programme dossier](https://vladsimion.atlassian.net/wiki/spaces/~7012186ee7d7085f34fff9bc2bf8fbe8de309/pages/37617734).

| PR | Scope | Jira |
|---|---|---|
| #16, #17 | Grill outcome (ADR 0010 and amendments to ADR 0006 and ADR 0002) and the Spec Kit artefacts | TCX-4 |
| #35 | Foundation: essay schema, stage table, body scanner, public allowlist (T003 to T010) | TCX-4 |
| #36 | US2: fifteen `ESSAY-*` rules with a named mutation each, `registry promote`, `registry new essay` (TCX-24); US3 registry half: the leak scan catches a held essay's title and plural page address (TCX-25); US1: essay pages, Chicago notes, bibliography, rooms, related essays, exports (TCX-23); the Source field `entry` pulled forward from spec 006 | TCX-23, TCX-24, TCX-25 |
| #37 | US4: the `Interaction` wrapper, component documentation with a test, an interaction in the fixture essay (TCX-26); US3 site half: a held essay in the fixtures leaves no page and no trace in the build (TCX-25) | TCX-25, TCX-26 |
| #38 | Polish (T040 to T045): the Trench A cell helper (a `corpus: none` cell reads "not yet corpus-backed"; a CND retrofit changes only its `attestation` ID); the editorial-pipeline README section; the spec 008 note that archive redirects come from `legacy_url`; the quickstart walked and corrected; the Terra Sigillata epic TCX-51, related to TCX-4. Code-review fixes: `ESSAY-BODY-PUBLIC` now follows a citation to its source and bibliography entry and checks interaction evidence; `ESSAY-RESEARCH` rejects an empty locator | TCX-4 |
| #40 | The two decisions the review left open: page paths come from one route table (`src/registry/routes.ts`), so the pages, redirects, tombstones and leak scan all put essays at `/essays/<slug>/`; ADR 0010 and the spec now say `promote` prints the CI requirement rather than testing the template list | TCX-4 |

State on `main`: 1249 Vitest tests in 91 files, all passing (run on `cc97b75`); the essay Playwright suites pass 58 runs (chromium dark and light, no JavaScript) as reported on PR #38. CI on `cc97b75` is green: the `gate` check passed, including the Firefox, WebKit and 360 px end-to-end specs and the Lighthouse budgets, and the Workers deploy succeeded. Stories TCX-23 to TCX-26 are In Review; the epic TCX-4 is In Progress.

### W.2 Proportionate editorial tiers: the pre-check (TCX-105, not yet published)

Draft for the Build Log. Not yet on the page. Open as a pull request, not merged.

| PR | Scope | Jira |
|---|---|---|
| (this PR) | `registry precheck <essay>` (ADR 0025 §7). It writes rule-based suggestions to `reports/precheck/<essay>.json`, which is committed, and changes no record. The suggestions are analytical dimensions from FRAMEWORK.md cues, key-claim candidates, missing evidence tiers, unaudited tier-G sources and broken citations. `--accept --by <person>` writes only dimensions and key claims, and stamps the confirmer. One confirmation in five is listed for re-check at review. Fix: `DIM-MISSING` now counts claims cited only in a research essay's body (spec 003 T069 to T072) | TCX-105 |

The earlier tickets of epic TCX-98 (TCX-100 to TCX-104, TCX-106, TCX-107; TCX-104 merged as PR #208 at `7a8d8e1`) have no Build Log section yet. That section should be written from `main` and reconciled against a SHA, not reconstructed here.

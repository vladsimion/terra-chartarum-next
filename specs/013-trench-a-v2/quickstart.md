# Quickstart: validating spec 013

## Prerequisites

Full git history (`git fetch --unshallow` locally if needed); `npm ci`.

## Scenarios

1. **Unrecorded change fails** — on a scratch branch add a `revision` block (v1.1, minor), reword one paragraph of Trench A, run `npm run essay:revision -- dacia-lapidarium`: exit 1, the previous line span is named. Add a ledger row for it: the change is no longer listed, but the command still exits 1 while the row is pending (the contract: exit 1 while anything blocks publishing).
2. **Unpublished revision cannot merge** — on that branch `npm run registry -- check --dir . --out reports` fails with `ESSAY-REVISION` and says what remains; `main`, which never holds a revision block, keeps building v1.
3. **Publish fold** — approve the row, add the editor sign-off, `npm run essay:revision -- dacia-lapidarium --publish`: YAML shows `version: v1.1`, a v1.1 changelog entry with `changes`, v1's `commit` set; `npm run gate` green.
4. **Superseded page** — `npm run build`: `/essays/dacia-lapidarium/v1/` renders the v1 body with the superseded notice and a link to the current version; deleting the commit from a fixture repo fails the build.
5. **Port check frozen** — with v1.1 published, `npx vitest run tests/essays/unit/port-fidelity.test.ts` passes against the v1 commit even though the working body changed.
6. **VACAT causes** — `npx vitest run tests/essays/unit/silence-cause.test.ts`: fails on a VACAT row ≥ 1 without a cause or with an unknown state.
7. **No percentages** — build test: no `%` inside any radar value table; anchors tables have three columns.
8. **Major review** — v2 `revision` with `review_frozen_on` today and sign-offs today: `--publish` refuses (14-day cooling-off, research essay).

## Acceptance-to-test map

| Scenario (spec) | Test |
|---|---|
| US1-1, US1-2 | `unit/revision.test.ts` (fixtures: recorded and unrecorded change) |
| US1-3 | `tests/registry/unit/essay-revision.test.ts` (any revision block fails the gate, so it cannot reach `main`) |
| US1-4 | `unit/revision.test.ts` (fold) + `e2e-anchor` status panel |
| US2-1 | `e2e-anchor/superseded.spec.ts` |
| US2-2 | `unit/versions.test.ts` (existing behaviour; add missing-commit fixture if absent) |
| US3-1 | `unit/register.test.ts`: no `open` item with verdict accept/verify at v2 publish |
| US3-2 | existing confidence rules (ADR 0020) on new Evidence |
| US3-3 | build test: Drobeta 1972 text present; decree source cited |
| US3-4 | build test: 13 stones, 4 × 13 cells unchanged |
| US4-1, US4-2, US4-3 | `unit/silence-cause.test.ts` (US4-3: no RASVRA verdict above 0 whose text names a subject or period choice without a citation; Ortelius fixture) |
| US5-1, US5-2 | build test (no `%`; anchors 0/2.5/5) |
| US6-1–US6-6 | build test (abstract word count 100–150 before the opening; glosses; band element; synthesis before site notes; the four continuities named in the opening and the synthesis; the Collatio III/IV question) |
| SC-008 | axe + Lighthouse CI |

# Implementation Plan: Revising a published essay — Trench A v2

**Branch**: `013-trench-a-v2` | **Date**: 2026-12-16 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/013-trench-a-v2/spec.md`

## Summary

Two things ship under this spec. **(A) A general revision path for published essays** (US1, US2; FR-001–FR-004, FR-013): a revision is prepared on a branch with a `revision` block on the essay record and a per-version change ledger; a revision-fidelity check compares the new body with the previous published body read from git and fails on any changed or removed paragraph without a ledger row; publishing folds the block into `changelog` and records the previous version's commit, so the existing superseded-version pages (TCX-104) keep it citable. The spec 009 port check is frozen to Trench A's v1 commit. **(B) Trench A v2 itself** (US3–US6): register items closed with sources and locators, VACAT redefined with a typed cause rendered by a small component and validated against the silence-state vocabulary, scores shown on 0–5 with mid-point anchors, and the reading-path additions. v1.1 (radar percentages, stray headings) goes first through the same path as a minor revision, which is its first live test. The revision path is recorded as **ADR 0032** (amends ADR 0025 §5; freezes spec 009's port check).

## Technical Context

**Language/Version**: TypeScript (strict), Node 24; Astro (ADR 0005). No R in this feature.

**Primary Dependencies**: Existing only — Astro content collections + Zod (registry), Vitest, Playwright, axe, Lighthouse CI; `git` at build and test time (already required by `src/essays/versions.ts`).

**Storage**: Files in the repository: essay YAML + MDX, `docs/review/<slug>-<version>-changes.md` (change ledgers), evidence/source/bibliography records, the Project register mirrored to `docs/review/anchor-essay-register.md`.

**Testing**: Vitest (unit: revision fidelity, ledger, rules; build: essay page), Playwright (superseded page, no-JS rendering), axe + Lighthouse (ADR 0004 budgets). CI already fetches full history (`fetch-depth: 0`, `registry.yml`).

**Target Platform**: Static site on Cloudflare Workers static assets (ADR 0012); no runtime.

**Project Type**: Static publication + registry CLI (single repository).

**Performance Goals**: Essay page within ADR 0004 budgets; zero JavaScript shipped (spec 009 FR-005 carried over). Superseded page built at build time.

**Constraints**: No new dependency; no change to the stage machine's nine stages; essay keeps 13 stones, 4 × 13 pit cells, six sections, five interactions (FR-007); research-essay tier rules (ADR 0025, 0027, 0028, ADR 0020 confidence).

**Scale/Scope**: One essay (~13,400 words, ~2,000 MDX lines); register of 27 items; revision path usable by every published essay (currently Trench A; the inherited essays when they arrive).

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Gate | Status | Note |
|---|---|---|
| Names the historical question(s) served (I) | **Pass** | Trench A's recorded `question`/`thesis` are unchanged in kind; the thesis is qualified, not replaced (spec Assumptions). The revision path serves Principle VI (corrections are traceable). |
| No duplicated canonical records or private geometry (II, V) | **Pass** | New claims enter as Evidence records referenced by ID; the change ledger holds text, not records; no geometry. |
| Uncertainty and provenance modelled as fields (III, VI) | **Pass with note** | Revised claims are key claims with confidence and locators (fields). VACAT causes use the ADR 0003 `silence_state` enum, written through a component and validated by a test; they become a record field when the scores spec lands (Complexity Tracking). |
| Each bespoke interaction states question / evidence / interpretation (IV) | **Pass** | No new interaction; the five declared ones keep their declarations. `SilenceCause` is a text label, not an interaction. |
| No dynamic infrastructure without an ADR (VII) | **Pass** | Static; versions built from git at build time, as today. |
| Accessibility and performance-budget impact stated (IX) | **Pass** | Added text and one inline label component; no script; the 1916–1989 band is static SVG. Axe 100 and budgets re-run (SC-008). |
| Test strategy maps every acceptance scenario to a test (X) | **Pass** | See the test map in [quickstart.md](quickstart.md); tests first, per slice. |
| Analytical dimensions per story; framework unchanged (XI) | **Pass** | US1/US2: `methodological`. US3: `historical`, `geographical`, `linguistic`, `political`, `historiographical`, `methodological`. US4: `methodological`, `historiographical`, `sociological`. US5: `methodological`. US6: `historical`, `geographical`, `linguistic`, `political` (the five continuities draw on the toponymic and political senses). `FRAMEWORK.md` applies as amended by ADR 0033 (rule 6). |
| Workflow step 1 (grill → ADR) | **Pass with note** | Decisions were settled in the spec's Clarifications (2026-12-16) rather than a grill; ADR 0032 records them as the first task. |

**Re-check under constitution 1.4.0 (2026-12-17, ADR 0033; `/speckit-analyze` finding D1):** PASS. Rule 6's senses of continuity apply to US6 and T072: the synthesis names which senses its evidence bears on, and evidence for one sense is never offered for another; claims it relies on carry the Evidence field `continuity` (TCX-125). No other row changes.

## Project Structure

### Documentation (this feature)

```text
specs/013-trench-a-v2/
├── plan.md              # This file
├── research.md          # Phase 0: decisions R1–R9
├── data-model.md        # Phase 1: revision block, changelog entry, change ledger, register item, VACAT cause
├── quickstart.md        # Phase 1: validation scenarios and the acceptance-to-test map
├── contracts/
│   ├── revision-tooling.md   # revision fidelity, ledger, commands, rules
│   └── components.md         # SilenceCause; SectionRadar change; scale anchors
├── checklists/requirements.md
└── tasks.md             # Phase 2 (/speckit-tasks)
```

### Source Code (repository root)

```text
docs/adr/0032-revising-a-published-essay.md       # new (R1)
docs/review/
├── anchor-essay-changes.md                        # spec 009 port ledger, frozen
├── anchor-essay-legacy-paragraphs.json            # frozen
├── anchor-essay-register.md                       # new: repo copy of the review register
├── dacia-lapidarium-v1.1-changes.md               # new: minor revision ledger
└── dacia-lapidarium-v2-changes.md                 # new: major revision ledger
src/essays/
├── port-fidelity.ts          # reused unchanged (paragraph manifest + missingParagraphs)
├── ledger.ts                 # extended: revision ledger columns (item, source) — R3
├── revision.ts               # new: previous body from git, revision fidelity, publish fold
├── versions.ts               # unchanged (superseded pages)
├── components/SilenceCause.astro   # new (R6)
└── bespoke/SectionRadar.astro      # 0–5 display (R7)
src/registry/
├── schemas/essay.ts          # + `revision` (loose; checked by rules)
├── rules/essay.ts            # + ESSAY-REVISION (fails while a revision block is present)
└── stages.ts                 # register ESSAY-REVISION at Publish
scripts/
├── essay-revision.ts         # new: `npm run essay:revision -- <slug> [--publish]`
content/essay/essay-000001.{yaml,mdx}
content/evidence|source|bibliography_entry/…   # new records for v2 sources
tests/registry/unit/essay-revision.test.ts   # new: ESSAY-REVISION rule
tests/essays/
├── unit/port-fidelity.test.ts   # frozen to the v1 commit (R2)
├── unit/revision.test.ts        # new: pure functions + fidelity against git for every revised essay
├── unit/silence-cause.test.ts   # new: every VACAT ≥ 1 has a valid cause
├── unit/register.test.ts        # new: register items closed at publish
├── build/anchor-essay.test.ts   # + abstract, synthesis, no %, anchors
└── e2e-anchor/superseded.spec.ts  # new: /essays/dacia-lapidarium/v1/
```

**Structure Decision**: Single repository, existing layout. The general mechanism lives in `src/essays/revision.ts`, one gate rule (`ESSAY-REVISION`) and a git-backed test; Trench A's content changes are data and text under `content/`.

## Delivery slices (for /speckit-tasks)

1. **ADR 0032 + revision path, tested on fixtures** (US1, US2): revision block, ledger columns, revision fidelity, publish fold, rules, port check frozen.
2. **v1.1 through the path** (US5 partial): SectionRadar 0–5, stray headings (single-line `<h3>`), ledger `dacia-lapidarium-v1.1-changes.md`, publish v1.1 — first live use; v1 page appears.
3. **Research closure** (US3): register items A2–A10 closed in `anchor-essay-register.md`, new Evidence/source/bibliography records, bias-audit sheets.
4. **v2 text** (US3, US4, US5, US6): rewrites with ledger rows, `SilenceCause`, mid-point anchors, abstract, glosses, Dacia/Romania opening, time-scale note, 1916–1989 band, synthesis.
5. **v2 review and publish**: cooling-off (14 days, research essay), sign-offs, `--publish` fold, v1.1 superseded page.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|---|---|---|
| VACAT cause written in MDX through a component, not yet a record field (Principle III asks for fields) | Score records are deferred to a separate cross-essay spec (Clarifications, Q2) | Creating a one-off score record for Trench A now would fork the model the scores spec will define; the component's `state` prop is enum-validated, so it migrates mechanically |
| `revision` block on the record while a revision is prepared | Needs fresh sign-offs and cooling-off without touching the published `signoffs`/`version` | Reusing `stage` (moving a published essay back to Draft) would unpublish it on `main` and break FR-001 |

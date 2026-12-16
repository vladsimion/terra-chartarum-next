# Confluence entry: Build Log (page 2490370)

Not yet published. To be added as section AG, directly after AF (proportionate editorial tiers); the rest of the page is left unchanged. The section grows by one row per merged slice and is republished whole.

## AG. The successor build: revising a published essay, Trench A v2 (spec 013)

Under way on [github.com/vladsimion/terra-chartarum-next](https://github.com/vladsimion/terra-chartarum-next) since 16 December 2026. Jira epic TCX-117. The spec is `specs/013-trench-a-v2/spec.md`. The decision is ADR 0032.

| PR | Scope | Jira |
|---|---|---|
| #303 | **Spec 013 specified, clarified, planned and tasked (70 tasks).** Clarifications: spec 009's port check is frozen to v1, not retired; per-score records go to a separate cross-essay spec; the revision path is general, for any published essay, inherited essays included | TCX-117 |
| #305 | **Phase 1 (T001 to T004).** ADR 0032, the Trench A review register (`docs/review/anchor-essay-register.md`, 27 items, now canonical), and the glossary terms **Revision** and **Change ledger** | TCX-117, TCX-118 |
| (this PR) | **US1, the revision path (T005 to T019).** `/speckit-analyze` ran first: one critical finding (the user stories named no audience) and smaller ones, all fixed here. **Ledger:** `parseRevisionLedger` reads the ten-column change ledger; `ledgerProblems` judges it unchanged. **Record:** `revision` on the essay, `changes` on a changelog entry, both loose. **Rule:** `ESSAY-REVISION` (Publish, every tier, with a named mutation) fails while a block is present and names malformed fields, so a revision cannot merge unpublished. **Module:** `src/essays/revision.ts`: unrecorded changes against the previous body, the review rules by kind and tier, the fold, the git reader, the report, and a YAML write that touches only changed fields. **Command:** `npm run essay:revision -- <slug> [--publish]`. The previous version's commit is the last commit on `main` touching the body; it must be an ancestor of HEAD and hold the same body as `base_commit`. **Port check:** spec 009's check reads v1 from git once a revision starts, so it no longer breaks on the first reworded paragraph. **Procedure:** `docs/essays/revising.md`. Tried on a scratch copy of Trench A: an unrecorded rewording was named by its v1 lines, the gate was red until the fold, and `--publish` folded v1.1 with the gate green. **Checks:** `npm test` (3,718), typecheck, the gate, `status --check` (counts rewritten: 134 rules, 173 mutations) | TCX-118 |

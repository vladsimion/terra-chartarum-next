# ADR 0032 — Revising a published essay: a revision block, a change ledger per version, and the port check frozen to v1

**Status**: Accepted · **Date**: 2026-12-16 · **Jira**: TCX-118 (story), TCX-117 (epic) · **Spec**: 013 (`specs/013-trench-a-v2/`) · **Amends**: ADR 0025 §5 (versioned publication) · **Extends**: ADR 0010 (editorial pipeline), ADR 0017 (anchor essay port), ADR 0026 (inherited essays)

## Context
ADR 0025 §5 makes every published essay versioned: a `version`, a `changelog`, and a stable page for each superseded version (built by TCX-104 from the commit its changelog entry records). It does not say how a published essay is *revised*. Two things stop it today:

- The stage machine has no path from Publish back to a working draft, and moving the essay back to Draft would unpublish it on `main`.
- Trench A is held by spec 009's port-fidelity check from Draft on: every legacy paragraph must be in the body or on the port ledger. The first reworded paragraph of a correction fails CI.

An external review of Trench A (December 2026) produced corrections that must be made, sourced and traceable (spec 013). The clarifications of 16 December 2026 settled three questions: the port check is frozen to v1, not retired; per-score records belong in a separate cross-essay spec; and the revision path is general, for any published essay of any tier, inherited essays included.

## Decision
1. **A revision is a branch with a `revision` block on the essay record.** While a revision is prepared, the record carries `revision`: `version` (greater than the current one), `kind` (`minor` or `major`, matching the version jump), `base_commit` (the published body being revised), `changes` (its change ledger), `note`, and its own `review_frozen_on` and `signoffs`. The published `version`, `signoffs` and `review_frozen_on` are untouched until publication.
2. **`main` only ever holds published states.** The gate rule `ESSAY-REVISION` fails while any `revision` block is present, saying what remains (pending ledger rows, sign-offs, the end of the cooling-off, or that the revision is ready to publish). A branch carrying a revision is therefore red until it is published and cannot merge, so the public site keeps the current version until then. No new publication state and no branch detection are needed. Always-blocking at every tier (ADR 0025 §3).
3. **Every change is on a change ledger for its version**, `docs/review/<slug>-<version>-changes.md`: one table with the columns `id | line | previous | proposed | reason | item | source | status | approved_by | date`. `line` names lines of the previous published body; `item` names a register item or `—`; `source` an Evidence or bibliography ID or `—`. Statuses and approval follow the spec 009 port ledger (`pending`, `approved`, `rejected`; an approved row names a person and an ISO date). A row whose reason starts `[argument]` marks an argument change.
4. **Revision fidelity is a test, not a gate rule.** The integrity gate is pure and reads no git; git is read only by the build (superseded versions) and by tests. A test reads the previous published body from git and fails on any paragraph of it that is neither in the new body (by its words) nor covered by a ledger row, reusing the spec 009 paragraph manifest.
5. **Review by kind.** A `minor` version (corrections, resolved locators) needs one `editor` sign-off and no pending rows. A `major` version (an argument change or a tier upgrade, ADR 0025 §5) needs at least one `[argument]` row, `review_frozen_on`, and the tier's sign-offs dated on or after the end of the tier's cooling-off (2, 7 or 14 days, ADR 0025 §4), with no pending rows.
6. **Publication folds the block.** `npm run essay:revision -- <slug> --publish` checks the above, then: writes the previous changelog entry's `commit` (the latest commit on `main` that touched the essay's body before the revision, checked to be an ancestor of HEAD); appends `{version, on, note, changes}` to `changelog`; sets `version`, `signoffs` and `review_frozen_on` from the block; and removes the block. `ESSAY-VERSION` and the superseded-version pages then hold as they are.
7. **The spec 009 port check is frozen to v1.** Once Trench A's changelog has more than one entry, the check compares the legacy manifest with the v1 body read from git at v1's recorded commit, not with the working body. It keeps guaranteeing, permanently, that v1 as published held the whole legacy text or a ledger row. Any essay ported under a fidelity check later is treated the same way, frozen to its first published version.

## Considered options
- **Returning the essay to Draft.** Rejected: it unpublishes the essay on `main`.
- **A second body file for the draft.** Rejected: two bodies to keep in step, and the public build would have to ignore one.
- **Retiring the port check.** Rejected in the clarifications: v1's guarantee should stay checkable.
- **A gate rule reading git for fidelity.** Rejected: the gate stays pure; the test runs in the same CI job.
- **Treating every revision as major.** Rejected: it would make corrections such as v1.1 wait a cooling-off.
- **Revision records in the registry.** Rejected: ledgers are editorial working files, like the sheets ADR 0024 keeps outside the registry.

## Consequences
- **Schema:** `revision` on the essay record and `changes` on changelog entries, both loose, checked by rules and by `src/essays/revision.ts` (spec 013 data-model).
- **Gate:** one rule, `ESSAY-REVISION`, at Publish.
- **Tests:** revision fidelity and review conditions (`tests/essays/unit/revision.test.ts`); the port check reads v1 from git once a later version exists.
- **Command:** `npm run essay:revision -- <slug> [--publish]`; the author's procedure is `docs/essays/revising.md`.
- **Glossary:** **Revision** and **Change ledger**.
- **Trench A:** v1.1 (minor: section-comparison values on 0–5, two stratum headings fixed) is the path's first use; v2 (major) follows the review register, `docs/review/anchor-essay-register.md`.
- **Inherited essays** (ADR 0026) are revised the same way; an upgrade of tier is a major version.

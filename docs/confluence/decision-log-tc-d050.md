# Confluence entry: Decision Log (page 12648509)

Published 2026-12-17 in page version 25, appended directly after TC-D049, from `main` at b82a28f (#309); the rest of the page was left unchanged (checked by reading the page back). The text below is what was published.

### TC-D050 — a published essay is revised on a branch, with a change ledger per version; the port check is frozen to v1

**Date:** 16 December 2026    
**Status:** Accepted (decided by the author) · **ADR:** 0032 · **Amends:** ADR 0025 §5 · **Extends:** ADR 0010, 0017, 0026 · **Jira:** TCX-118 (epic TCX-117) · **Spec:** 013

**Decision:** a revision of a published essay is prepared on a branch, with a `revision` block on the essay record (version, `minor` or `major`, base commit, change ledger, its own freeze date and sign-offs). The gate rule `ESSAY-REVISION` fails while any such block is present, so `main` only ever holds published versions and the public site keeps the current one until publication. Every changed or removed paragraph is a row of the version's change ledger (`docs/review/<slug>-<version>-changes.md`), and a test compares the new body with the previous one read from git. `essay:revision --publish` folds the block into the changelog and records the previous version's commit for its superseded page.

- **Review:** a minor version needs an editor sign-off; a major version needs an `[argument]` row and the tier's sign-offs after its cooling-off.
- **Port check:** spec 009's check is frozen to Trench A's v1, read from git, and keeps guarding it permanently.
- **Scope:** every published essay, inherited essays included; Trench A v1.1 is the first use.

**Context:** ADR 0025 §5 versioned published essays but gave no way to revise one: returning to Draft would unpublish it, and Trench A's port check failed on the first reworded paragraph. An external review of Trench A (December 2026) produced corrections that must be sourced and traceable.

**Alternatives considered:**

- Returning the essay to Draft. Rejected: it unpublishes the essay.
- A second body file for the draft. Rejected: two bodies to keep in step.
- Retiring the port check. Rejected: v1's guarantee should stay checkable.
- A gate rule reading git. Rejected: the gate stays pure.
- Every revision major. Rejected: corrections would wait a cooling-off.

**Consequences:**

- one gate rule, `ESSAY-REVISION`; a revision-fidelity test; the command `essay:revision`;
- `GLOSSARY.md` gains **Revision** and **Change ledger**;
- the Trench A review register moves into `docs/review/anchor-essay-register.md`.

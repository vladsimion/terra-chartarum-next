# Contract: revision tooling

## `src/essays/revision.ts` (pure functions + one git reader)

| Function | In | Out |
|---|---|---|
| `revisionUnderCheck(essay)` | essay record | `{commit, bodyFile, ledger}`: `revision.base_commit` and `revision.changes` while a revision is prepared; `changelog[-2].commit` and `changelog[-1].changes` once published (only the latest pair is checked: earlier pairs were checked when they were the latest); nothing for an essay published once and unrevised |
| `previousBody(essay, git)` | essay record; a git reader | MDX of the body at that commit; throws, naming the commit, if the history does not hold it |
| `firstVersionCommit(essay)` | essay record | the commit of v1 for a frozen port check: `changelog[0].commit` once a later version is published, the first revision's `base_commit` while v1 is current, nothing otherwise (R2) |
| `unrecordedChanges(previous, current, rows)` | two MDX bodies; ledger rows | the previous paragraphs (line spans) that are neither in `current` by their words nor covered by a row's `line`; reuses `legacyManifest`/`missingParagraphs` |
| `revisionProblems(essay, rows, today)` | record, rows, date | list of problems: bad version order, kind/version mismatch, pending rows at publish, missing sign-offs, cooling-off not elapsed (by tier), missing `[argument]` row for major |
| `foldRevision(essay, rows, commit, today)` | record, ledger rows, R8 commit, date | the published record (state transition in data-model.md); throws, listing every problem, while `revisionProblems` is non-empty |
| `revisionReport(essay, previous, current, rows, today, register?)` | as above; the essay's register items, if it has a register | the lines and exit code of `essay:revision`; with a register, its items of the revision's release that are not yet closed are problems too (FR-005) |
| `writeFold(yaml, folded)` | the record's YAML text, the folded record | the YAML with only the changed fields rewritten; comments, quoting and folding elsewhere kept |

The record-only part of `revisionProblems` is `revisionBlockProblems` in `src/registry/rules/essay.ts`, shared with `ESSAY-REVISION`.

## `src/essays/register.ts` (pure, T029)

| Function | In | Out |
|---|---|---|
| `parseRegister(markdown)` | the register file | its rows, `{id, item, verdict, release, status, closing}`; other text ignored |
| `registerProblems(items, check?)` | rows; optionally `{release, rows}` (the release being published and its ledger rows) | always: ids not A/B/C and a number, repeated ids, verdicts, releases or statuses outside the vocabulary, `changed`/`rejected` with no closing, verdict reject not rejected, release `—` not rejected. With `check`: each item of that release with verdict accept, verify or partial still `open`; a `changed` item naming no ledger row, a row the ledger does not hold, or a row recorded for another item; a ledger row naming an item the register does not hold |
| `REGISTERS` | — | the register file of each essay that has one, by slug (`dacia-lapidarium` → `docs/review/anchor-essay-register.md`) |

## Checks

The integrity gate (`registry check`) is pure and reads no git; git is read only by the Astro integration (`prepareVersions`) and by tests. So the checks split in two (verified 2026-12-16):

| Check | Where | Fails when |
|---|---|---|
| `ESSAY-REVISION` (gate rule, at Publish) | `src/registry/rules/essay.ts` | a `revision` block is present at all, with a message stating what remains (pending rows, sign-offs, cooling-off end date, or "run `essay:revision --publish`"); malformed block fields are reported by name |
| Revision fidelity (test) | `tests/essays/unit/revision.test.ts`, per essay with a `revision` block or more than one changelog entry | `unrecordedChanges` is non-empty against the previous body read from git |
| `ESSAY-VERSION` (existing) | gate | unchanged; satisfied by the fold |

Consequence: **any branch carrying a revision block is red until the fold**, so it cannot merge (`gate` is a required check), and `main` never holds an unpublished revision. No branch detection is needed. A drafting PR stays red with a progress message; this is intended. Always-blocking at every tier (ADR 0025 §3).

## Commands

- `npm run essay:revision -- <slug>` — report: unrecorded changes (with previous line spans), pending rows, review status; exit 1 while anything blocks publishing.
- `npm run essay:revision -- <slug> --publish [--main <ref>]` — run the checks, then write the fold to the YAML; refuses on any problem, and when the R8 commit is not an ancestor of HEAD or holds a body other than `base_commit`'s.

## Port check (frozen, R2)

`tests/essays/unit/port-fidelity.test.ts`: the body checked is v1's, read from git at `firstVersionCommit(essay)`: `changelog[0].commit` once a later version is published, and the revision's `base_commit` while v1 is still current (without the second branch the check would fail on the first reworded paragraph of v1.1's branch, found 2026-12-16); the working body while v1 is current and unrevised. Manifest and port ledger unchanged.

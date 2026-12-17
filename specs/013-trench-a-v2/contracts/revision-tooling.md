# Contract: revision tooling

## `src/essays/revision.ts` (pure functions + one git reader)

| Function | In | Out |
|---|---|---|
| `revisionUnderCheck(essay)` | essay record | `{commit, bodyFile, ledger}`: `revision.base_commit` and `revision.changes` while a revision is prepared; `changelog[-2].commit` and `changelog[-1].changes` once published (only the latest pair is checked: earlier pairs were checked when they were the latest); nothing for an essay published once and unrevised |
| `previousBody(essay, git)` | essay record; a git reader | MDX of the body at that commit; throws, naming the commit, if the history does not hold it |
| `firstVersionCommit(essay)` | essay record | the commit of v1 for a frozen port check: `changelog[0].commit` once a later version is published, the first revision's `base_commit` while v1 is current, nothing otherwise (R2) |
| `unrecordedChanges(previous, current, rows)` | two MDX bodies; ledger rows | the previous paragraphs (line spans) that are neither in `current` by their words nor covered by a row's `line`; reuses `legacyManifest`/`missingParagraphs` |
| `revisionProblems(essay, rows, today, register?)` | record, rows, date, the parsed register `revision.register` names | list of problems: bad version order, kind/version mismatch, pending rows at publish, missing sign-offs, cooling-off not elapsed (by tier), missing `[argument]` row for major, register items of this version still open (`registerProblems`; a named register that was not read is itself a problem) |
| `foldRevision(essay, rows, commit, today, register?)` | record, ledger rows, R8 commit, date | the published record (state transition in data-model.md); throws, listing every problem, while `revisionProblems` is non-empty |
| `revisionReport(essay, previous, current, rows, today, register?)` | as above | the lines and exit code of `essay:revision` |
| `writeFold(yaml, folded)` | the record's YAML text, the folded record | the YAML with only the changed fields rewritten; comments, quoting and folding elsewhere kept |

## `src/essays/register.ts` (T029)

| Function | In | Out |
|---|---|---|
| `parseRegister(markdown)` | the register file | the rows of the table headed `id \| item \| verdict \| release \| status \| closing`; prose and other tables ignored |
| `registerProblems(items, version, rows)` | items; the version being published or `undefined`; its ledger rows | malformed or repeated items, rejections without a reason, and for `version` every item not closed (data-model.md "Register item") |

The record-only part of `revisionProblems` is `revisionBlockProblems` in `src/registry/rules/essay.ts`, shared with `ESSAY-REVISION`.

## Checks

The integrity gate (`registry check`) is pure and reads no git; git is read only by the Astro integration (`prepareVersions`) and by tests. So the checks split in two (verified 2026-12-16):

| Check | Where | Fails when |
|---|---|---|
| `ESSAY-REVISION` (gate rule, at Publish) | `src/registry/rules/essay.ts` | a `revision` block is present at all, with a message stating what remains (pending rows, sign-offs, cooling-off end date, or "run `essay:revision --publish`"); malformed block fields are reported by name |
| Revision fidelity (test) | `tests/essays/unit/revision.test.ts`, per essay with a `revision` block or more than one changelog entry | `unrecordedChanges` is non-empty against the previous body read from git |
| Register (test) | `tests/essays/unit/register.test.ts` | Trench A's register is malformed, or an item released in an already published version is not closed against that version's ledger |
| `ESSAY-VERSION` (existing) | gate | unchanged; satisfied by the fold |

Consequence: **any branch carrying a revision block is red until the fold**, so it cannot merge (`gate` is a required check), and `main` never holds an unpublished revision. No branch detection is needed. A drafting PR stays red with a progress message; this is intended. Always-blocking at every tier (ADR 0025 §3).

## Commands

- `npm run essay:revision -- <slug>` — report: unrecorded changes (with previous line spans), pending rows, review status, open items of `revision.register`; exit 1 while anything blocks publishing.
- `npm run essay:revision -- <slug> --publish [--main <ref>]` — run the checks, then write the fold to the YAML; refuses on any problem, and when the R8 commit is not an ancestor of HEAD or holds a body other than `base_commit`'s.

## Port check (frozen, R2)

`tests/essays/unit/port-fidelity.test.ts`: the body checked is v1's, read from git at `firstVersionCommit(essay)`: `changelog[0].commit` once a later version is published, and the revision's `base_commit` while v1 is still current (without the second branch the check would fail on the first reworded paragraph of v1.1's branch, found 2026-12-16); the working body while v1 is current and unrevised. Manifest and port ledger unchanged.

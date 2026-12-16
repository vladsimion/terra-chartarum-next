# Contract: revision tooling

## `src/essays/revision.ts` (pure functions + one git reader)

| Function | In | Out |
|---|---|---|
| `previousBody(essay, git)` | essay record; a git reader | MDX of the body at `revision.base_commit` (or, for a published revision, at `changelog[-2].commit`); throws if the commit is missing |
| `unrecordedChanges(previous, current, rows)` | two MDX bodies; ledger rows | the previous paragraphs (line spans) that are neither in `current` by their words nor covered by a row's `line`; reuses `legacyManifest`/`missingParagraphs` |
| `revisionProblems(essay, rows, today)` | record, rows, date | list of problems: bad version order, kind/version mismatch, pending rows at publish, missing sign-offs, cooling-off not elapsed (by tier), missing `[argument]` row for major |
| `foldRevision(essay, commit, today)` | record, R8 commit | the published record (state transition in data-model.md) |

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
- `npm run essay:revision -- <slug> --publish` — run the checks, then write the fold to the YAML; refuses on any problem.

## Port check (frozen, R2)

`tests/essays/unit/port-fidelity.test.ts`: when Trench A's `changelog` has more than one entry, the body checked is `git show <changelog[0].commit>:content/essay/essay-000001.mdx`; otherwise the working body. Manifest and port ledger unchanged.

# Revising a published essay

How the author prepares the next version of an essay that is already published, without taking the current version down. The decision is [ADR 0032](../adr/0032-revising-a-published-essay.md); the terms **Revision** and **Change ledger** are in `GLOSSARY.md`; the spec is `specs/013-trench-a-v2/`.

`main` only ever holds published states. A revision lives on a branch. Its checks stay red until it is folded, so it cannot merge before it is published.

## 1. Choose the kind

| Kind | When (ADR 0025 §5) | Review |
|---|---|---|
| `minor` (`v1` → `v1.1`) | Corrections, resolved locators, fixes that change no argument | One `editor` sign-off; no cooling-off |
| `major` (`v1` → `v2`) | An argument change or a tier upgrade | `review_frozen_on`, then the tier's sign-offs on or after the end of its cooling-off (field note 2 days, essay 7, research essay 14); inherited essays sign `inheritance` |

## 2. Open the revision

On a branch (`essay/<slug>-<version>`), add a `revision` block to the essay record (`content/essay/essay-NNNNNN.yaml`):

```yaml
revision:
  version: v1.1
  kind: minor
  base_commit: 079044f        # the commit of the published body you are revising
  changes: docs/review/<slug>-v1.1-changes.md
  note: What changed, as the changelog will say it.
  register: docs/review/<name>-register.md   # optional: the review register this revision answers
```

When the revision answers an external review, name its register (Trench A: `docs/review/anchor-essay-register.md`). Publishing then waits until every item marked accept, verify or partial for this version is closed: `changed`, its closing naming the ledger rows that carry it (a research-integrity item, A, through at least one row with a source), or `rejected`, with the reason. An item changed only in markup or component output names no row and says so.

Create the change ledger it names:

```markdown
| id | line | previous | proposed | reason | item | source | status | approved_by | date |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
```

## 3. Edit, and record each change

Edit the body (`.mdx`) freely. Every paragraph of the published version that you change or remove needs a row:

- `line`: the line or lines of that paragraph **in the published version**, as `npm run essay:revision` names them (`556`, `556 to 559`, `12, 40`).
- `item`: the register item it closes (for Trench A, `docs/review/anchor-essay-register.md`), or `—`.
- `source`: the Evidence or bibliography ID it rests on, or `—`.
- `reason`: start it with `[argument]` when the change alters the argument. A major version needs at least one such row; a minor version may have none.
- `status`: `pending` until the author approves it; then `approved` with `approved_by` and an ISO date, or `rejected`.

Added paragraphs need no row. Markup-only changes need none either, as long as the words stay the same. One exception: removing emphasis next to punctuation (`*blank*.` → `blank.`) counts as a change, because the paragraph normaliser keeps a space there. Record it.

## 4. Check

```bash
npm run essay:revision -- <slug>
```

It lists every unrecorded change (by line of the published version), every pending row, every open register item and everything the review still needs. It exits 1 until the revision is ready to publish. The gate (`ESSAY-REVISION`) and the revision-fidelity test (`tests/essays/unit/revision.test.ts`) fail on the branch for the same reasons. That is intended: the PR stays red until the fold.

For a major version: set `revision.review_frozen_on` when the text is frozen for review. Wait the cooling-off, then add `revision.signoffs` dated on or after its end.

## 5. Publish

```bash
npm run essay:revision -- <slug> --publish
```

It refuses while anything blocks. Otherwise it writes the fold into the record, touching only the fields that change:

- The previous changelog entry gains `commit`: the last commit on `origin/main` that touched the body. That commit must be an ancestor of your branch and must hold the same body as `base_commit`; if `main` changed the body meanwhile, merge it and rebase the revision on it first.
- A changelog entry `{version, on, note, changes}` is added for the new version.
- `version` is set from the block. A major revision's sign-offs and freeze replace the published ones; a minor revision adds its editor sign-off to them.
- The block is removed.

Run `npm run gate` and the tests, commit and merge. The previous version keeps its page at `/essays/<slug>/<version>/`, built from the recorded commit with a superseded notice.

## The spec 009 port check

Trench A's port-fidelity check (every legacy paragraph in the body or on `docs/review/anchor-essay-changes.md`) is frozen to v1. Once a revision starts, it reads v1 from git, at the revision's `base_commit` and then at v1's recorded commit, never the working body. Any essay ported under such a check later is frozen to its first published version the same way.

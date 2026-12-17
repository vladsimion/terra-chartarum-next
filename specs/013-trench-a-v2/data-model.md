# Data Model: Revising a published essay — Trench A v2

Fields are added to the essay record loosely (Zod `unknown`) and checked by rules, as the existing editorial fields are (`src/registry/schemas/essay.ts`).

## Essay record — `revision` (new, present only while a revision is prepared)

| Field | Type | Rule | Notes |
|---|---|---|---|
| `revision.version` | string `vN` or `vN.M` | must be greater than `version` | v1.1 (minor), v2 (major) |
| `revision.kind` | `minor` \| `major` | `major` iff the major number increases | ADR 0025 §5 |
| `revision.base_commit` | 7–40 hex | ancestor of HEAD | commit of the published body being revised |
| `revision.changes` | path | file exists | `docs/review/<slug>-<version>-changes.md` |
| `revision.register` | path, optional | `docs/review/<name>.md`; at publish every accept, verify or partial item released in `revision.version` is closed (`registerProblems`) | the review register the revision answers (Trench A: `docs/review/anchor-essay-register.md`); not carried into the changelog |
| `revision.review_frozen_on` | EDTF date | required for `major` before sign-offs | starts the cooling-off |
| `revision.signoffs` | map role → {by, on} | `major`: roles as for the tier (`inheritance` for an inherited essay), each `on` ≥ frozen + cooling-off; `minor`: `editor`; none dated after today | a major revision's replace `signoffs` at publish; a minor revision's `editor` is added to them, since `ESSAY-SIGNOFF` still needs the review sign-offs |
| `revision.note` | string | non-empty at publish | becomes the changelog note |

**State transitions**

```text
published vN ──(branch: add revision block)──▶ revision in preparation
revision in preparation ──(essay:revision --publish, all checks green)──▶ published vN+1
  • changelog[-1].commit := R8 commit   • changelog += {version, on, note, changes}
  • version := revision.version         • signoffs := revision.signoffs (major); signoffs + revision.signoffs.editor (minor)
  • review_frozen_on := revision.review_frozen_on (major)   • revision removed
```

## Changelog entry (extended)

| Field | Existing | New |
|---|---|---|
| `version`, `on`, `note` | yes | — |
| `commit` | yes (superseded entries) | written at the next publish (R8) |
| `changes` | — | path of the ledger for this version (absent on v1) |

## Change ledger row (`docs/review/<slug>-<version>-changes.md`)

`id | line | previous | proposed | reason | item | source | status | approved_by | date`

- `id`: `C001`…; `line`: lines in the previous body; `status`: `pending` \| `approved` \| `rejected`.
- `item`: register id (A1–C7) or `—`; `source`: Evidence/bibliography ID or `—`.
- Approved rows name `approved_by` and an ISO date (as `ledgerProblems`).
- A row may be marked **argument change** in `reason` (`[argument]` prefix); a major version needs at least one, a minor version none.

## Register item (`docs/review/anchor-essay-register.md`)

| Field | Values |
|---|---|
| id | A1–A10, B1–B7, C1–C7 |
| verdict | accept · reject · verify · partial |
| release | v1.1 · v2 · deferred |
| status | open · changed · rejected |
| closing | ledger row ids and source IDs, or the reason for rejection |

Checked by `registerProblems` (`src/essays/register.ts`, T029) through `revisionProblems`, so `essay:revision` and the fold refuse while an item of the version being published is open:

- every id is A, B or C and a number, once; verdict, release (`vN[.M]`, `deferred`, `—`) and status from the lists above; a `rejected` item has a reason;
- an accept, verify or partial item released in that version is `changed` or `rejected`;
- a `changed` item's closing names its ledger rows (`C001`…), which exist and carry the item in their `item` column; a research-integrity item (A) names at least one, and one of them a source (US3-1); a method or reading item (B, C) changed only in markup or component output names none and says so, as B2 and C7 did in v1.1;
- every ledger row's `item` is `—` or an item of the register.

`tests/essays/unit/register.test.ts` holds Trench A's register to these rules for every version already published, against that version's ledger.

The Project doc `claude/trench-a-revision-register.md` was the working copy until T002; the repository copy is canonical (Principle V).

## VACAT cause

- `SilenceCause.state` ∈ `SILENCE_STATE_VALUES` (`src/registry/schemas/shared.ts`).
- Required once at the start of every VACAT verdict scored ≥ 1; forbidden in other rows.
- RASVRA verdicts > 0 must cite (a `<Cite>` in the row).

## Evidence for revised key claims

Existing Evidence record shape (ADR 0003, ADR 0020, ADR 0028): `confidence`, `analytical_dimensions`, locator with `state`; each revised claim's Evidence ID is added to `key_claims[]` and `evidence[]`; `secure` needs two independent A–C sources and verified locators.

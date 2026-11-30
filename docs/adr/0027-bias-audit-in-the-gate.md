# ADR 0027 — The bias audit in the gate: the sheet holds the scores, the Source points at it

**Status**: Accepted · **Date**: 2026-11-29 · **Jira**: TCX-107 (epic TCX-98) · **Extends**: ADR 0003 §5 (item 5), ADR 0025 §1 · **Amends**: ADR 0024 §1 (a Source may point at a sheet) · **Amended**: 2026-11-30 by ADR 0028 (§6: the essay tier)

## Context
ADR 0003 §5 makes a bias-audit score a Draft exit check for every secondary source an essay cites, and ADR 0025 §1 keeps that for research essays. No gate rule enforces it (`/speckit-analyze` of specs 003 and 008, finding G1). The rubric itself is settled: `FRAMEWORK.md`, "Bias audit", approved on 24 November 2026 (TCX-77). Its scores are recorded per unit (a chapter, or a section on one period) on score sheets in `docs/research/`, with their evidence. ADR 0024 keeps those sheets outside the registry, and Principle V allows each fact one home. Sources do not yet say whether they are primary or secondary.

## Decision
1. **The sheet is the home of the scores.** C1–C3 and P1–P4 are written only on the score sheet, with their evidence. Nothing copies them into the registry.
2. **A Source points at its sheets.** A Source carries `bias_audit[]`, one entry per audited unit: `{sheet, unit, scored_by, scored_on}`. `sheet` is a repository path under `docs/research/`; `unit` names the chapter or section and its pages; `scored_by` is a person and `scored_on` an EDTF day, as the rubric requires ("only from a sheet a person has scored and dated"). A tool cannot score, so an entry drafted by AI is not recorded until a person has scored the sheet.
3. **Sources carry their evidence tier.** `evidence_tier` on a Source is one of the evidence hierarchy's letters, `A`–`G` (`FRAMEWORK.md`, "Evidence hierarchy"); a new shared vocabulary with its `GLOSSARY.md` rows. Tier `G` (modern scholarship) is what the bias audit calls a secondary source.
4. **The check.** From Draft, every tier-`G` Source that a `research_essay` cites through its evidence has at least one `bias_audit` entry that is complete and whose sheet file exists. The rule applies to research essays reaching Draft on or after 2026-11-29, so Trench A is not re-checked. A cited Source with no `evidence_tier` is reported too, because the gate cannot tell whether it needs an audit.
5. **Pairing stays with review.** The comparative-control rule (a score is used only when its pair is scored) is recorded on the sheet and checked at review, not by the gate.
6. **The essay tier audits the sources behind its key claims** (ADR 0028 §6): from Draft, for essays reaching Research from 2026-11-30.

## Consequences
- ADR 0024 §1 now reads: no gate rule applies to a research register's contents; a Source may point at a bias-audit sheet by path, and the gate checks only that the pointer is complete and the file exists.
- Schema: Source gains `evidence_tier` and `bias_audit[]`; the vocabulary `evidence_tier` joins `src/registry/schemas/shared.ts` and `GLOSSARY.md`.
- A rule (`ESSAY-BIAS-AUDIT`, Draft) with fixtures for each case, and a named mutation; both rule-ID contracts gain its row.
- The existing Sources need an `evidence_tier` before any research essay reaches Draft. Assigning one is a scholarly judgement, made by the editor and never inferred by a tool.

## Implementation status
Done (TCX-107): the `evidence_tier` vocabulary (`src/registry/schemas/shared.ts`, `GLOSSARY.md`, checked by `ENUM-INVALID`); `evidence_tier` and `bias_audit[]` on Source; the loader finds which named sheets exist inside the root without reading them (a path that leaves the root is a load error); `ESSAY-BIAS-AUDIT` at Draft, with tests, fixtures and a named mutation. Still the editor's: an `evidence_tier` for each existing Source before a research essay that cites it reaches Draft.

## Alternatives considered
- Copying the scores onto the Source: one more home for each score, against Principle V, and a change to ADR 0024.
- The essay listing its sheets: the audit belongs to the source, not to each essay that cites it, so every essay would repeat it.
- A boolean `secondary`: it restates what the evidence hierarchy already defines.
- Gate-enforced pairing: rejected for now; the pair is recorded and checked at review.
- The essay tier now: too heavy before key claims exist; a warning everywhere: would leave research essays unchecked.

## Grill record (2026-11-29)
| # | Question | Decision |
|---|---|---|
| Q1 | Where do the scores live? | On the sheet; the Source points at it |
| Q2 | How does the gate know a source is secondary? | `evidence_tier` A–G on the Source; tier G needs an audit |
| Q3 | Enforce comparative-control pairing? | No; recorded on the sheet and checked at review |
| Q4 | Which essays, from when? | Research essays reaching Draft from 2026-11-29; the essay tier with key claims |

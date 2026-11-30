# ADR 0028 — Key claims: what the essay tier registers

**Status**: Accepted · **Date**: 2026-11-30 · **Jira**: TCX-103 (epic TCX-98) · **Extends**: ADR 0025 §1 · **Amends**: ADR 0025 §1 (field notes), ADR 0003 §8 (`DIM-MISSING` scope), ADR 0027 §6 (the essay tier's bias audit)

## Context
ADR 0025 lets the `essay` tier register only its **key claims**: the claims its argument depends on, so that if one fell, the conclusion would change. Nothing yet marks a claim as key. In the registry a claim is an Evidence record, shared by every essay that cites it (Principle V). It carries its own `confidence` and `analytical_dimensions`, and `DIM-MISSING` requires dimensions on every Evidence record from its own lifecycle `ready_for_build`, whichever essays cite it. ADR 0025 also said a field note's claims are "stored as `unknown`", which a shared record cannot honour when another essay has rated the claim.

## Decision
1. **Key-ness lives on the essay.** An essay carries `key_claims[]`: Evidence IDs its argument depends on, each also among the evidence it cites (`evidence[]` or the body's `<Cite>` and `<EvidencePanel>`). The same claim can be key in one essay and background in another. The Evidence record does not change.
2. **What the essay tier requires** (rule `ESSAY-KEY-CLAIMS`, from Research):
   - at least one key claim; more than 15 is a warning, since the piece is probably a research essay;
   - each key claim rated (a `confidence` other than `unknown`) and tagged with at least one analytical dimension;
   - the rest of what it cites is cited normally: it must resolve and carry a locator (`ESSAY-RESEARCH`), and it may stay `unknown` and untagged.
3. **Contested key claims need competing hypotheses.** For the essay tier, a key claim rated `possible`, `conjectural` or `unsupported` needs at least two `hypotheses` that name it (`hypotheses[].claims`). Key claims rated `probable` or `secure` need none. `ESSAY-HYPOTHESES` keeps its research-tier rule, where every essay writes two or more.
4. **Field notes declare no key claims, and their pages show no ratings.** A field note may cite a shared claim that another essay has rated. Its record keeps the rating, but the field note's page renders citations without confidence. This replaces ADR 0025's "stored as `unknown`": Principle III still holds, because the claim's uncertainty stays a structured field on its record. A `field_note` with `key_claims` fails `ESSAY-KEY-CLAIMS`. An `inherited` essay declares none either.
5. **`DIM-MISSING` is scoped by who cites the claim.** From the Evidence record's own `ready_for_build`, as now, a claim needs dimensions when a `research_essay` cites it or any essay lists it in `key_claims`. Otherwise a missing tag is a warning. This only lightens the rule, so it applies at once.
6. **The bias audit reaches the essay tier.** `ESSAY-BIAS-AUDIT` applies to the tier-G sources behind an `essay`'s key claims, from Draft, alongside every tier-G source a `research_essay` cites (ADR 0027).
7. **Rollout.** The essay-tier checks in 2, 3 and 6 apply to essays that reach Research on or after 2026-11-30, dated by their history as `ESSAY-HYPOTHESES` is. The field-note check in 4 and the `DIM-MISSING` scoping in 5 apply at once.

## Consequences
- Schema: essays gain `key_claims[]`, and `hypotheses[]` entries may carry `claims[]`.
- Rules: `ESSAY-KEY-CLAIMS` is new; `ESSAY-HYPOTHESES`, `ESSAY-BIAS-AUDIT` and `DIM-MISSING` are rescoped. Each gets valid and invalid fixtures and a named mutation, and both rule-ID contracts gain the rows.
- The field-note page renders citations without confidence; the shell (spec 002) and essay components (spec 003) are touched.
- ADR 0025 §1's table and its field-note paragraph now point here; ADR 0003 §8 and ADR 0027 §6 likewise.
- `GLOSSARY.md`: "Key claim" names `key_claims[]`; "Field note" says its page shows no ratings.

## Implementation status
Done (TCX-103): `key_claims[]` and `hypotheses[].claims`; the rule `ESSAY-KEY-CLAIMS`; `ESSAY-HYPOTHESES` and `ESSAY-BIAS-AUDIT` extended to the essay tier; `DIM-MISSING` scoped to the claims research essays cite and essays key. Each has tests written first and a named mutation. Decision 4's page rule holds already: no essay page shows a claim's confidence today (the citation details give source, locator and verification only). It becomes a requirement on the status panel and badges (TCX-104), which must show no ratings on a field note.

## Alternatives considered
- A `key_claim` flag on the Evidence record: one essay's judgement would leak into every essay citing the claim.
- A claim-in-essay record family: more expressive, but heavier than the question needs.
- Rating every cited claim in the essay tier: it brings back the workload the tier exists to remove.
- A global `DIM-MISSING`: it keeps background claims as heavy as key ones.
- Fixed bounds of 5–15, or no count: the first is arbitrary at the low end; the second lets an essay tier register nothing.
- An explicit `contested` flag, or leaving contested claims to review: the confidence scale already says which claims are open.
- Field notes citing only unrated claims: it breaks as soon as another essay rates the claim.

## Grill record (2026-11-30)
| # | Question | Decision |
|---|---|---|
| Q1 | Where does key-ness live? | On the essay: `key_claims[]` |
| Q2 | The essay tier's other citations | Cited normally; may stay `unknown` and untagged |
| Q3 | `DIM-MISSING` | Required when cited by a research essay or key in any essay; else a warning |
| Q4 | How many key claims? | At least one from Research; more than 15 warns |
| Q5 | Field notes and shared ratings | No key claims; the page shows no ratings |
| Q6 | What makes a key claim contested? | Rated `possible` or lower: needs ≥2 hypotheses naming it |
| Q7 | The essay tier's bias audit | Tier-G sources behind key claims |
| Q8 | Rollout | Essays reaching Research from 2026-11-30; the lightening parts at once |

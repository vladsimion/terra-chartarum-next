# ADR 0025 — Proportionate editorial tiers

**Status**: Accepted · **Date**: 2026-11-29 · **Jira**: TBD · **Amends**: constitution Editorial Governance and Principle XI (1.1.0 → 1.2.0, MINOR); ADR 0003 §2, §5, §8 · **Extends**: ADR 0010 · **Companion**: ADR 0026 (inherited essays) · **Amended**: 2026-11-30 by ADR 0028 (key claims; field notes show no ratings); 2026-12-16 by ADR 0032 (§5: a published essay is revised through a revision block and a change ledger per version)

## Context
The rules applied the full research apparatus to every essay: nine stages, every claim tagged with analytical dimensions, a bias-audit score for every secondary source, and competing hypotheses before Research can exit. That standard suits research-gated work such as WP5 or the Köpeczi critique. Applied to everything, it makes publishing slow and deters other contributors. The first edition published twelve essays, and about ten more were prepared, under a lighter process.

The aim is to keep the rigour but make it **proportionate to how strong a claim is, and visible to readers**, rather than a wall in front of publication.

## Decision

### 1. Three authored tiers, plus `inherited`
`essay_tier` (field `tier`): `field_note` · `essay` · `research_essay` · `inherited` (ADR 0026). Unknown values fail validation (`ESSAY-TIER`).

| | Field note | Essay | Research essay |
|---|---|---|---|
| Purpose | Short piece, one map or one question | Standard argued essay | Research-gated argument (registers, quantitative work, contested origins) |
| Boundary | At most 2,500 words and 3 maps; shared components only, no bespoke interaction (`ESSAY-FIELD-NOTE`) | — | — |
| Evidence register | None; normal citations | **Key claims only** (typically 5–15) | Every claim (ADR 0003 §5 as before) |
| Confidence | Not shown: the page renders citations without ratings, and a field note declares no key claims (ADR 0028 §4) | Key claims rated; other citations may stay `unknown` (ADR 0028 §2) | All claims rated |
| Analytical dimensions | Warning only | Required on key claims | Required on all claims |
| Bias audit | Not required | Secondary sources that support key claims | Every secondary source cited |
| Competing hypotheses | Not required | For contested key claims only | Required (Research exit) |
| Cooling-off before self-review (§4) | 2 days | 7 days | 14 days |

A **key claim** is one the argument depends on: if it fell, the essay's conclusion would change. The author nominates the key claims and the reviewer may add more.

**Field notes and Principle III** (as amended by ADR 0028 §4). A field note declares no key claims and its page shows no ratings. A claim it cites keeps its own structured `confidence` on its shared Evidence record, so uncertainty is never carried by prose alone. If the author wants a rating shown, the piece moves up to the essay tier.

### 2. Who sets the tier
The author may propose a tier at Concept; **on leaving Concept the editor has confirmed it**, recorded as `tier_confirmed: {by, on}` with a one-line `tier_reason` (`ESSAY-TIER`, from Corpus). A tool cannot confirm a tier, as with a sign-off (ADR 0010). The tier can be raised at any later stage; lowering it needs an editor's note in the changelog.

**Mandatory research tier.** An essay whose argument rests on a contested origin or continuity question, or on a quantitative evidence register, is `research_essay`. The editor makes this call at Concept.

### 3. Checks that always block
These fail the build whatever the tier:
- the integrity gate: IDs resolve, no duplicate canonical records, no private geometry or object descriptions (Principles II, V);
- image and reproduction rights cleared (VI);
- a `secure` claim resting on a pending locator (VI);
- modern reference geometry styled or described as historical (III);
- accessibility and the performance budget (IX, ADR 0004);
- every citation resolves, and the held-leak scan is clean.

Every other stage check in ADR 0003 §5 becomes a **warning** for tiers that do not require it. Warnings appear in the essay's open items and on the editorial backlog; they never block publication.

### 4. Review by a solo author
While the project has a single author-editor, review is a **self-review against the tier's checklist after a cooling-off period**, counted from when the draft is frozen for review: 2 days (field note), 7 days (essay), 14 days (research essay). The ADR 0010 sign-offs (`historical`, `cartographic`, `data`) may then be signed by the same person who wrote the essay; their dates may not fall inside the cooling-off. An outside reader is optional at every tier and is recorded when used. A contributor's piece is reviewed by the editor under the same checklist.

### 5. Versioned publication
- Every published essay has a `version` (v1, v1.1, v2 …) and a `changelog`. A minor version means corrections and resolved locators; a major version means an argument change or a tier upgrade.
- Readers see a status panel: tier, version, last reviewed, open items (pending locators, untagged claims, open questions).
- Superseded versions stay at a stable versioned URL, so citations to them keep working.

### 6. Contributor-facing stages
The nine stages remain the model, and lifecycle is still derived from stage (ADR 0003 §2). Contributors see three: **Draft** (Concept to Draft), **Review** (Build, Design QA) and **Live** (Publish, Cross-link). For field notes, Corpus, Research and Outline are satisfied by the draft itself.

### 7. Assistive pre-check (tooling, later)
`registry precheck <essay>` will suggest analytical-dimension tags and key-claim candidates, flag secondary sources without a bias audit, and find broken citations. Every suggestion is recorded as `pending` with `suggested_by: tool`; only a person confirms it, so Principle VI holds unchanged. To guard against rubber-stamping, a sample of confirmed suggestions per essay (default 1 in 5) is checked again at review; if the sample fails, every confirmation in that essay is reopened.

## What does not change
The 13 analytical dimensions, the methodology and the confidence scale (Principle XI, ADR 0020): tiers change **which claims enter the register**, not the rules applied to a claim once it is there. Locator verification (ADR 0003 §4). Canonical records and IDs (Principle V).

## Implementation status
In this change (with tests written first):
- the `essay_tier` vocabulary in `src/registry/schemas/shared.ts` and `GLOSSARY.md`;
- essay fields `tier`, `tier_reason`, `tier_confirmed`;
- rules `ESSAY-TIER` (Concept: valid value; from Corpus: tier, reason and confirmation) and `ESSAY-FIELD-NOTE` (from Corpus: maps; from Draft: words; interactions);
- the two existing essays (Trench A, Târgoviște) recorded as `research_essay`, confirmed by the editor.

Then (spec 003 US6, TCX-100 to TCX-102): `ESSAY-RESEARCH` and `ESSAY-OUTLINE` are warnings for `field_note` and `inherited` (§3, §6); `ESSAY-COOLING-OFF` and `review_frozen_on` (§4), for essays reaching Publish from 2026-11-29; `registry new essay --tier`.

After the analysis of specs 003 and 008: `ESSAY-VERSION` (`version`, `changelog`, every tier, from Publish; Trench A recorded as v1) and `ESSAY-HYPOTHESES` (research essays reaching Research from 2026-11-29).

Then (TCX-104): the reader's **status panel** on every essay page: tier badge, version and its date, last reviewed (the day of the latest sign-off, never the signer), open items counted from the registry (unverified locators, untagged registered claims, open questions, undeclared inherited figures), the version history, and an inherited essay's banner. It shows no rating at any tier. The public projection carries only these derived facts. **Superseded versions** keep a stable page at `/essays/<slug>/<version>/`: `ESSAY-VERSION` requires a superseded changelog entry to record its commit, and before each build `src/essays/versions.ts` reads that body from git into a generated, uncommitted collection; a commit the history does not hold fails the build. Building them needs the full history (CI checks out with `fetch-depth: 0`); no essay has a superseded version yet. The **contributor view** (Draft, Review, Live) is `contributorStage()`, shown by `registry promote`.

Then (TCX-105): the **pre-check**, `registry precheck <essay>` in `src/registry/precheck.ts`. It writes `reports/precheck/<essay>.json`, which is committed, and changes no record. For the claims the essay's tier holds to the framework (a research essay's cited claims, the essay tier's key claims; none for a field note or an inherited essay), it suggests analytical dimensions from word-start cues taken from each dimension's section of `FRAMEWORK.md`, naming the word that matched. When an essay-tier essay has no key claims, it proposes candidates, most cited in the body first. From Draft it names cited sources with no `evidence_tier` and tier-G sources without a scored audit, with the same pointer check as `ESSAY-BIAS-AUDIT`. It also names body citations that resolve to no Evidence record. The rules are deterministic and run offline. Every suggestion is `pending` with `suggested_by: tool`. `--accept s1,s2 --by <person>` writes only dimensions and key claims, keeps the file's comments and stamps `confirmed_by` and `confirmed_on` in the report; it refuses a tool as the confirmer, and refuses an evidence tier, a bias audit or a citation, which a person supplies by hand. The report's `recheck` list holds one confirmation in five, starting with the first, for the reviewer.

The epic's ADR 0025 work is complete. Reopening every confirmation when a re-check fails is a review step, not a gate rule.

## Alternatives considered
- One standard for everything (status quo): rigorous but slow, and it deters contributors.
- Making every framework check a warning: fast, but `secure` and the research essays would lose their meaning.
- Separate "blog" and "atlas" sites: splits the publication and breaks Principle VIII.
- Requiring an outside reader for research essays: rejected for now; optional and recorded.

## Grill record (2026-11-29)
| # | Question | Decision |
|---|---|---|
| Q1 | How does a solo author's essay clear review? | Self-review against the checklist after a cooling-off period |
| Q2 | Field notes and Principle III | Every claim stored as `unknown`; a rated claim moves the piece to the essay tier |
| Q4 | Who sets the tier? | Author proposes, editor confirms on leaving Concept, with a reason |
| Q7 | MINOR or MAJOR? | MINOR, plus one clarifying sentence in Principle XI |
| Q8 | Cooling-off by tier | 2 / 7 / 14 days; no outside reader required |
| Q9 | Field note boundary | At most 2,500 words and 3 maps; shared components only |

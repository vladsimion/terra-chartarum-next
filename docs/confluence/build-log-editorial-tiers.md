# Confluence entry: Build Log (page 2490370)

Published 2026-11-30 in page version 140 as section AF, directly after AE (spec 012) and before "2. In progress", from `main` at `d9e19b6`. The header pointer "sections U to AD" became "sections U to AF" (it had not been moved on when AE was added). The rest of the page was left unchanged (checked by reading the page back). The text below is what was published.

## AF. The successor build: proportionate editorial tiers (spec 003 and spec 008)

Merged to `main` of [github.com/vladsimion/terra-chartarum-next](https://github.com/vladsimion/terra-chartarum-next), 29 to 30 November 2026. Jira epic TCX-98, stories TCX-99 to TCX-107. Reconciled on 30 November 2026 against `main` at `ce5dbea`.

**Why.** The first edition published about twelve essays and had about ten more ready. The successor's editorial pipeline asked every essay for the full research apparatus, so a short piece cost as much review as the anchor essay. This epic keeps the always-blocking checks at every tier and scales the rest. Each essay has a tier the editor confirms on leaving Concept: field note, essay, research essay, or inherited for a published first-edition essay. The tier decides which checks block, which only warn, and how long the review cooling-off is.

**Decisions.** ADR 0025 (proportionate editorial tiers), ADR 0026 (inherited essays), ADR 0027 (the bias audit in the gate) and ADR 0028 (key claims); ADRs 0001, 0003, 0016 and 0024 amended. Constitution 1.2.0 added the Editorial tiers section. Constitution 1.3.0 exempts an inherited essay's interactions from Principle IV until it is upgraded.

| PR | Scope | Jira |
|---|---|---|
| #199 | ADRs 0025 and 0026 and constitution 1.2.0. The `essay_tier` vocabulary; essay fields `tier`, `tier_reason`, `tier_confirmed`; rules `ESSAY-TIER`, `ESSAY-INHERITED`, `ESSAY-FIELD-NOTE`, and the inherited-interaction exemption in `ESSAY-INTERACTION`. Trench A and Târgoviște recorded as research essays, confirmed by the editor | TCX-99 |
| #200 | `ESSAY-RESEARCH` and `ESSAY-OUTLINE` become warnings for field notes and inherited essays. `ESSAY-COOLING-OFF` checks `review_frozen_on` and sign-offs at least 2, 7 or 14 days after it, by tier, for essays reaching Publish from 2026-11-29. `registry new essay --tier` (spec 003 T047 to T049) | TCX-100, TCX-101, TCX-102 |
| #201 | The `/speckit-analyze` remediation of specs 003 and 008. Constitution 1.3.0. An inherited essay carries one `inheritance` sign-off. `legacy_url` and `first_published_on` are the only home of the old address. `ESSAY-HYPOTHESES` asks research essays reaching Research from 2026-11-29 for two hypotheses. `ESSAY-VERSION` asks every published essay for a version and a changelog, and Trench A is recorded as v1 (spec 003 T054, T055) | TCX-98 |
| #202 | Grill: ADR 0027 (scores stay on the sheet; a Source carries `evidence_tier` A to G and `bias_audit[]` pointers) and spec 008's wording for inherited essays | TCX-106, TCX-107 |
| #203 | `ESSAY-BIAS-AUDIT` (from Draft): every tier-G source a research essay cites needs a complete pointer to a scored sheet under `docs/research/` that exists; a cited source with no `evidence_tier` is reported (spec 003 T059, T060) | TCX-107 |
| #204 | `registry inherit-essay` (spec 008 US5) stages a published first-edition essay at Concept, its prose word for word, with an eligibility screen and conflict log. Pilot: *Maps That Age* added as `essay-000003` at Concept; the dry run's blockers and the findings on its nine map records are in `migration/inherited/maps-that-age/pilot.md` (spec 008 T047 to T049) | TCX-106 |
| #205 | Grill: ADR 0028. Key-ness lives on the essay as `key_claims[]`; the shared Evidence record does not change | TCX-103 |
| #206 | `ESSAY-KEY-CLAIMS`. The essay tier names, rates and tags its key claims from Research (entries from 2026-11-30); key claims rated `possible` or lower need two hypotheses; `DIM-MISSING` is scoped to claims a research essay cites or any essay keys (spec 003 T062, T063) | TCX-103 |
| #208 | The reader's status panel on every essay page (tier, version, last reviewed, open items, version history, an inherited essay's banner; never a rating). Superseded versions at `/essays/<slug>/<version>/`, built from the commit their changelog entry records. The contributor view (Draft, Review, Live) in `registry promote` (spec 003 T065 to T068) | TCX-104 |
| #209 | `registry precheck <essay>`: rule-based suggestions written to `reports/precheck/<essay>.json`, never into records; `--accept --by <person>` writes dimensions and key claims and records the confirmer; one confirmation in five is listed for re-check at review. Fix: `DIM-MISSING` now counts claims cited only in a research essay's body (spec 003 T069 to T072) | TCX-105 |

State on `main` at `ce5dbea`: 3463 Vitest tests in 274 files pass and 10 are skipped (run locally on that commit). CI on `ce5dbea` is green: the `gate` check passed, with the end-to-end, axe and Lighthouse jobs and the Workers build. The registry counts are in the status block of the spec 003 dossier, generated from `main`, and are not repeated here.

Test-first: every rule and command in #199, #200, #201, #203, #204, #206, #208 and #209 had its failing test written first, with a named mutation for each new rule. #202 and #205 are decisions only.

Rollout dates: the gate does not re-check essays that passed a stage before a rule began. Cooling-off, the research tier's hypotheses and the bias audit apply from 2026-11-29; the essay tier's key claims from 2026-11-30.

Still open, outside the stories:
- *Maps That Age* (`essay-000003`) waits on the editor: confirming its tier, a licence for the essay text, an accent slot, the interactive figures, and the review of its nine map records.
- Trench A's cited sources have no `evidence_tier`. The gate does not re-check Trench A, which passed Draft before 2026-11-29, but the pre-check lists the sources for the editor.
- The weekly `link-check` run (spec 010) has failed on 23 and 30 November because `JIRA_USER` and `JIRA_API_TOKEN` are not set as Actions secrets. That is not this epic's work.

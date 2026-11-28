# The emergence of Romanian — Stage II module (pre-grill)

A Stage II module that comes before the Köpeczi critique (decided by Vlad, 2026-11-28). Nothing here is a spec yet: it goes to `/grill-with-docs` first. Every locator is `pending` (Principle VI).

| File | What it is |
|---|---|
| `romanian-emergence-review-and-plan.md` | Critical review of an AI-generated overview, fit with the programme, research question, hypotheses H0–H3, work packages WP0–WP7, seed bibliography |
| `wp5-substrate-consensus-register.md` | WP5 implementation plan: inter-source agreement on the Romanian "Dacian substrate" (Krippendorff's α, Gwet's AC1), raters, 40-word pilot, data model, analysis plan |
| `wp5-essay-integration-concept.md` | How the WP5 result enters the essay: three outcome-dependent versions, readability rules, placement in the module |
| `wp5-register/` | The pilot dataset: 40 words × 5 sources, **not yet coded**. Codebook, R validation (`testthat`) and the search scripts that produced the locator hints. Not yet wired into the TypeScript integrity gate |

The register's codebook adds an explicit `NT` code for "the source does not discuss the word", so that a blank cell means only "not coded yet". The analysis still treats `NT` as missing, as the plan requires.

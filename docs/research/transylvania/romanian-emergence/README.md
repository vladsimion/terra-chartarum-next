# The emergence of Romanian — Stage II module

A Stage II module whose essay comes first in the Stage II reading order, before the Köpeczi critique (decided by Vlad, 2026-11-28). Grilled on 2026-11-28 (TCX-95; ADR 0024): it works to Q1 of `../hypotheses.md`, has no spec of its own, and its work packages land in TCX-87, TCX-89, TCX-91, TCX-92 and TCX-94 (plan §6). Every locator is `pending` (Principle VI).

| File | What it is |
|---|---|
| `romanian-emergence-review-and-plan.md` | Critical review of an AI-generated overview, fit with the programme, research question, fit with Q1, work packages WP0–WP7 and their epics, T-LX, seed bibliography |
| `wp5-substrate-consensus-register.md` | WP5 implementation plan: inter-source agreement on the Romanian "Dacian substrate" (Krippendorff's α, Gwet's AC1), raters, 40-word pilot, data model, analysis plan |
| `wp5-essay-integration-concept.md` | How the WP5 result enters the essay: three outcome-dependent versions, readability rules, placement in the module |
| `wp5-register/` | The pilot research register (ADR 0024): 40 words × 5 sources, **not yet coded**. Codebook, R validation and agreement statistics (`testthat`), and the search scripts that produced the locator hints. Not yet wired into the TypeScript integrity gate |
| `wp2-dacia-moving-name.md` | WP2 plan and first slice (TCX-114 grill, Q1–Q11): one feature per stage of the name in `data/layers/dacia-name-extents.geojson`, geometry only from a named basis, the Lazius choice and what is still to read |
| `wp3-hydronym-forms.md` | WP3 plan and first slice (TCX-113 grill, Q1–Q10; ADR 0031): river-name forms held outside CND in `data/layers/hydronym-forms.yaml`, the competing derivations as cited rows, what is still to read |
| `wp4-vlach-mentions.md` | WP4 plan and first slice (TCX-112 grill, Q1–Q16; ADR 0030): the Vlach mentions layer, its rows in `data/layers/vlach-mentions.yaml`, what is still to read |
| `wp1-corpus.md` | WP1 work list (TCX-111): each seed source's registry record, copy or lead, and what is still to do; started before the Phase 0 gate by the author's exception of 2026-12-09 |
| `tlx-lexical-test.md` | T-LX plan (TCX-97 grill, Q1–Q17): inventory from Orel 1998 with Brâncuș 1983 as a second check, classes, the share and its bounds, the threshold written before classing, the blind re-class, release |
| `tlx-register/` | The T-LX research register (ADR 0024): **empty** until Orel's copy is supplied. Codebook, R validation, share and re-class scripts (`testthat`) |
| `../../../essays/romanian-emergence.md` | WP7 one-page essay spec (TCX-116): the essay record `essay-000004`, at Concept and held since 15 December 2026 by the author's exception; question, proposed structure from WP2–WP6, rooms, candidate maps, what blocks Corpus |

The register's codebook adds an explicit `NT` code for "the source does not discuss the word", so that a blank cell means only "not coded yet". The analysis still treats `NT` as missing, as the plan requires.

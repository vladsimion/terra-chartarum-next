# WP4: Vlach mentions, 6th–13th century

TCX-112 (epic TCX-87). The work package is defined in the plan (`romanian-emergence-review-and-plan.md`, §3.4 and §6), and the record model in ADR 0030, from the grill of 14 December 2026 (Q1–Q16, all accepted). **Built before the Phase 0 gate by the author's exception of 14 December 2026,** as for WP1: records only, all held, and nothing graded against Q1 until the Phase 1 thresholds are fixed.

## What the layer is

- **Ethnonym mentions** (ADR 0030; `GLOSSARY.md`). Each row is one passage of one narrative source that places the Vlachs (kind `ethnonym`) or records Romance speech (kind `speech`) at a place and a reported date. The plan's "witness layer of Vlach attestations" is this layer. In this project *attestation* (a source naming a place, CND) and *witness* (a copy of a map) mean other things.
- **Files:**
  - rows: `data/layers/vlach-mentions.yaml`;
  - layer: `layer-000005` (`derived:vlach-mentions`);
  - dataset: `dataset-000005`.
- **Scope:** narrative and literary sources from the 6th to the 13th century, on both banks of the Danube. Charters naming Vlachs go to the Vlach charters register (`../hypotheses.md`, Phase 1). Neacșu's letter (1521) is out, and belongs to Stage III.
- **The dark millennium** (c. 271–c. 1000) is stated in the layer's description as a typed absence. Its reading is left to the essay (WP7), and there are no silence rows.

## Rules for the rows

- **Dates:** a row's dates are the ones the passage *reports*. Each Evidence carries its source's *composition* date in `valid_from`.
- **Confidence** rates only the placement:
  - a passage copied from another source is listed in `derived_evidence` and counts once;
  - a lone source written more than a century later, or a reading scholars dispute (`contested: true`), allows at most `possible`;
  - `secure` needs two independent sources and a verified locator.

  The gate enforces these (`MENTION-*`).
- **Places:** a region, or a place the passage does not locate, is a Place with `location_status: unlocated`. It is listed and never pinned (Principle III). Only located mentions are drawn.
- **Readings:** `form` (the words as the edition prints them) stays empty until a person reads the passage. Locators stay `pending` until a person verifies them (Principle VI).

## Slice 1 (14 December 2026)

Both rows were proposed by Claude from general knowledge of the passages, not from a reading: the Internet Archive files of the editions are served from hosts this cloud environment does not allow. Every record is held.

| Row | Kind | Reported | Place | Evidence (composition) | Confidence |
|---|---|---|---|---|---|
| `vm-0001` | speech | 587 | Haemus (`place-000003`, region, unlocated) | Theophylact Simocatta, `evidence-000038` (c. 630); Theophanes, `evidence-000039` (c. 814), listed in `derived_evidence` | `possible`, `contested` |
| `vm-0002` | ethnonym | 1066 | Thessaly (`place-000004`, region, unlocated) | Kekaumenos, *Strategikon*, `evidence-000040` (c. 1078) | `possible` |

The slice draws no points, because both places are regions. The layer's description lists both mentions.

## Still to do

**For the author**

- [ ] Read each passage and fill in its locator, `form` and dates (`vm-0001` in de Boor's Theophylact and Theophanes; `vm-0002` in the 1896 Kekaumenos). Replace a region with a located Place where the passage names a site. Proposed locators, found by Claude in the Internet Archive full text on 14 December 2026 and still `pending`: Theophylact II.15, p. 100, ll. 5–24; Theophanes vol. 1, p. 258, ll. 13–21; Kekaumenos pp. 67–73 (WP1 work list, second pass).
- [ ] Review the confidence of each row once it has been read.
- [ ] Choose the edition of Anonymus, *Gesta Hungarorum* (WP1). Its rows are read alongside Madgearu 2005 (`source-000018`).
- [ ] Decide on release.

**Needs WP1 first**

- [ ] For `vm-0001`, record each scholarly reading of "torna, torna fratre" as its own Evidence, citing the scholars who hold it. Their works are not yet in the registry.
- [ ] Check the further Byzantine candidates, which were named in the grill and have not been verified here: Skylitzes, Kinnamos, Niketas Choniates and Anna Komnene. Each needs a WP1 record before it can become a row.

**Later**

- [ ] Decide whether regions are drawn as areas (ADR 0030 §6): later, and only with a geometry that has a basis.

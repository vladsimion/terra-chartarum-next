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

## Slice 2: the Byzantine candidates (14 December 2026)

Proposed by Claude from the Internet Archive OCR full text of each edition (WP1 records `source-000026` to `000029`). The passages were found and their locators read in that text. No person has read the pages, so every record is held and every locator is `pending`. The years are not in the lines cited: each is the conventional year of the events, from general knowledge, marked `~`. The composition dates on the Evidence are from general knowledge too.

| Row | Kind | Reported | Place | Evidence (locator; composition) | Confidence |
|---|---|---|---|---|---|
| `vm-0003` | ethnonym | 976~ | Kalai Dryes, between Kastoria and Prespa (`place-000005`, unlocated) | Skylitzes in Cedrenus, vol. 2, p. 435, ll. 13–15; `evidence-000074` (1080~) | `possible` |
| `vm-0004` | ethnonym | 1164~ | the borders of Galicia (`place-000006`, region) | Choniates, p. 171, ll. 5–10; `evidence-000075` (1210~) | `possible` |
| `vm-0005` | ethnonym | 1166~ | the lands by the Black Sea (`place-000007`, region) | Kinnamos, p. 260, ll. 7–11; `evidence-000076` (1180~) | `possible` |
| `vm-0006` | ethnonym | 1083~ | Ezeban, "a Vlach village" near Andronia (`place-000008`, unlocated) | Alexiad V.5, vol. 1, p. 169, ll. 22–23; `evidence-000077` (1148~) | `possible` |
| `vm-0007` | ethnonym | 1094~ | Haemus (`place-000003`) | Alexiad X.3, vol. 2, p. 62, ll. 28–30, with Pudilos at p. 61; `evidence-000078` (1148~) | `possible` |
| `vm-0008` | ethnonym | 1185~ | Haemus (`place-000003`) | Choniates, p. 482, ll. 3–5; `evidence-000079` (1210~) | `possible` |
| `vm-0009` | speech | 1196~ | Haemus (`place-000003`) | Choniates, p. 617, ll. 11–14; `evidence-000080` (1210~) | `possible` |

- **Why `possible` throughout.** Each row rests on one source that no person has read. `vm-0003` would be capped anyway: Skylitzes wrote about a century after 976.
- **What the OCR could not settle.** In the Skylitzes passage, the word after Βλαχῶν is garbled in the text, and the apparatus has ὁδιτῶν ("wayfarers"). The Kinnamos item's Greek was OCR'd as Latin letters, so that passage was read through the facing Latin. In Choniates, the page numbers 482 and 617 were read from the running heads either side.
- **Correction to the grill's note.** The Alexiad's Vlach village (Ezeban) is in book V, ch. 5, not book VIII, as Claude remembered it in the grill. Book VIII.3 is the levy of nomad "Vlachs", which places them nowhere and is not a row.
- **Nothing drawn.** Every place is unlocated, so the layer still draws no points. Its description lists the nine rows.
- **Left for WP6.** Kinnamos's "colonists from Italy" and Choniates's "formerly called Mysians" are claims about origins. They are recorded in the Evidence comments and in the WP1 work list, not as rows.

## Still to do

**For the author**

- [ ] Read each passage and fill in its locator, `form` and dates (`vm-0001` in de Boor's Theophylact and Theophanes; `vm-0002` in the 1896 Kekaumenos). Replace a region with a located Place where the passage names a site. Proposed locators, found by Claude in the Internet Archive full text on 14 December 2026 and still `pending`: Theophylact II.15, p. 100, ll. 5–24; Theophanes vol. 1, p. 258, ll. 13–21; Kekaumenos pp. 67–73 (WP1 work list, second pass).
- [ ] Read the slice 2 passages in the page images: confirm each locator, the reported year (each is `~`), the composition dates, and the reading of the garbled Skylitzes word. Choose whether a modern critical edition replaces each 19th-century one (WP1).
- [ ] Choniates names the Vlachs many more times after 1185 (33 lines of one OCR copy, `bub_gb_0kK0jZEWr4kC`, after leaving out Blachernae). Decide which further passages place them and are worth rows.
- [ ] Review the confidence of each row once it has been read.
- [ ] Choose the edition of Anonymus, *Gesta Hungarorum* (WP1). Its rows are read alongside Madgearu 2005 (`source-000018`).
- [ ] Decide on release.

**Needs WP1 first**

- [ ] For `vm-0001`, record each scholarly reading of "torna, torna fratre" as its own Evidence, citing the scholars who hold it. Their works are not yet in the registry.
- [x] Check the further Byzantine candidates named in the grill (Skylitzes, Kinnamos, Niketas Choniates and Anna Komnene): recorded in WP1 and proposed as `vm-0003` to `vm-0009` (slice 2).

**Later**

- [ ] Decide whether regions are drawn as areas (ADR 0030 §6): later, and only with a geometry that has a basis.

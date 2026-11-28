# Essay Concept — The Taste of a Place (working title)

> Concept-stage brief for `/grill-with-docs`. Recasts the earlier KAN-531 proposal under the TCX constitution (v1.0.1) and ADRs 0003, 0004 and 0007 (EDTF; numbered 0006 on the parallel branch). Nothing here is publishable.
>
> **Revised 2026-10-19** after grilling the two Confluence pages (manuscript v2 and the bibliography & evidence register). Decisions are recorded in §0.

| Field | Value |
|---|---|
| Entity ID | to be assigned at registration (immutable once assigned; title and slug may change) |
| Stage | **Concept** (exit checks met; see §10) |
| Lifecycle | `proposed` (derived from stage, ADR 0003 §2; not set by hand) |
| Primary room | **Map** (D6) |
| Secondary rooms | Earth (land use and cultivation); Road (trade and circulation) |
| Confidence of thesis | `unknown` until Research gate |
| Supersedes | KAN-531 proposal, the Confluence manuscript and the Confluence bibliography & evidence register (all non-canonical; see §8) |

## 0. Decisions from the 2026-10-19 grill

| # | Question | Decision |
|---|---|---|
| D1 | Which essay is this? | The cartographic question in §1. The Confluence manuscript's "what survives of a place" framing is at most a closing reflection; the manuscript is a quarry, not a draft. |
| D2 | Date frame vs evidence | Keep **1570/1800**. Early-medieval Sicily (Drieu et al.) and 12th–14th-c. Venice (Canzian & Simonetti) are background only; no claim in the essay rests on them. Research centres on in-period sources: Sestini, Nesto & Di Savino ch. 2 ("The lost opportunity: 1775 to 1950"), the Schmettau survey. |
| D3 | Modelling "map names the town but is silent on its wine" | **Open, routed to `/grill-with-docs`** as a registry question (see §5). Not decided in this brief. |
| D4 | Venice | **Cut** sub-question 4. Reopen only if C3 finds documentary evidence of a Sicily–Venice wine trade within the frame. |
| D5 | Confluence pages | **Retired** as non-canonical. Useful "use / limit" annotations move into CSL-JSON entries when they are created in the repo. |
| D6 | Primary room | **Map.** The question is about what maps chose to record and why, so the sheets are the subject, not the vineyards. Earth stays as a secondary room for land use and cultivation; Road for the export trade. |

## 1. Historical question (Principle I)

**What did printed and manuscript maps of Sicily, c. 1570–1800, record about the island's vineyards and wine trade, and what does their emphasis or silence tell us about who made them, from what sources, and for whom?**

Sub-questions:

1. Which maps mark vineyards, wine-producing districts or wine-exporting ports, and in what form (symbol, toponym, cartouche, text)?
2. Does the 1720s survey generation (e.g. Schmettau) record land use that the atlas tradition (Ortelius → Mercator/Hondius → Jansson/Sanson → Coronelli) omits?
3. Does the late-18th-century growth of a Marsala export trade register on any map of the period, or only in non-cartographic sources (e.g. Sestini's 1812 account)?

~~4. Venice comparison~~ — cut (D4).

The framing "maps and wine as two ways of knowing place" is kept only as a possible interpretive conclusion, not as the question.

## 2. Why this essay fits Terra Chartarum

- **Uncertainty is data (Principle III).** The likely finding is that most maps say nothing about wine. That silence has to be typed, not assumed (§5), which makes this essay a test of the absence model.
- **Cartography as evidence (Principle II).** Each map is read as a witness with its own sources and agenda, not as proof of production or trade.
- **Collection-led.** It can be built mostly on sheets in the collection, and it overlaps the planned Sicily addendum anchored on Coronelli's *Sicilia Trinacria* (1696).

## 3. Audiences (constitution §Audience)

| Audience | What it serves them |
|---|---|
| 1. Curious general readers | An accessible way into how maps choose what to show |
| 2. Map collectors / historians of cartography | Comparison of Sicily sheets across the atlas and survey traditions |
| 3. Students and researchers | A worked example of reading cartographic silence with typed absence states |
| 4. Developers / historical GIS | Not primary; served only if a layer is later authorised |

## 4. Candidate corpus (for the Corpus gate)

Corpus exit check: map list, every ID resolves to a canonical map record, rights state per object.

As of 2026-10-19 no catalogue records are in the repository yet (spec 008 migration pending), so holdings cannot be confirmed against canonical records. No private acquisition detail goes into any public record.

| Candidate | Held? | Record ID | Rights state | Notes |
|---|---|---|---|---|
| Coronelli, *Sicilia Trinacria* (Atlante Veneto, 1696) | not yet held | — | — | Likely anchor sheet |
| Sicily sheets by Ortelius, Mercator/Hondius, Cluver, Sanson, Jansson, Zatta | **to check** against the 59 migrated records | — | — | |
| Schmettau, map of the Kingdom of Sicily (172X) | no | — | — | Survey-generation comparator; source a IIIF copy |

## 5. Evidence model: typing the silence (Principle III)

For every map in the corpus, record for each relevant place (wine district, wine port) either **present** or one absence state from the shared vocabulary. Working hypotheses, not conclusions:

| Absence state | How it might apply here |
|---|---|
| non_survey | Compiler had no field data on land use |
| non_request | Patron or publisher did not want land use shown |
| outside_frame | Scale too small to show cultivation |
| source_not_applicable | Atlas genre conventionally omits agriculture |
| alternative_naming | Wine places present only as town names, not as wine places |
| meaningful_silence | Omission that itself carries an argument (e.g. fiscal or political) |
| non_survival | A manuscript or survey that recorded it is lost |

**Open modelling question (D3, for `/grill-with-docs`).** The registry models silence as an Attestation (place × source × form), with `form = silence` carrying one `silence_state` (spec 001 data model). That captures "this map is silent about Marsala", not "this map names Marsala but is silent about its wine". Options:

- (a) Model wine districts and ports as places, and add a thematic qualifier (e.g. `subject`) to Attestation by ADR.
- (b) Record the thematic silence as an Evidence record targeting the place.

Either way, a `secure` silence requires `source_coverage_verified: true`. Until decided, the corpus survey is kept as a working table outside the registry.

## 6. Claim ledger (single canonical ledger)

Merges the brief's C1–C5 with the Confluence register's CL-001–005. All locators are `pending`: every source was found or proposed by AI and no one on the project has yet read the cited pages (Principle VI). No claim may be rated `secure` until its locator is verified.

| # | Claim | Source | Proposed confidence | Role | Locator |
|---|---|---|---|---|---|
| C1 | Wine was traded through Sicily during the Islamic period, supplied locally and exported from Palermo to ports under Christian control (10th–11th-c. samples) | Drieu et al. 2021 | probable | background only (D2) | pending |
| C4 | Maps of Sicily 1570/1800 rarely mark viticulture | corpus survey needed | `unknown` | core | — |
| C5 | A Marsala export trade developed in the late 18th century | Nesto & Di Savino 2013, ch. 2; backlog | `unknown` | core (sub-question 3) | pending |
| C6 | Sestini reported on Sicilian viticulture, winemaking and export to the Accademia dei Georgofili in 1812 | Sestini (edition to verify); Nesto & Di Savino 2013 | `unknown` | core (in-period non-cartographic witness) | pending |
| C7 | A specific map in the corpus marks (or omits) a wine place in a specific form | per-map record | per map | core (former CL-005) | per record |
| C8 | Maps represent landscape through historically situated choices | Harley 2001 | — | methodological frame, not a factual claim (former CL-003) | pending |

Parked with sub-question 4 (D4): C2 (Venetian monastic vineyards near Chioggia and in Istria, 12th–14th c.; Canzian & Simonetti 2014) and C3 (direct Sicily–Venice wine trade). Former CL-004 ("Sicily's wine identity changed historically") is too broad to be a ledger claim; it is absorbed into C5 and C6.

## 7. Interactions

None declared yet. Any bespoke interaction (for example a per-map "marked vs absent" comparison) must state its question, evidence and expected interpretation at the Outline gate (Principle IV), and prefer a shared component where one is adequate. No GIS layer is authorised.

## 8. Disposition of the earlier material

- **Confluence manuscript (v2, 2026-10-18): retired.** Written before the Corpus and Research gates and answers a different question (D1); examines no identified map. Reusable at Draft stage only for the closing reflection (§8 of the manuscript). Its terroir and "aged wine vs aged map" sections are out of scope. Known errors: cites the PNAS paper as "Arcifa et al." (first author is Drieu); uses author-date citations.
- **Confluence bibliography & evidence register: retired.** Its "use / limit" annotations move into the CSL-JSON entries. Its ledger is merged into §6. Its "Volume VII" links are not registry IDs.
- **KAN-531 to KAN-539:** recommend closing or relabelling, and tracking this essay in TCX, so delivery has one home.
- **Citations:** on-page style is Chicago notes-bibliography (ADR 0004 §4).
- **Dates:** all historical dates in records use EDTF (ADR 0007), e.g. `1696`, `172X`, `1570/1800`.

## 9. Open questions

1. Which Sicily sheets in the collection are in scope? (Blocked on spec 008 migration.)
2. Is this a new essay or the Sicily addendum to the Coronelli sheet?
3. Thematic-silence modelling (D3) — registry grill.

~~Keep Venice?~~ cut (D4). ~~Date frame 1570–1800?~~ kept (D2). ~~Primary room?~~ Map (D6).

## 10. Concept gate status

| Exit check (ADR 0003 §5) | Status |
|---|---|
| Historical question | settled (§1, D1) |
| Primary room | settled: Map (D6) |

**Concept exit checks met (2026-10-19).** Next stage: Corpus, which needs the map list resolved to canonical records (blocked on spec 008) and a rights state per object. The stage change is recorded when the essay is registered in the repository; lifecycle stays derived.

## Bibliography

All entries are research leads at Concept stage; locators pending; editions to be confirmed as `consulted_copy` when read. Canonical entries to be added to the repository as CSL-JSON (ADR 0004 §3).

### Primary sources
Sestini, Domenico. *Memorie sui vini siciliani*. Edited by Alfio Signorelli. Palermo: Sellerio, 1991. (Edition and the 1812 date of the original lectures to the Accademia dei Georgofili to verify.)

Backlog: Sicilian customs and *caricatori* records; travel accounts of Sicily, 17th–18th c.

### Historical maps / cartographic witnesses
See §4. Entries are added here only once each resolves to a canonical map record.

### Reference works
Woodward, David, ed. *Cartography in the European Renaissance*. Vol. 3 of *The History of Cartography*. Chicago: University of Chicago Press, 2007. (Italian chapters; locator pending.)

### Specialised studies
Drieu, Léa, Paola Orecchioni, Claudio Capelli, et al. "Chemical Evidence for the Persistence of Wine Production and Trade in Early Medieval Islamic Sicily." *Proceedings of the National Academy of Sciences* 118, no. 10 (2021): e2017983118. https://doi.org/10.1073/pnas.2017983118. (Full author order to verify; Lucia Arcifa is a co-author, not first author. Background only.)

Nesto, Bill, and Frances Di Savino. *The World of Sicilian Wine*. Berkeley: University of California Press, 2013. (Priority: ch. 2, "The lost opportunity: 1775 to 1950".)

### Digital resources and repositories
None yet. Backlog: a IIIF source for the Schmettau map.

### Datasets and licences
None. No layer authorised.

### Further reading / research backlog
Appadurai, Arjun, ed. *The Social Life of Things: Commodities in Cultural Perspective*. Cambridge: Cambridge University Press, 1986.

Cosgrove, Denis E. *Social Formation and Symbolic Landscape*. Madison: University of Wisconsin Press, 1998. First published London: Croom Helm, 1984.

Harley, J. B. *The New Nature of Maps: Essays in the History of Cartography*. Edited by Paul Laxton. Baltimore: Johns Hopkins University Press, 2001.

Iachello, Enrico. *Il vino e il mare: Trafficanti siciliani tra '700 e '800 nella contea di Mascali*. Catania: Maimone, 1991. (Unconfirmed lead; in period, relevant to sub-question 3.)

Carmona, Vana G. "The Medieval Wine Trade of Sicily and Southern Italy: 1000–1600." MA thesis, California State University, Sacramento, 2022. (Discovery lead only.)

Parked with the Venice comparison (D4):
- Canzian, Dario, and Rémy Simonetti. "Les vignobles de Venise: de la lagune à la côte istrienne (XIIe–XIVe siècles)." In *L'univers du vin: Hommes, paysages et territoires*. 2014. (Editors, publisher and pages to verify.)
- Robbert, Louise Buenger. "Money and Prices in Thirteenth-Century Venice." *Journal of Medieval History* 20, no. 4 (1994): 373–90.

Backlog topics: the Marsala trade (C5); Schmettau survey and its land-use content.

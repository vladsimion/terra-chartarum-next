# Trench A revision register

The triage of two rounds of external review of *Terra Sigillata · Lapidarium Dacicum* (`content/essay/essay-000001.mdx`, tier `research_essay`), each read against the essay source: the first on 16 December 2026 (A1–C7), the second on 17 December 2026 (B8, C8–C10, and amendments to A1, A4 and B1). Spec 013 (`specs/013-trench-a-v2/`) and ADR 0032 govern how the items reach the essay. **This file is canonical** (spec 013 T002); the Project note it was drafted in points here.

**Rules**
- The review's own factual claims are leads, not findings. An item changes the essay only with a source and a locator a person has read (Principle VI); until then a claim is reworded to the confidence its evidence supports.
- An item is closed when it is `changed` (its ledger rows and sources named) or `rejected` (its reason given). Every item with verdict accept, verify or partial and release v2 is closed before v2 publishes (spec 013 FR-005, SC-001).
- Line numbers refer to the MDX at `main` on 16 December 2026 and drift; the ledger rows carry the exact lines.

**Fields**: `verdict` accept · reject · verify · partial · `release` v1.1 · v2 · deferred · — (a rejected item that changes nothing) · `status` open · changed · rejected · `closing` ledger rows and source IDs, or the reason for rejection.

## Register

| id | item | verdict | release | status | closing |
|---|---|---|---|---|---|
| A1 | Drobeta renaming date | reject | v2 | rejected | The essay's 1972 is right: Decree 197 of 15 May 1972 renamed Turnu Severin; 1974 was Cluj-Napoca. The reviewer withdrew the point in the second round. v2 adds the decree as a source line (with A9). |
| A2 | Hereford: DACIA placed in Scandinavia | verify | v2 | open | |
| A3 | Honterus: names, languages, visibility | verify | v2 | open | |
| A4 | Medieval gap: peripheral witnesses | partial | v2 | open | |
| A5 | Cantemir: memory and method | partial | v2 | open | |
| A6 | Cantacuzino: authorship and functions | verify | v2 | open | |
| A7 | Charta României Meridionale: Fligely, coverage | accept | v2 | changed | C005, C006, approved 17 Dec 2026: Stela XI names the Austrian survey and the sheet count, and the Find shows the Charta's coverage (Wallachia, not Moldavia). Closed by the author on 17 Dec 2026 with its source unread: evidence-000235 (Bartos-Elekes et al.) is still proposed, its locator pending, and the count, Fligely's survey and the coverage rest on it until T036 reads it. |
| A8 | 1916–1989: phases and the public map | partial | v2 | open | |
| A9 | 1964 decree: locator and count | verify | v2 | open | |
| A10 | Present-day survey: datums and imagery | accept | v2 | changed | C007, C008, C009, approved 17 Dec 2026: ten metres is Sentinel-2's finest band, a revisit is not cloud-free imagery, Stereo 70 and ETRS89 (ROMPOS) sit beside WGS84, and the void is qualified, not declared extinct. Closed by the author on 17 Dec 2026 with its sources unread: evidence-000233 (Sentinel-2) and evidence-000234 (ROMPOS) are still proposed, their locators pending, until T039 reads them. |
| B1 | VACAT defined as "deliberate blank" | accept | v2 | changed | C001, approved 17 Dec 2026: VACAT is unrepresented space, with a cause named at each verdict, and RASVRA is classified or distorted where shown. Re-reading the verdicts against the new definitions is T053 and T071 (US4, register B8). |
| B2 | Percentages in the section comparisons | accept | v1.1 | changed | v1.1 (#316): `SectionRadar` prints 0–5 in half-points with the caption "Each seal scored 0–5". Component output, not body text, so no ledger row (`dacia-lapidarium-v1.1-changes.md` is empty). |
| B3 | Reproducibility of scores | partial | v2 | changed | C003, C004: a 2.5 anchor for every Seal and Reading, approved 17 Dec 2026, with one sentence above the Collatio table and the Sectio radars framing each delta as a difference between readings (additions, no row). Per-score records go to a separate cross-essay spec (spec 013 Clarifications). |
| B4 | Relationship between the two instruments | accept | v2 | changed | v2: a worked example after the two instruments, the Josephine survey scored on both, so the reader sees how the Seals and the Readings answer different questions. An addition, so no ledger row; accepted by the author 17 Dec 2026. |
| B5 | Leiden conventions: what is borrowed | accept | v2 | changed | v2: a paragraph after the Six Readings table saying what each bracket means in the Leiden conventions, how it is stretched from a stone's text to a map's content, and which signs (‖, A·B) are the site's own. An addition, so no ledger row; accepted by the author 17 Dec 2026. |
| B6 | Inclusion principle for the thirteen | accept | v2 | changed | v2: "Why these thirteen?" after the wall's first line, giving the inclusion principle and the maps left out. An addition, so no ledger row; accepted by the author 17 Dec 2026. Still to do before publishing: check the exclusions' dates, which come from the review (Schierendorf 1707 especially). |
| B7 | Thesis stated as universal | partial | v2 | changed | C011, approved 17 Dec 2026: the thesis is qualified, not replaced ("Most maps of Dacia are built from the _spolia_ of earlier maps - and most bury the ones they were built from"), with the exceptions the essay's own RESTITVTIO scores give (Vesconte, Cantemir, the Josephine survey); the abstract says "most maps" to match. The review's rewritten thesis is not adopted. |
| C1 | Dacia and Romania distinguished up front | accept | v2 | changed | v2: a paragraph in the brief separating Dacia, the Roman province, from Romania, the modern state. An addition, so no ledger row; accepted by the author 17 Dec 2026. |
| C2 | Glosses for the Latin terms | accept | v2 | changed | C002, approved 17 Dec 2026: an English gloss beside each Seal; the Six Readings' glosses were approved with B1's row. |
| C3 | Abstract | accept | v2 | changed | v2: an abstract of 139 words before the brief. An addition, so no ledger row; accepted by the author 17 Dec 2026. Still to do before publishing: SC-007's two readers (T063). |
| C4 | Two time scales; 1916–1989 as a band | accept | v2 | changed | v2: a paragraph on the wall's square-root scale before the timeline, and one on the trench's true scale and the 1916–1989 band after its opening. Additions, so no ledger row; accepted by the author 17 Dec 2026. The band is drawn in the core sample (3.7 to 11.0 cm, labelled 1916–1989), with a build test (T059): ledger row C013, approved 17 Dec 2026, since the drawing is a v1.1 block. |
| C5 | Closing synthesis | accept | v2 | changed | v2: "What remains when the map disappears?" at the end of the test pits, before Finds shed, answering the guiding question by the five continuities (with C9). An addition, so no ledger row; the draft accepted by the author 17 Dec 2026 (T061). |
| C6 | Repetition across wall and trench | partial | v2 | changed | v2: each stratum links back to its stela ("On the wall: stela N"), and the trench's opening says so. Additions, so no ledger row; accepted by the author 17 Dec 2026. The strata share almost no wording with the stelae (two four-word phrases), so nothing is folded into a `<details>`: the repetition is of subject, not text. |
| C7 | Stray "10. ###" / "11. ###" headings | accept | v1.1 | changed | v1.1 (#316): the Vesconte and Hereford `<h3>` each on one line, so neither holds a paragraph. Markup only, the words unchanged, so no ledger row. |
| B8 | Ortelius: RASVRA 4 for an antiquarian frame | accept | v2 | changed | C010, C012, approved 17 Dec 2026: Ortelius's RASVRA goes from 4 to 0.5 and the present moves to the VACAT verdict, with cause outside frame (VACAT kept at 1.5); the trench's Stratum VII field note reads it as selection, not erasure. The re-check of the other RASVRA verdicts above 0 stays with T071. |
| C8 | Collatio question: the same emptiness, different reasons | accept | v2 | changed | v2: the `hereford-against-vesconte` interaction asks "Why do two maps made within a decade of each other leave the same territory empty for different reasons?". The question is in the essay record, not the body, so no ledger row; accepted by the author 17 Dec 2026. |
| C9 | Five continuities: place, people, name, map, authority | accept | v2 | changed | v2: a paragraph in the brief, after the Dacia/Romania one, naming the five continuities and the ones the essay bears on. An addition, so no ledger row; accepted by the author 17 Dec 2026. The continuity grill (17 December 2026, ADR 0033) made five, not four, and declared the question Terra Chartarum's guiding question in `FRAMEWORK.md`. Still to do before publishing: the synthesis's answer to that question (C5, T061) and the `continuity` tags (T072). |
| C10 | Version metadata "v1, last reviewed 18 November" | reject | — | rejected | The live page has not changed since v1: the scale anchors, the *extra muros* / *absent* distinction and the comparison questions the second review praises were all in v1. The metadata is accurate; it changes only when v1.1 or v2 publishes. |

## Items

### A. Research integrity

- **A1 — Drobeta.** Review: correct 1972 to 1974. The essay is right (lines ~1960, 1967; Cluj-Napoca 1974 at ~1953, 1966).
- **A2 — Hereford** (~279–356; lens ~1689–1695). The essay states that the label DACIA sits in Scandinavia; the review cites Nacu's reading *Dacia hec et Rusia* over the Romanian area. Read every DACIA inscription and its position (Westrem, *The Hereford Map*, 2001; the Cathedral's digital map). If a Dacia label sits over the Carpathian–Danube area, Aula II's Find and the Hereford lens change (an argument change). Highest priority: it holds up a section.
- **A3 — Honterus** (~559, Nota ~568). "Hundreds of names, German foremost, with Hungarian and Romanian beneath." Review: 219 names, in German; the Romanian population mostly as generic *Blechisdörfer* / *Blechisfeld*; Saxon districts denser; Lazarus 1528 possibly the geometric base. Check *History of Cartography* vol. 3 (East-Central Europe) and Bartos-Elekes. If confirmed, the stela becomes a hierarchy of visibility.
- **A4 — Peripheral witnesses** (~1426, 1431, 1655, 1694). Dalorto/Dulcert 1325/30 and 1339, Pizigani 1367 and the Catalan Atlas 1375 show Transylvania (*Septem Castra*). The essay's "no surviving map *of itself*" holds (they are foreign-made). Add them inside the Hereford and Vesconte lens text as **peripheral witnesses** (the second review's term), not as stones or strata (spec 013 FR-007). Restate the hiatus as the absence of a surviving regional map tradition made inside the region, not of all cartographic evidence; the trench metaphor fits, since an excavation also holds isolated and imported deposits outside the main occupation.
- **A5 — Cantemir** (~783–856, 865–868, 1792). The review's "Peter the Great's cartography school" is doubtful; verify or drop. Separately, confirm in the literature the lineage from Cantacuzino's 1700 Wallachia. Soften "No instrument confirms it" to "no survey is documented".
- **A6 — Cantacuzino** (~691, 768). Collaborative authorship (Cantacuzino, Ioannis Komnenos, Chrysanthos Notaras); Greek and Latin; uses as diplomatic guide, European dissemination and Princely Academy teaching (Cruceru). Add once checked.
- **A7 — Charta** (~1076–1140). Name August von Fligely's survey (1855–1864; 112 + 3 sheets, Bartos-Elekes et al.); keep "commonly attributed" for Szathmári; show the coverage (Wallachia) beside "The country prints its own name across itself".
- **A8 — 1916–1989** (~1151–1228). The stela already names the three phases (*planuri directoare*, Soviet standards from 1951, Stereo 70 from 1973). Optional: label them in the stratum. Support "the false map at the kiosk" with one Romanian public-versus-classified comparison.
- **A9 — 1964 decree** (~1210, 1224, 1559). Add Decree 799 of 17 December 1964 (in force 1 January 1965); confirm the number of localities before keeping "hundreds".
- **A10 — Present survey** (~1235–1318). Qualify "one datum serves everyone" (Stereo 70 for the cadastre, ETRS89 through ROMPOS) and "vacat nearly extinct"; Sentinel-2's bands are 10, 20 and 60 m, and a five-day revisit is not cloud-free imagery. Develop the essay's own aside (a proprietary tile as *rasura*).

### B. Method

- **B1 — VACAT** (~45). The definition "deliberate blank" contradicts the essay's own uses (Vesconte's interior "simply not asked about"; Hereford's theological blank). Redefine as unrepresented space with a typed cause (ADR 0003 silence states); RASVRA only for demonstrated suppression, censorship, classification or distortion. Re-check every VACAT and RASVRA verdict. The second review's absence categories map onto the existing vocabulary, so no new list is made (Principle III, shared vocabularies): non-coverage → `outside_frame`; selection of subject or period → `outside_frame` or `non_request`; deliberate omission → `meaningful_silence`; not recorded in the copy → `non_survival`; suppression, censorship, classification, distortion → RASVRA, not VACAT. "Reconstructed" belongs to the pit cells' reading classes, not to absence.
- **B8 — Ortelius** (~680). RASVRA 4, "the Ottoman present struck from the frame". The *Parergon* is an atlas of antiquity: the contemporary principalities fall outside its chosen period, which is selection, not erasure. Move the reading to VACAT with cause `outside_frame` and re-score RASVRA (likely 0–1). The interpretive point (the map privileges an ancient world over the present one) stays in the prose. Apply the same test to the other 13 RASVRA verdicts above 0: the Josephine survey ("classified at birth", 4.5) passes; the Charta ("shared sparingly", 4) needs its restriction documented.
- **B2 — Percentages** (`src/essays/bespoke/SectionRadar.astro`). The value tables multiply by 100; show 0–5 in half-points as everywhere else.
- **B3 — Scores.** Scale anchors exist (~1972–1991) but define only 0 and 5. Add 2.5 for every Reading and Seal.
- **B4 — Two instruments** (~34–58). One worked example of the overlaps (Litterae/Nomina; Rasura and Vacat/Silentium; Ordinatio and Correctio/Mensura) and why museum and trench ask different questions.
- **B5 — Leiden** (~30). One line on which signs come from epigraphy and which are this project's extensions.
- **B6 — Why these thirteen?** Maps of the territory; maps carrying information about it; maps carrying its name only; carriers of an inherited tradition. Name the notable exclusions (Lazarus 1528, Dalorto, the Catalan Atlas, Münster, Schierendorf 1707, Ottoman sources).
- **B7 — Thesis** (~26). Keep the sentence and its voice; qualify the universal ("most maps…"). The review's rewritten thesis is not adopted.

### C. Reading experience

- **C1** — Two or three opening sentences: the Roman province, Dacia Aureliana, Dacia as Denmark, the three principalities, the modern state.
- **C2** — An English gloss beside each Latin term at first use.
- **C3** — An abstract of 100–150 words before the opening.
- **C4** — Explain the wall (square-root scale) and the trench (1 mm per year, top down); draw 1916–1989 as a band (about 11.0 to 3.7 cm).
- **C5** — A synthesis inside the final section, before the site notes.
- **C6** — Expandable detail for material repeated between wall and trench; keep both wings.
- **C7** — The Vesconte and Hereford strata are the only ones whose `<h3>` spans several lines with an `<em>` inside an `<li>`; put each on one line.
- **C8 — Collatio III ·CONTRA· IV** (~1403). The question should match what the comparison argues: why do two maps made within a decade of each other leave the same territory empty for different reasons?
- **C9 — Five continuities.** The essay moves between the persistence of the place (territorial), of the people (demographic), of the name (toponymic), of the map (cartographic) and of who rules (political) — `FRAMEWORK.md` rule 6 as extended by ADR 0033. Name the five once, in the opening (with C1), and use them in the synthesis (C5), which answers for Dacia the project's guiding question: *when a territory survives but its political identity, the names given to it and to its people, its boundaries and its maps change, what is preserved?* The essay evidences the name, the map and the passing of authority (its thesis), touches the place, and does not judge the people; the test pits already say so ("None of the three has anything to do with whether people kept living there"). Evidence for one sense is never offered for another (rule 6). The essay's recorded `question` is unchanged.
- **C10 — Version metadata.** Rejected: see the register.

## Deferred (not this revision)

Ottoman cartographic sources; the economics of map-making; map-makers' information networks; the social life of names in the test pits (CND-dependent, ADR 0002); platform power in today's mapping.

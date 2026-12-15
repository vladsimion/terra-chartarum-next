# Bias-audit sheet: Rösler 1871, ch. III, "Die Wohnsitze der Romänen im Mittelalter"

**Status: drafted by Claude (AI), 15 December 2026. Not scored.** Claude drew the sample, made the counts and proposed the scores, which are in italics, from the Internet Archive OCR. Under ADR 0027 a person scores the sheet. Until then no Source records a `bias_audit[]` entry for it. Under the symmetry rule, nothing from it is used until its pair has been scored the same way. It was drafted before the Phase 0 gate by the WP6 exception (`../romanian-emergence/romanian-emergence-review-and-plan.md` §6, "Sequencing").

| | |
|---|---|
| Text | Robert Roesler, *Romänische Studien: Untersuchungen zur älteren Geschichte Rumäniens* (Leipzig: Duncker & Humblot, 1871), ch. III, "Die Wohnsitze der Romänen im Mittelalter". Registry: `bibliography_entry-000063`, `source-000010`. |
| Copy | Internet Archive `romnischestudie00roesgoog` (Google scan). The OCR was read from `https://archive.org/stream/romnischestudie00roesgoog/romnischestudie00roesgoog_djvu.txt` on 15 Dec 2026. |
| Pages | Chapter pp. 65–145. Sample pp. 65–95. |
| Pair | `wp6-xenopol-1885-ii.md`, a direct reply to this book on the same question. Same rule; drafted the same day. |
| Scorer, date | Draft: Claude (AI), 15 Dec 2026. Not scored. |
| Sample | `tools/sample_claims.py roesler-1871-iii` splits the chapter mechanically into **689 sentences**. Every tenth sentence from index 0 was taken, giving 30 claims on **pp. 66–95**. Four were replaced by the next sentence that states a fact about the past. Index 0 is the chapter's announcement, so 7 was taken. Index 40 is a transition, so 41. Index 230 is a fragment, so 232. Index 260 introduces a quotation, so 262. Index 240 breaks off in the OCR, so it is read with 241, which finishes it. Superscript note markers were mostly lost in the OCR. A note on the same page is therefore listed as a candidate, not as an attached citation. |

## Context (0 none, 1 possible, 2 clear)

| Code | Score | Evidence |
|---|---|---|
| C1 Institution and country | *0, or 1 if his post is sourced* | The title page names no institution. The preface is signed "Wien, im Mai 1871". Rösler held a chair at Graz, but that is general knowledge and needs a source, such as a biographical dictionary, before it counts. Either way, a 2 needs a declared position by a state body, and none is shown. |
| C2 Funding and sponsorship | *0* | None is stated. The publisher is Duncker & Humblot, Leipzig. |
| C3 Date and setting | *1, or 2 if the preface counts* | Written within four years of the 1867 Compromise and amid the Romanian national movement. The preface (outside the sample) answers the reception of his earlier *Darstellung*, mentions "das geplante neue Dacische Reich", and calls opponents "Fanatiker". If the preface is read as part of the unit's setting, that supports 2. |

## Practice (0 to 3)

| Code | Score | Counts | Evidence (pages) |
|---|---|---|---|
| P1 Claims supported by citations | *not scored: candidates not followed* | A note on the same page offers a candidate for **22 of 30** claims (table below). **8 of 30** have none. Attachment is not confirmed, because the OCR lost the markers. | Recorded separately, not scored: **12 of 30** name their own evidence in the text (claims 4, 15, 16, 17, 21, 22, 23, 25, 26, 27, 28, 29). Examples: Lactantius p. 69; the Anonymus on Menumorout p. 79; Nestor pp. 80–81; Kadlubek p. 87; the Stănești charter of 1114 and its facsimile pp. 92–93. |
| P2 Use of primary sources | *not scored* | Proposed tiers for the candidates: **A 2**, **D 14**, **E 3**, **G 7**. Some claims have more than one. | Most candidates are ancient or medieval narratives: Lactantius, the Anonymus Valesianus, Priscus, Ammianus, Jordanes, Theophylact, *De administrando imperio*, Nestor, Kinnamos, Cedrenus, Zonaras, the Annals of Fulda. Tier A is limited to the Stănești charter, through Cipariu. |
| P3 Engagement with opposing scholarship | *2* | **List, fixed before scoring:** (1) Petru Maior, *Istoria pentru începutul românilor în Dacia* (1812); (2) Gheorghe Șincai, *Hronica românilor* (ed. 1853); (3) Mihail Kogălniceanu, *Histoire de la Dacie* (1854); (4) A. T. Laurian, *Istoria Romaniloru*; (5) Andrei Șaguna, *Istoria bisericei ortodocse răsăritene* (1860); (6) Timotei Cipariu. | Maior is engaged with evidence on the Moesian settlement (p. 68). Șincai and Kogălniceanu are dismissed together in a note as "überspannter Patriotismus und Kritiklosigkeit", without argument. Laurian is cited in a note (p. 70). Șaguna and Cipariu are engaged with evidence on the conversion and the Stănești charter (pp. 89–93); Rösler checked Cipariu's reading against the facsimile with Miklosich. Engagement with the strongest arguments, but uneven, which supports 2. |
| P4 Tone | *2* | About **10** loaded terms in **8,283** words (pp. 65–95), about 1.2 per 1,000. National "we": **no**. The "wir" of claim 1 is the scholarly "we". | Heftigkeit p. 65; "kühn behauptete" p. 66; "geeifert" and "Tendenzmotiven" p. 68; "rohe Walten" p. 74; "wildesten türkischen Stämme" p. 73; the Slavs generalised as a group p. 75; "heidnischen Räuber ein Gräuel" p. 77; on the Anonymus, "Wahrheitsliebe sehr gering, Tendenz unverkennbar" p. 79; "Geschmacklosigkeit" (of Kadlubek) p. 87. A rate below 2 per 1,000 gives 2. A 3 also needs contested terms named as contested, and the sample does not do that. The sharpest language, "Fanatiker", is in the preface. |

## Notes

These are questions for the author. The first four apply to all the WP6 drafts.
1. **Claims about scholarship.** Sentences about earlier writers and their methods (claims 21, 25, 27, 28) were accepted as statements of fact about the past. The rubric says "a fact about the past" and does not settle this case. Confirm or exclude.
2. **Lost note markers.** The OCR drops most superscripts, so which note belongs to which claim must be checked on the page images before P1 is scored.
3. **P4 may not separate the texts.** Rösler, Xenopol and Sulzer all fall between 0.7 and 1.2 loaded terms per 1,000 words, and each gets 2. Only Maior's short reply to Sulzer (about 7 per 1,000) separates. In each, the most loaded language is in the preface or the notes, outside the sample. The author may want the rate band narrowed, or the notes counted.
4. **Context from outside the unit.** C1 here rests on a fact that the book does not state, and C3 on its preface. The rubric should say whether the scorer may draw on sources outside the text, and how they are cited.
5. **Pairing.** Xenopol 1885 replies to this book point by point, so the two make a natural symmetry pair. The pair's unit (ch. II, on the evacuation) covers the 3rd–4th-century part of this chapter's sample. The comparison is closest on pp. 65–72.

## Candidate citations (prepared 15 December 2026)

For each claim, the table names the source the chapter offers for it: a note on the same page, or the evidence named in the text. **None has been followed.** The tier is a proposal, for P2.

| # | Index | p. | Claim (short) | Candidate | Tier |
|---|---|---|---|---|---|
| 1 | 7 | 66 | No history of the Romanians north of the Danube from the 3rd to the 13th century | none | – |
| 2 | 10 | 66 | The abandonment sacrificed Dacia's whole Roman culture; for a millennium it was nomads' pasture | none | – |
| 3 | 20 | 68 | Before the Carpi and Sarmatians were settled, the Moesian provinces had room for some tens of thousands of Dacian colonists | Maior 1812 (engaged in a note) | G |
| 4 | 30 | 69 | Lactantius's attack is more rhetoric than logic: Maximian's mother fled Dacia before the barbarians | Lactantius, *De mortibus persecutorum* 9 (note) | D |
| 5 | 41 | 70 | The administrative terms of the late 3rd century lasted until the Slavs and Bulgars took the Dacian lands | Laurian, *Istoria Romaniloru* (note, p. 70); point not confirmed | G |
| 6 | 50 | 71 | Two years later [334] Constantine received Sarmatians driven out by their slaves | Anonymus Valesianus, ed. p. 661 (note 5, attached to the next sentence) | D |
| 7 | 60 | 72 | The Goths came to the Danube under Alavivus and Fritigern and negotiated their admission | Ammianus 27.4 and Priscus p. 213 (notes on the page, not visibly attached) | D |
| 8 | 70 | 73 | Dacia took a new name: Gepidia | Jordanes, *Getica* 50; Ravenna Cosmographer (note) | D, E |
| 9 | 80 | 74 | The new settlement was densest near the Danube | none | – |
| 10 | 90 | 75 | From c. 590 the Slavs of Hungary were subject to the Avars; those of Moldavia and Wallachia stayed free but served the Chagan | Theophylact 8.3 (note on p. 76) | D |
| 11 | 100 | 76 | The subject Slavs took the conquerors' name, as in Russia and with the Lombards | none | – |
| 12 | 110 | 77 | From Charlemagne the Franks bordered the Bulgars on the lower Sava; Frankochorion | none | – |
| 13 | 120 | 78 | Byzantium's old policy of beating one enemy with another worked again | none | – |
| 14 | 130 | 78 | West of Dorostolum a four-day waste separated Pechenegs from Hungarians, whose land began at the Jiu | *De administrando imperio* c. 40 (marker) | D |
| 15 | 140 | 79 | The Anonymus makes Menumorout a vassal of the Greek emperor | the Anonymus, *Gesta Hungarorum* (named) | E |
| 16 | 150 | 80 | Nestor's *Wlachen* are the Franks of the Carolingian empire | Nestor, ed. Miklosich; Büdinger; Frähn and Krug (notes) | D, G |
| 17 | 160 | 81 | Nestor gave expression to this tradition | Nestor, ed. Schlözer p. 66 (note 2) | D |
| 18 | 170 | 82 | The Magyars resented Byzantium's attempt to turn them against the Pechenegs | *De administrando imperio* c. 8 (note 3) | D |
| 19 | 180 | 83 | Magyar settlements spread; Turda (1075) and the see of Alba among the earliest | none on the page | – |
| 20 | 190 | 85 | Emperor Manuel led Romanians against the Hungarians, the first such battle | Kinnamos 6, p. 260 (note) | D |
| 21 | 200 | 85 | Thunmann believed he had found mentions of Moldavian Romanians in 1096, 1145 and 1182 | Thunmann 1774 (marker) | G |
| 22 | 210 | 86 | Tibiscus names the Timiș, not the Tisza, so the derivation fails | Ptolemy (note 3) | D |
| 23 | 220 | 87 | Kadłubek gave the peoples Poland dealt with arbitrary learned names | Kadłubek (named) | D |
| 24 | 232 | 88 | The Visigoths did not know Christianity before Ulfila | none on the page | – |
| 25 | 240–241 | 89 | As Șaguna notes, no writer of the time mentions the Vlachs' conversion | Șaguna, *Istoria bisericei* 2, p. 59 (marker °, note 5) | G |
| 26 | 250 | 90 | In this letter Chrysostom commends the late Gothic bishop Unilas | Chrysostom, *Opera* 3, pp. 600–601; Șaguna p. 61 (notes) | D, G |
| 27 | 262 | 92 | Cipariu found that the Stănești monastery existed in 1114 | Kukuljević 1857; Cipariu, *Archivu* 1868 p. 311 (notes) | A (via G) |
| 28 | 270 | 93 | The facsimile makes the date's reading uncertain | the facsimile; Miklosich (personal communication) | A |
| 29 | 280 | 94 | The Annals of Fulda name John of Venice among the priests in Moravia | *Annales Fuldenses* a. 874 (note 3) | D |
| 30 | 290 | 95 | Gyula sought freedom for Christian captives among the Hungarians | Cedrenus 2, p. 636; Zonaras 2, p. 132 (note) | E |

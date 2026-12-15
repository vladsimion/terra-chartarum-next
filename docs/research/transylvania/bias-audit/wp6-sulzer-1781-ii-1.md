# Bias-audit sheet: Sulzer 1781, vol. II, "Von dem Ursprunge der walachischen Nation"

**Status: drafted by Claude (AI) on 15 December 2026. Not scored.** Claude drew the sample, made the counts and proposed the scores from the Internet Archive OCR. The proposed scores are in italics. Under ADR 0027 the sheet is scored by a person, and until then no Source records a `bias_audit[]` entry for it. Under the symmetry rule nothing from it is used until its pair has been scored the same way. It was drafted before the Phase 0 gate under the WP6 exception (`../romanian-emergence/romanian-emergence-review-and-plan.md` §6, "Sequencing").

| | |
|---|---|
| Text | Franz Joseph Sulzer, *Geschichte des transalpinischen Daciens*, vol. II (Vienna: Gräffer, 1781), Hauptstück I, Abschnitt 1, "Von dem Ursprunge der walachischen Nation" (§ 104 ff.; the OCR's running heads read "1. Hauptstück"). The title page describes the author as "k. k. Hauptmann und Auditor". Registry: `bibliography_entry-000064`, `source-000011`. |
| Copy | Internet Archive `10787118bsb`, a Bayerische Staatsbibliothek scan; its title page reads "Zweeter Band … 1781". The OCR was read on 15 Dec 2026 from `https://archive.org/stream/10787118bsb/10787118bsb_djvu.txt`. The Google scan of the same volume (`geschichtedestr00sulzgoog`) has worse OCR and was not used. |
| Pages | Section pp. 3–63, which is also the sample |
| Pair | `wp6-maior-1812-x.md`: Maior, *Istoria pentru începutul românilor în Dachia* (1812), ch. X, the Transylvanian School's direct reply to this book. Drafted the same day, by the same rule. |
| Scorer, date | Draft: Claude (AI), 15 Dec 2026. Not scored. |
| Sample | `tools/sample_claims.py sulzer-1781-ii-ii-1` splits the section mechanically into **276 sentences**. The unit has fewer than 300 sentences, so the step is 276 ÷ 30 rounded down, which is **9** (rubric amended 15 Dec 2026). Every ninth sentence from index 0, up to 30, gives indexes 0–261. Eleven were replaced by the next sentence that states a fact about the past: 0→1, 9→10 (heading and announcement), 27→29 and 54→55 (note text run into the body), 45→46 and 171→173 (questions), 72→78 (a Latin quotation and a garbled line), 117→121 (method), 135→136 (a numeral), 162→163 (a hedge) and 225→226 (a summary of the argument). The first draw, every tenth sentence (28 claims), was replaced on 15 Dec 2026. **Pages are approximate.** The OCR double-spaces every line and loses many running heads, so a sentence is often given a range such as "12–15". Notes marked "(a)" are cut, but other note text and the printer's catchwords run into the body. The tool's unit name keeps the "ii-ii-1" label it was first given. |

## Context (0 none, 1 possible, 2 clear)

| Code | Score | Evidence |
|---|---|---|
| C1 Institution and country | *1* | The author was an officer and military judge of the Habsburg army, as the title page states. He wrote as a servant of the crown whose policy towards the Vlachs of Transylvania was then in question. A 2 would need evidence that the book was commissioned or sanctioned by a state body. None is shown. |
| C2 Funding and sponsorship | *0* | None is stated beyond the publisher. The list of subscribers was not checked. |
| C3 Date and setting | *1* | The book was written during the dispute over the Vlachs' standing as a nation in Transylvania. Claim 5, on the estates' national pride and their resistance to the sovereign's reforms, shows the setting inside the sample. A 2 would need the text to present itself as an intervention in that dispute. The section argues a thesis but does not say it is written for a political end. |

## Practice (0 to 3)

| Code | Score | Counts | Evidence (pages) |
|---|---|---|---|
| P1 Claims supported by citations | *not scored: candidates not followed* | **11 of 30** claims name a candidate in the sentence or by a note marker (table below). **19 of 30** name none in the OCR. Notes not marked "(a)" could not be separated, so the second figure may be high. | Recorded separately, not scored: **11 of 30** name their own evidence in the text (claims 3, 7, 11, 12, 13, 15, 16, 21, 24, 25, 29). These include Kinnamos, the charter of 1247, a chronicle quoted, self-names and words compared, and one claim resting on the author's own experience (29). |
| P2 Use of primary sources | *not scored* | Proposed tiers for the candidates: **A 1**, **C 3**, **D 2**, **E 2**, **G 4**. Some claims have more than one. | A single document (the 1247 charter) and three claims resting on words or names. The rest is chronicle and the scholarship of his day (Thunmann, Pray, Schlözer). Autopsy is not a tier (see Notes). |
| P3 Engagement with opposing scholarship | *2* | **List, fixed before scoring:** (1) Johann Thunmann, *Untersuchungen über die Geschichte der östlichen europäischen Völker* (1774); (2) Dimitrie Cantemir, *Descriptio Moldaviae*; (3) Antonio Bonfini, *Rerum Hungaricarum decades*; (4) György Pray, *Dissertationes historico-criticae* (1774) | In the section Thunmann is named 26 times. He is engaged at length, quoted and answered point by point, though often with ridicule ("Ungereimtheit"). Pray is named 10 times and used as a source more than opposed. Bonfini, the source of the Roman-descent tradition, is named once. Cantemir is not named. The strongest opposing work is engaged and the others are not, so 2. |
| P4 Tone | *2* | About **10** loaded terms in about **13,700** words, about 0.7 per 1,000. National "we": **no**. | The terms: "Ungereimtheit" (of Thunmann's thesis); "menschenscheuer Hirten"; "Einbildung!"; the Roman colonists as a "Geraffel von einem Gesinde"; the language "verdorben"; "teutschen Phlegma"; "böse Folgen des Nationalstolzes"; Slav women who "radebrechen" and are "lüstern"; Gretschan "einfältig". There is also a passage on "Nationalstolz aufgeblasen … Eigennutz", but it is about the ruling estates resisting the sovereign's reforms, not about the Vlachs. A rate below 2 per 1,000 gives 2. Some of the terms describe the Vlachs or their supposed forebears as a group, which the rate does not weigh (see Notes). |

## Notes

1. **Weight of group terms.** P4 counts loaded terms per 1,000 words. It does not distinguish a term aimed at a scholar from one aimed at a people. Here several are aimed at the people whose origin is in question, and the score is the same as for the other two drafts. The author may want P4 to record the target of each term.
2. **Autopsy.** Claim 29 rests on the author's own experience, as does the travel passage just outside the sample (index 30). The evidence tiers do not provide for this. It is closest to D (contemporary narrative) about his own time.
3. **OCR quality.** The page attributions are ranges, and notes outside "(a)" markers run into the text. Before scoring, the claims should be checked against the page images (BSB or Internet Archive) and the page numbers corrected.
4. **Section number.** The OCR's start of the section shows § 104. Check this against the page image.
5. **Pair.** Maior 1812, ch. X, was drafted on 15 Dec 2026 from the Library of Congress page images. It is far shorter than this section (45 sentences against 276), and half of its sampled claims are about Sulzer himself. See its Notes.

## Candidate citations (prepared 15 December 2026)

**None has been followed.** A dash means the sentence names no source and no note marker survives in the OCR. The tier is a proposal, for P2.

| # | Index | p. | Claim (short) | Candidate | Tier |
|---|---|---|---|---|---|
| 1 | 1 | 3–5 | The Vlach nation now has little say in its own country, yet must be counted its first people (one word lost in the OCR) | none | – |
| 2 | 10 | 4–6 | Thunmann and those who agree: were not all Roman colonists removed at the end of the 3rd century? | Thunmann 1774 (named) | G |
| 3 | 18 | 8 | Kinnamos: in 1164 Manuel Komnenos had his son-in-law Alexios incite the Vlachs north of the Danube against Hungary | Kinnamos (named) | D |
| 4 | 29 | 11–14 | A people that now outnumbers all the others in Transylvania together is imagined against history to have survived | none | – |
| 5 | 36 | 11–14 | Puffed up with national pride, the estates resist the sovereign's reforms out of self-interest | none (the author's own time) | – |
| 6 | 46 | 16 | Maramureș and the Banat long had a Slav-Vlach constitution; Făgăraș is still called Țara Oltului | none | – |
| 7 | 55 | 17–18 | Baronius, or Wadding, records two Minorite missionaries martyred at Siret in 1378 | Baronius; Wadding, *Annales Minorum* (named) | E |
| 8 | 63 | 19 | Vlach was not spoken in Dacia before the 10th century | none | – |
| 9 | 78 | 22–24 | The Vlachs' campaigns through Cumania into Poland and Hungary are granted, even asserted | none in the sentence (Kadłubek is discussed in the note before) | – |
| 10 | 81 | 25–26 | Kuthen would not have tolerated a Vlach prince in Cumania; now he had to yield to the Tatars | none | – |
| 11 | 90 | 25–26 | Béla's charter of 1247 to the Hospitallers names two Vlach rulers | the diploma of 1247 (named) | A |
| 12 | 99 | 28 | The chronicle: they crossed the Danube and settled at the tower of Severin | the Wallachian chronicle (*Letopiseț*), quoted | E |
| 13 | 108 | 29 | This narrative bears the plain stamp of truth, if the Romans meant are those south of the Danube | Pray, *Dissertationes* §3 n. 8 (named) | G |
| 14 | 121 | 34–35 | Aromanians make up over half of Thrace's people and three-quarters of Macedonia's and Thessaly's | none | – |
| 15 | 126 | 34–35 | They call themselves Rummoje or Rumunje | the names (named) | C |
| 16 | 136 | 34–35 | Forms such as *sânge*, *întreg* are pronounced so, not in the Greek manner | the words; Thunmann pp. 181–239 (reference run into the text) | C, G |
| 17 | 144 | 37 | So it went in Spain, Gaul and wherever the Romans ruled long | none | – |
| 18 | 153 | 38 | They speak the same language as their brothers north of the Danube, more mixed with Greek | none named in the sentence (Thunmann's wording, quoted earlier) | – |
| 19 | 163 | 40–42 | Remaking a language takes more than the century and a half of Roman rule in Dacia | none | – |
| 20 | 173 | 41–43 | This suffices to show that the Vlach language did not arise in Dacia | none | – |
| 21 | 180 | 41–43 | Thunmann, in his notes on Schlözer, links the Vlachs to the 7th century | Thunmann, quoted from his notes on Schlözer | G |
| 22 | 189 | 45 | The Bulgars' customs, way of life and constitution were, like the old Hungarians', mostly Turkic | none | – |
| 23 | 198 | 47 | Vlach was current among the Bulgars, and Vlachs always lived among them | none | – |
| 24 | 207 | 49 | Per Ovid, one Flaccus commanded in Scythia Minor a thousand years before the name Vlach appears | Ovid (named, quoted) | D |
| 25 | 216 | 50–53 | The name *Rumuni* by which the Vlachs called themselves passed to the Greeks as *Romaioi* | the names (named) | C |
| 26 | 226 | 50–53 | The Vlachs are no Asiatics, nor a Hungarian or Bulgar people | none | – |
| 27 | 234 | 55–56 | Under Justinian II, before 688, many Slavs lived at Thessalonica and in the Strymon province | none | – |
| 28 | 243 | 55–56 | Germans and others keep Bacchanalia as the Vlachs do, without claiming Roman descent | none | – |
| 29 | 252 | 59–61 | They hate the stranger without knowing why | the author's own experience (stated in the next sentence) | – |
| 30 | 261 | 59–61 | Such peoples seldom or never took up the customs and language of the lands they settled | none | – |

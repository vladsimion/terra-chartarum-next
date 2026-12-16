# Bias-audit sheet: Sulzer 1781, vol. II, "Von dem Ursprunge der walachischen Nation"

**Status: drafted by Claude (AI) on 15 December 2026; notes attached by their markers and 11 of 14 candidate citations followed online by Claude, 16 December 2026. Not scored.** Claude drew the sample, made the counts and proposed the scores from the Internet Archive OCR. The proposed scores are in italics. Under ADR 0027 the sheet is scored by a person, and until then no Source records a `bias_audit[]` entry for it. Under the symmetry rule nothing from it is used until its pair has been scored the same way. It was drafted before the Phase 0 gate under the WP6 exception (`../romanian-emergence/romanian-emergence-review-and-plan.md` §6, "Sequencing").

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
| P1 Claims supported by citations | *1 (proposed, 16 Dec 2026)* | Read by their lettered markers (below), **14 of 30** claims have a candidate and **16** have none (one of them, #29, rests on the author's experience). 11 of the 14 followed: **9 of 30** (30%) so far, at most 13 (43%), so the band holds. | Recorded separately, not scored: **11 of 30** name their own evidence in the text (claims 3, 7, 11, 12, 13, 15, 16, 21, 24, 25, 29). These include Kinnamos, the charter of 1247, a chronicle quoted, self-names and words compared, and one claim resting on the author's own experience (29). |
| P2 Use of primary sources | *0, or 1 (proposed, 16 Dec 2026)* | First proposed tiers: **A 1**, **C 3**, **D 2**, **E 2**, **G 4**. Of the 9 counted for P1, **2** reach A–F (22%): Kinnamos, Choniates and Ovid. The other 7 are Thunmann (G). | A single document (the 1247 charter) and three claims resting on words or names. The rest is chronicle and the scholarship of his day (Thunmann, Pray, Schlözer). Autopsy is not a tier (see Notes). |
| P3 Engagement with opposing scholarship | *2* | **List, fixed before scoring:** (1) Johann Thunmann, *Untersuchungen über die Geschichte der östlichen europäischen Völker* (1774); (2) Dimitrie Cantemir, *Descriptio Moldaviae*; (3) Antonio Bonfini, *Rerum Hungaricarum decades*; (4) György Pray, *Dissertationes historico-criticae* (1774) | In the section Thunmann is named 26 times. He is engaged at length, quoted and answered point by point, though often with ridicule ("Ungereimtheit"). Pray is named 10 times and used as a source more than opposed. Bonfini, the source of the Roman-descent tradition, is named once. Cantemir is not named. The strongest opposing work is engaged and the others are not, so 2. |
| P4 Tone | *2* | About **10** loaded terms in about **13,700** words, about 0.7 per 1,000. National "we": **no**. | The terms: "Ungereimtheit" (of Thunmann's thesis); "menschenscheuer Hirten"; "Einbildung!"; the Roman colonists as a "Geraffel von einem Gesinde"; the language "verdorben"; "teutschen Phlegma"; "böse Folgen des Nationalstolzes"; Slav women who "radebrechen" and are "lüstern"; Gretschan "einfältig". There is also a passage on "Nationalstolz aufgeblasen … Eigennutz", but it is about the ruling estates resisting the sovereign's reforms, not about the Vlachs. A rate below 2 per 1,000 gives 2. Some of the terms describe the Vlachs or their supposed forebears as a group, which the rate does not weigh (see Notes). |

## Notes

1. **Weight of group terms.** P4 counts loaded terms per 1,000 words. It does not distinguish a term aimed at a scholar from one aimed at a people. Here several are aimed at the people whose origin is in question, and the score is the same as for the other two drafts. The author may want P4 to record the target of each term.
2. **Autopsy.** Claim 29 rests on the author's own experience, as does the travel passage just outside the sample (index 30). The evidence tiers do not provide for this. It is closest to D (contemporary narrative) about his own time.
3. **OCR quality.** The page attributions are ranges, and notes outside "(a)" markers run into the text. Before scoring, the claims should be checked against the page images (BSB or Internet Archive) and the page numbers corrected.
4. **Section number.** The OCR's start of the section shows § 104. Check this against the page image.
5. **Pair.** Maior 1812, ch. X, was drafted on 15 Dec 2026 from the Library of Congress page images. It is far shorter than this section (45 sentences against 276), and half of its sampled claims are about Sulzer himself. See its Notes.

## Candidate citations (prepared 15 December 2026)

**None had been followed when this table was drafted; it is kept as first drafted.** The two sections after it correct the attachments and give what the sources say. A dash means the sentence names no source and no note marker survives in the OCR. The tier is a proposal, for P2.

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

## Notes attached by their markers (16 December 2026, drafted by AI)

Sulzer's notes are lettered, (a) to (z) and again from (a), and the OCR keeps most markers in the body: `(b)`, `(e)`, `(u)`, `(y)`, sometimes misread as `(N)`, `CI)` or `(2)`. Each is matched to the note of the same letter at the foot of the page. Claude (AI) read them on 16 December 2026 from `10787118bsb` with the OCR's blank lines removed, by the rule used on the Rösler and Xenopol sheets: a note on a neighbouring sentence of the same passage that gives the claim's ground counts as the claim's candidate; a note on a different statement does not. Many of the 15 December "none" entries were notes the sampling tool had cut; the table below supersedes them. The scorer confirms the markers on the page images.

| # | p. | Where the note's marker sits | Effect on the candidate |
|---|---|---|---|
| 2 | 7 | Note (b) is on the same sentence: Thunmann, *Untersuchungen über die alte Geschichte einiger nordischen Völker* (1772), quoted: Aurelian "im Jahr 272 alle Einwohner über die Donau nach Mösien brachte" | candidate is **Thunmann 1772**, not 1774 |
| 3 | 8–9 | Note (e) is on the claim: Kinnamos, book 5, p. 152, and Stritter. The note adds: "Der Text sagt aber nur: aus Oertern, die dem schwarzen Meer nahe lagen" | attached |
| 7 | 17 | The marker after "Baronius" (OCR `(N)`) leads to note (l): "Cleric. Jarosl. in Catal. SS. fol. 26. & 210". Baronius *ad a.* 1370 is note (m), on the next paragraph (the bishoprics) | candidate is **Clericus Jaroslaviensis**, with Baronius and Wadding named in the text |
| 9 | 22 | Note (a) (Thunmann p. 352, citing Kadłubek, Anna Komnene and Kinnamos) is on the sentence before, a different point | **no candidate** |
| 11 | 26 | Note (u) is on the claim: Pray, *Dissertationes* 7, p. 134 ff., where the charter is printed; the text quotes its clauses | attached |
| 12 | 27–28 | The chronicle is quoted. Note (x) is on the sentence that introduces it | the chronicle, **quoted in the text** |
| 13 | 28–29 | The Pray note (w) is on the sentence before, on Laurentius, first ban of Severin, in 1249 | **no candidate** |
| 14, 15 | 34 | Both sit inside a quotation from Thunmann that closes "So weit Thunman nach der Wahrheit. (y)"; note (y) is "Cit. l. S. 174" | candidate is **Thunmann 1774 p. 174** |
| 16 | 35–36 | Note (z), Thunmann's word list "S. 181. bis 239.", is on the sentence before, which introduces the words. The pronunciation is Sulzer's correction of it | candidate stands |
| 17 | 36–37 | Inside a quotation from Thunmann, note (a): "Cit. l. S. 338", continued "auf der andern Seite" | candidate is **Thunmann 1774 pp. 338–339** |
| 18 | 38 | No marker. The next sentence begins "Dies räumt ja Thunman …", and the same words were quoted from his p. 174 on p. 7 (note d) | candidate is **Thunmann p. 174**, attached to the next sentence |
| 21 | 42–43 | Thunmann's notes on Schlözer are quoted, with note (e) | candidate stands; it is Thunmann 1772 (the *Anmerkungen über die allgemeine nordische Geschichte* are printed in it) |
| 22 | 45 | "An einem andern Orte beweiset Thunman …": the claim reports Thunmann's argument | Thunmann, **named in the text** |
| 23 | 47 | Note (l), on the same sentence: "Barbaros Haemi montis accolas, quos olim Mysios, nunc Vlachos vocant: Nicet. Choniates L. I. p. 194" | candidate is **Choniates** |
| 24 | 49 | Note (m) is on the quoted verses of Ovid | attached |

No marker sits on claims #1, #4, #5, #6, #8, #10, #19, #20, #25, #26, #27, #28 or #30. The Benkö note near #6 is on the next sentence, a different point. #29 rests on the author's experience, stated in the next sentence; that is not a citation.

**Result:** 14 claims have a candidate: #2, #3, #7, #11, #12, #14–18, #21–24. #13 loses Pray, and #14, #17, #18, #22 and #23 gain one. **16 of 30** have none. Seven of the 14 are Thunmann, whom Sulzer quotes and adopts.

## Candidates followed online (16 December 2026, drafted by AI)

Eleven of the 14 could be read on the Internet Archive. Each verdict is Claude's (AI) reading, for the scorer to confirm on the same pages. A verdict counts toward P1 only once the scorer confirms it. Where Sulzer quotes Thunmann, the verdict says whether Thunmann's page says what Sulzer reports.

| # | Claim (short) | Source read, and what it says | Verdict |
|---|---|---|---|
| 2 | Were not all Roman colonists removed at the end of the 3rd century? History says so, and Thunmann concedes it | Thunmann 1772 (`10452657bsb`), p. 172, in his notes on Schlözer: "doch blieben die Römer noch immer Herren desselben, bis endlich Kaiser Aurelian im Jahr 272. alle Einwohner über die Donau nach Mösien brachte" | **supports**, as to Thunmann's concession |
| 3 | Kinnamos: in 1164 Manuel had his son-in-law Alexios incite the Vlachs north of the Danube against Hungary | Kinnamos VI.3 (ed. Meineke, Bonn 1836, p. 260, Du Cange's Latin): Manuel sent Alexios, "cui desponderat filiam", to the Danube as a feint, and Leo Vatatzes "cum exercitu … maxime vero Valachorum ingenti multitudine … ex locis Ponto Euxino vicinis" into Hungary | **supports in part**: Vlachs in Manuel's attack on Hungary yes. Vatatzes led them, not Alexios, and the text places them near the Black Sea, not north of the Danube, as Sulzer's own note concedes |
| 14 | Aromanians make up over half of Thrace's people and three-quarters of Macedonia's and Thessaly's | Thunmann 1774 p. 174 (`10408785bsb`): "Sie sollen über die Hälfte der Einwohner in Thracien, und über drei Viertheile der Bewohner Macedoniens und Thessaliens ausmachen" | **supports**, as Thunmann's report; it is hearsay there too ("sollen") |
| 15 | They call themselves Rummoje or Rumunje | Thunmann 1774 p. 174: "Sie nennen sich selbst Rumanje oder Rumunje" | **supports** (Thunmann prints *Rumanje*, Sulzer *Rummoje*) |
| 16 | Forms such as *sânge*, *întreg* are pronounced so, not in the Greek manner | Thunmann 1774 pp. 181–239, the Aromanian word list | **not settled**: the list is printed in Greek letters, which the OCR does not render. The scorer checks *Santze* and *Ntregku* on the page images |
| 17 | So it went in Spain, Gaul and wherever the Romans ruled long | Thunmann 1774 p. 339: the common people never spoke Latin purely, "So that man auch in Gallien, in [Spanien] … überall, wo die Römer lange herrschten" | **supports** |
| 18 | They speak the same language as their brothers north of the Danube, more mixed with Greek | Thunmann 1774 p. 174: "Sie reden eben dieselbe Sprache, als ihre Brüder diesseits der Donau, nur ist sie mit Griechischen Wörtern stärker vermischt" | **supports** |
| 21 | Thunmann, in his notes on Schlözer, links the Vlachs to the 7th century | Thunmann 1772 p. 164: "Diese Bulgaren, mit denen die Wallachen um diese Zeit zuverläßig verbunden waren, kommen häufig … unter dem Namen Wlachen oder Wallachen vor, und ich zweifle im geringsten nicht, daß sie die Wolochen des Nestors sind" | **supports** |
| 22 | The Bulgars' customs, way of life and constitution were, like the old Hungarians', mostly Turkic | Thunmann 1774 p. 36: "Ihre Sitten und Gebräuche, so viel als man sie kennt, ihre Lebensart und ihre ganze Verfassung, waren, so wie bei den alten Ungern, mehrentheils [türkisch]" | **supports**, as Thunmann's |
| 23 | Vlach was current among the Bulgars, Vlachs always lived among them, and they are called Mysians | Choniates, Isaac Angelos book I (Bonn 1835, `nicetaechoniata01chongoog`, a few pages after p. 476): τοὺς κατὰ τὸν Αἷμον τὸ ὄρος βαρβάρους, οἳ Μυσοὶ πρότερον ὠνομάζοντο, νυνὶ δὲ Βλάχοι κικλήσκονται | **supports in part**: the name yes. The language and the long cohabitation are not in the passage |
| 24 | Per Ovid, one Flaccus commanded in Scythia Minor a thousand years before the name Vlach appears | Ovid, *Ex Ponto* IV.9.75–76 (Augsburg ed. 1757, `11265500bsb`): "Praefuit his, Graecine, locis modo Flaccus; et illo / Ripa ferox Istri sub duce tuta fuit" | **supports**; the thousand years is Sulzer's reckoning |

**Not followed (3):** #7 Clericus Jaroslaviensis, Baronius and Wadding; #11 the charter of 1247 in Pray's *Dissertationes* (Pray's book and Fejér's volume of that year were not found on the Internet Archive); #12 the Wallachian chronicle, which Sulzer read in manuscript.

**Running count:**
- 11 of the 14 candidates followed: 8 support (#2, #14, #15, #17, #18, #21, #22, #24), 2 support in part (#3, #23), 1 not settled (#16).
- 3 not followed; 16 claims have no candidate.

**What the counts allow, before the scorer confirms.** Under the partial-support rule the 11 give **9 of 30** (30%). The three unfollowed and #16 can add at most 4, giving 13 of 30 (43%). Either way P1 falls in the 25–49% band: *proposed P1 = 1*. For P2, the counted citations reaching A–F are Kinnamos (#3, D, half), Choniates (#23, D, half) and Ovid (#24, D): 2 of 9 (22%), which gives 0. If the unfollowed charter (A), chronicle (E) and Baronius (E) all supported in full, 5 of 12 (42%), which gives 1. *Proposed P2: 0, or 1*.

**Side findings, for P3 and the Notes:**
1. **The opponent as authority.** Seven of the 14 candidates are Thunmann, and six of the eight full supports are claims Sulzer takes from him ("So weit Thunman nach der Wahrheit", p. 34). The P3 list names Thunmann as the opposing work. Sulzer engages him, but on the Aromanians and the Bulgars he adopts him, and the P1 support he gets is Thunmann's. The scorer may want to note this beside P3.
2. **Two Thunmann books.** #2 and #21 cite Thunmann 1772 (*Untersuchungen über die alte Geschichte einiger nordischen Völker*, with his notes on Schlözer), not the 1774 book on the eastern peoples. Sulzer sets the two against each other on p. 7. The P3 list names only 1774.
3. **Kinnamos (#3).** Sulzer's note admits the text says only "places near the Black Sea", yet the claim puts the Vlachs north of the Danube, under Alexios. Rösler's claim #20 rests on the same chapter, and was also found to be supported only in part. The scorer may want to read Kinnamos VI.3 once for all three sheets.
4. **Baronius (#7).** The marker after Baronius leads to a note citing a Polish catalogue of saints, not Baronius. The Baronius reference (*ad a.* 1370) sits on the next paragraph. The 1340/1378 dates and the two Minorites were not checked.

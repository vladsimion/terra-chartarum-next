# Bias-audit sheet: Rösler 1871, ch. III, "Die Wohnsitze der Romänen im Mittelalter"

**Status: drafted by Claude (AI), 15 December 2026; 14 of 19 candidate citations followed online by Claude, 16 December 2026. Not scored.** Claude drew the sample, made the counts and proposed the scores, which are in italics, from the Internet Archive OCR. Under ADR 0027 a person scores the sheet. Until then no Source records a `bias_audit[]` entry for it. Under the symmetry rule, nothing from it is used until its pair has been scored the same way. It was drafted before the Phase 0 gate by the WP6 exception (`../romanian-emergence/romanian-emergence-review-and-plan.md` §6, "Sequencing").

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
| P1 Claims supported by citations | *1 (proposed 16 Dec 2026; the band holds whatever the 6 open claims show)* | Read by marker (16 Dec 2026), **19 of 30** claims have a candidate and **11 of 30** have none. 14 followed: 5 support, 7 in part, 1 not shown, 1 not settled. **8.5 of 30** (28%) so far, at most 14.5 (48%). See "Candidates followed online". | Recorded separately, not scored: **12 of 30** name their own evidence in the text (claims 4, 15, 16, 17, 21, 22, 23, 25, 26, 27, 28, 29). Examples: Lactantius p. 69; the Anonymus on Menumorout p. 79; Nestor pp. 80–81; Kadlubek p. 87; the Stănești charter of 1114 and its facsimile pp. 92–93. |
| P2 Use of primary sources | *3, or 2 if the tier-G candidates support (proposed 16 Dec 2026)* | Of the 8.5 counted so far, 7 to 7.5 reach tiers A–F (82–88%). Thunmann (#21) is G; Kukuljević (#28) is the scorer's call. First proposed tiers for the 15 December candidates: **A 2**, **D 14**, **E 3**, **G 7**. | Most candidates are ancient or medieval narratives: Lactantius, the Anonymus Valesianus, Priscus, Ammianus, Jordanes, Theophylact, *De administrando imperio*, Nestor, Kinnamos, Cedrenus, Zonaras, the Annals of Fulda. Tier A is limited to the Stănești charter, through Cipariu. |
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

For each claim, the table names the source the chapter offers for it: a note on the same page, or the evidence named in the text. This table is kept as first drafted; the next two sections correct which notes are attached and record the ones followed. The tier is a proposal, for P2.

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

## Notes attached by their markers (16 December 2026, drafted by AI)

The Internet Archive OCR keeps more note markers than the 15 December draft assumed (`'`, `?`, `*`, `’`, `”` and digits at the sentence end, matched to the note of the same number or sign at the foot of the page). Read that way, each candidate above is either attached to its claim, attached to a nearby sentence that gives the claim's ground, or attached to something else. Claude (AI) read the markers on 16 December 2026 from the same OCR (`romnischestudie00roesgoog`). The scorer confirms them on the page images, as Note 2 asks.

| # | p. | Where the note's marker sits | Effect on the candidate |
|---|---|---|---|
| 3 | 68–69 | The Maior note (p. 68, `!`) is on "Petru Maior", the view the claim rejects. Vopiscus, *Prob.* 18 and Zosimus 1.71 (p. 69, note 1) are on the next sentence, which gives the claim's ground (Probus's settlements) | candidate is **Vopiscus and Zosimus**, attached to the ground; Maior is not a citation for the claim |
| 4 | 69 | Lactantius c. 9 (note 2) is on the sentence before, which paraphrases him. The claim's own marker is note 3, Rösler's dating argument (Maximian emperor in 285, already an adult) | candidate stands |
| 5 | 70 | Laurian (note 1, with Gibbon) is on the sentence about Maior and Laurian two sentences before | **no candidate** |
| 6 | 71 | The Anonymus Valesianus (note 5) is on the next sentence, the 300,000 settled; it is the same passage | candidate stands, attached to the next sentence |
| 7 | 72 | Priscus (note 1) is on "Scythia", Ammianus 27.4 (note 2) on Valens's war with Athanaric | **no candidate** |
| 8 | 73 | Jordanes c. 50 and the Ravenna Cosmographer (note 2) are on "Gepidia" | attached |
| 10 | 75–76 | Theophylact 8.3 (p. 76, note 1) is on the three Gepid villages two sentences later | **no candidate** |
| 14 | 78 | *De administrando imperio* c. 40 (`*`) is on "das Schil anfing" | attached |
| 15 | 79 | Notes 1 and 2 are on the date of the Anonymus and on Vass. The claim names the Anonymus in the text | the Anonymus, **named in the text** |
| 16 | 80 | Frähn quoting Krug (note 2) is on "zu verstehen sei", two sentences later, the same argument; the Nestor note is on the quoted passage | candidate stands (Frähn) |
| 17 | 81 | Nestor, ed. Schlözer p. 66 (note 2) is on the quoted passage that the claim interprets | candidate stands, for the passage only |
| 18 | 82 | *De administrando imperio* c. 8 (note 3) is on the next sentence, the Magyars' answer, which it quotes | attached to the ground |
| 20 | 85 | Kinnamos 6, p. 260 (note 1) is on the next sentence, "der uns das Ereignis meldet" | attached to the ground |
| 21 | 85 | Thunmann 1774 (note 2) is on the claim | attached |
| 22 | 86 | Note 3 is on the claim: "Nur Ptolemaeus … scheint den Irrtum veranlasst zu haben" | attached; it explains the error, it does not show the identification |
| 25 | 89 | Șaguna 2, 59 (note 5) is on the claim | attached |
| 26 | 90 | Chrysostom and Șaguna p. 61 (note 1) are on the sentence before, which introduces the letter; the note quotes it | attached to the same passage |
| 27 | 92 | No marker on the claim. The p. 92 notes are on the misreading (Miklosich) and on the facsimile (Kukuljević). Cipariu's *Archivu* 1868 is cited on p. 93 (note 2) for the 1537 foundation | Cipariu **named in the text** only |
| 28 | 93 | Kukuljević 1857 p. 40 (p. 92, note 2) is on "Facsimile"; Miklosich (p. 93, note 1) on the dating rule | candidate stands |
| 29 | 94 | *Annales Fuldenses* a. 874 (note 3) is on the claim | attached |
| 30 | 95 | Cedrenus and Zonaras (note 1) are on the sentence about Bulcsu, two sentences before. The Gylas paragraph has no note of its own | candidate stands, attached to the paragraph before; the passage covers Gylas too (below) |

**Result:** 19 claims have a candidate (15 by a note, 4 named in the text or attached to a neighbouring sentence of the same passage). **11 of 30** have none: the 8 found on 15 December, plus #5, #7 and #10.

## Candidates followed online (16 December 2026, drafted by AI)

Fourteen of the 19 could be read on the Internet Archive. Each verdict is Claude's (AI) reading, for the scorer to confirm on the same pages. A verdict counts toward P1 only once the scorer confirms it. Where Rösler cites an older edition, the verdict uses the edition named in the row, and his page is given beside it.

| # | Claim (short) | Source read, and what it says | Verdict |
|---|---|---|---|
| 3 | Moesia had room for some tens of thousands of Dacian colonists | Vopiscus, *Probus* 18 (Bipontine ed., 1787, vol. 2, pp. 221–222, `historiaeaugusta00bipouoft`): Probus "centum millia Bastarnarum in solo Romano constituit", and settled Gepids, Greuthungi and Vandals as well. It names no province: Rösler's "Illyricum" is his own | **supports in part**: the large settlements yes; the room for Dacian colonists is Rösler's inference from them |
| 4 | Lactantius's attack is rhetoric: Maximian's mother fled Dacia before the barbarians | Lactantius, *De mortibus persecutorum* 9.1–2 (ed. Pesenti 1922, p. 10, `demortibuspersec00lact`): "Alter vero Maximianus, quem sibi generum Diocletianus asciverat … mater eius transdanuviana infestantibus Carpis in Daciam novam transiecto amne confugerat" | **supports in part**: the mother's flight from the Carpi yes. But c. 9 is about **Galerius**, Diocletian's son-in-law, not his co-ruler Maximian (c. 8). Rösler's note 3 dates the flight "long before 271" from Maximian's accession in 285, so the dating rests on the wrong emperor |
| 6 | Two years later [334] Constantine received Sarmatians driven out by their slaves | *Origo Constantini* (Anonymus Valesianus I) 31–32 (ed. Mommsen, *Chronica minora* I, 1892, `chronicaminorasa09momm`): after the Gothic war, "sed servi Sarmatarum adversum omnes dominos rebellarunt, quos pulsos Constantinus libenter accepit et amplius trecenta milia hominum … per Thraciam Scythiam Macedoniam Italiamque divisit" | **supports in part**: the event yes; the interval of two years is not in this source |
| 8 | Dacia took a new name: Gepidia | Jordanes, *Getica* 74 (c. 12; ed. Mommsen 1882, p. 75, `cuaiordanisroman00jord`): "haec Gotia, quam Daciam appellavere maiores, quae nunc, ut diximus, Gepidia dicitur"; *Getica* 264 (c. 50, the chapter cited): the Gepids took "totius Daciae fines". The Ravenna Cosmographer is quoted in the note itself: "Datia, quae modo Gipidia ascribitur" | **supports**. The name is in c. 12; the cited c. 50 gives only the Gepid possession |
| 14 | West of Dorostolum a four-day waste separated Pechenegs and Hungarians, whose land began at the Jiu | *De administrando imperio* (Bonn ed., 1840, `dethematibusetd00consgoog`): c. 40 (p. 173), "pons Traiani imperatoris ad initia Turciae"; c. 37 (p. 166), Patzinacia is four days from Turkia ("a Turcia dierum quattuor"); c. 42, Patzinacia begins opposite Distra (Dorostolon) | **supports in part**: Trajan's bridge at the start of Hungarian land and the four days yes. The cited c. 40 gives only the bridge. No chapter calls the gap a waste or names the Jiu |
| 15 | The Anonymus makes Menumorout a vassal of the Greek emperor | Anonymus, *Gesta Hungarorum* c. 20 (ed. Endlicher, *Rerum Hungaricarum monumenta Arpadiana*, 1849, `rerumhungaricar00endlgoog`): Menumorout tells Árpád's envoys that "per graciam domini mei imperatoris Constantinopolitani nemo poterit auferre de manibus meis" | **supports** |
| 18 | The Magyars resented Byzantium's attempt to turn them against the Pechenegs | *De administrando imperio* c. 8 (Bonn ed., p. 74, ll. 3–13): sent by the emperor, the cleric Gabriel urges the Turks to drive out the Pechenegs; their chiefs answer with one voice that they cannot fight them, "a great land, a numerous people, and bad children", and "do not say this to us again: we do not like it" | **supports** |
| 20 | Emperor Manuel led Romanians against the Hungarians, the first such battle | Kinnamos VI.3 (Bonn ed., 1836, p. 260, `bub_gb_tf2HcSK7f90C`): Manuel sends Leo Vatatzes with an army including "Valachorum ingenti multitudine, qui Italorum coloni quondam fuisse perhibentur", to break into Hungary from the Euxine side, "qua ex parte nemo adhuc a primis seculis eos invaserat" | **supports in part**: the Vlachs in the campaign yes. Manuel sent them under Vatatzes and did not lead them, and the "first" is about the direction of attack, not the first battle between the two peoples |
| 21 | Thunmann believed he had found Moldavian Romanians in 1096, 1145 and 1182 | Thunmann, *Untersuchungen über die Geschichte der östlichen europäischen Völker* I (1774; `10408785bsb`; the OCR loses the page number): the Vlachs "wohnten auch von je her in der Wallachei und Moldau"; in 1096 they help Władysław against Zbigniew, called "Thibiani" by Kadłubek, "welcher Name ganz gewiß mit Tjuban einerlei ist"; again in 1145 and 1182 | **supports** |
| 22 | Tibiscus names the Timiș, not the Tisza, so the derivation fails | Note 3 itself: only Ptolemy, who names the Tibiscus but not the Tisia, "scheint den Irrtum veranlasst zu haben" | **not shown**: the note explains where the error came from. It gives no source that identifies the Tibiscus with the Timiș |
| 26 | In this letter Chrysostom commends the late Gothic bishop Unilas | Chrysostom, *Ep.* 14 to Olympias (Gaume ed., 1834, vol. 3, pp. 721–722, `sanctipatrisnos03chrygoog`; Montfaucon's pp. 600–601, as Rösler cites): "admirandum illum episcopum Unilam, quem non ita pridem ordinavi atque in Gotthiam misi, multis ac magnis rebus gestis, diem suum extremum clausisse" | **supports**. The letter also says the Goths' envoys cannot sail "in Bosphorum" in winter, which bears on Rösler's next point, that the see lay in the Crimea |
| 28 | The facsimile makes the date's reading uncertain | Kukuljević, *Izvestje o putovanju* (1857), p. 40 (`izvestje_o_putovanju_kroz_dalmaciju_u_napulj_i_rim_1857-i_k_sakcinski`): the stole at Banja names župan "Stroje" and županica "Jerosima", "s godinom, ako me prepis ne vara, 1114" (with the year, if the copy does not deceive me, 1114). His footnote: he did not see the inscriptions himself, but received them as a copy from Major M. Sabljar | **supports in part**: the reading is uncertain by Kukuljević's own words. But the "facsimile" is a copyist's drawing, not a facsimile of the stole, and Rösler's re-reading as 7149 (1641) rests on it. The županica is "Jerosima", not "Sima" |
| 29 | The Annals of Fulda name John of Venice among the priests in Moravia | *Annales Fuldenses* a. 874 (ed. Kurze 1891, p. 83, `annalesfuldense00einh`): at Forchheim, Zwentibald's envoys ask for peace; "cuius legationis princeps erat Iohannes presbyter de Venetiis" | **supports in part**: a Venetian priest in Zwentibald's service yes; the annal makes him the head of an embassy, not one of the clergy working in Moravia |
| 30 | Gylas sought freedom for Christian captives among the Hungarians | Cedrenus, Latin version (Venice 1729 reprint of the Paris ed., vol. 2, page headed 497 in the OCR, `bub_gb_MKfJIlErNfAC`; Rösler's "2, 636 ed. Paris"): Gylas, baptized at Constantinople, takes the monk Hierotheus as bishop of Turkia; "Ac Gylas quidem in fide permansit: & neque ipse in Romanos impressiones fecit, & captivos Christianos …". The end of the clause falls at a page break and is lost in both OCR copies read | **not settled**: the passage is about Gylas and Christian captives, but what he did with them is on the lost line. To read on the scan |

**Not followed (5).** No copy was found on the Internet Archive for: #16 Frähn, *Ibn Foszlan* (1823), quoting Krug; #17 Nestor, ed. Schlözer; #23 Kadłubek (Zeissberg 1870; the claim also rests on the evidence it names, Kadłubek's own usage); #25 Șaguna, *Istoria bisericei* (1860), vol. 2, p. 59; #27 Cipariu, *Archivu pentru filologia și istoria* (1868), p. 311. Zonaras (#30) was not read.

**Running count:**
- 14 of the 19 candidates followed: 5 support (#8, #15, #18, #21, #26), 7 support in part (#3, #4, #6, #14, #20, #28, #29), 1 not shown (#22), 1 not settled (#30).
- 5 not followed (#16, #17, #23, #25, #27); 11 claims have no candidate.

**What the counts allow, before the scorer confirms.** Under the partial-support rule the 14 give **8.5 of 30** (28%). The five unfollowed claims and #30 can add at most 6, giving 14.5 of 30 (48%). Either way P1 falls in the 25–49% band: *proposed P1 = 1*, whatever the remaining six show. For P2, the counted citations reach tier D or E except Thunmann (#21, G) and Kukuljević (#28: a G work printing a copy of an A object; the scorer decides whether that reaches A "through a named edition"). That gives 7 or 7.5 of 8.5 (82–88%), which gives 3. If the unfollowed Șaguna and Cipariu (both G) both supported in full, the share could fall to 67%, which gives 2. *Proposed P2: 3, or 2 if the tier-G candidates support*.

**Side findings, for P3 and the Notes:**
1. **The wrong Maximian (#4).** Rösler reads Lactantius c. 9 as Maximian, Diocletian's co-ruler, and dates the flight by him. The chapter is about Galerius. The rhetorical point survives; the date does not.
2. **The Stănești date (#27–28).** Rösler's argument against Cipariu's 1114 rests on a "facsimile" that Kukuljević says is a copy he did not check against the object. Rösler's own reading (7149) has the same weakness as the one he rejects. Rösler does say that Miklosich saw the stole only briefly.
3. **Outside the sample.** On p. 71, note 4, Rösler cites *De administrando imperio* c. 40 for a tower of Constantine on Trajan's bridge. The same chapter (p. 173) puts the tower at Belgrade, three days from the bridge. Not counted.

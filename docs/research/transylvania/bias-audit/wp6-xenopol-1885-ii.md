# Bias-audit sheet: Xenopol 1885, ch. II, "L'évacuation de la Dacie"

**Status: drafted by Claude (AI), 15 December 2026; 14 of 22 candidate citations followed online by Claude, 16 December 2026. Not scored.** Claude drew the sample, made the counts and proposed the scores, shown in italics, from the Internet Archive OCR. Under ADR 0027 a person scores the sheet. Until then, no Source records a `bias_audit[]` entry for it. Under the symmetry rule, nothing from it is used until its pair has been scored the same way. It was drafted before the Phase 0 gate by the WP6 exception (`../romanian-emergence/romanian-emergence-review-and-plan.md` §6, "Sequencing").

| | |
|---|---|
| Text | A. D. Xenopol, *Une énigme historique: les Roumains au moyen-âge* (Paris: Ernest Leroux, 1885), ch. II, "L'évacuation de la Dacie". The title page reads "Professeur d'histoire roumaine à l'Université de Jassy". |
| Edition | **This is not the edition the registry records.** `source-000019` (`bibliography_entry-000073`) points at the Romanian original, *Teoria lui Rösler* (Iași, 1884). No copy of it was reachable. The 1885 French edition is the author's own reworking for a foreign readership. C2 and C3 are per edition, and the French text may differ from the Romanian. The author decides whether to record 1885 as its own entry and score it, or to read 1884 for this sheet. |
| Copy | Internet Archive `unenigmehistor00xeno`. OCR read from `https://archive.org/stream/unenigmehistor00xeno/unenigmehistor00xeno_djvu.txt`, 15 Dec 2026. |
| Pages | Chapter pp. 15–37. Sample pp. 15–36. |
| Pair | `wp6-roesler-1871-iii.md`, the book this one answers. Same rule, drafted the same day. |
| Scorer, date | Draft: Claude (AI), 15 Dec 2026. Not scored. |
| Sample | `tools/sample_claims.py xenopol-1885-ii` splits the chapter mechanically into **195 sentences**, with all 22 running heads found. The unit has fewer than 300 sentences, so the step is 195 ÷ 30 rounded down, which is **6** (rubric amended 15 Dec 2026). Every sixth sentence from index 0, up to 30, gives indexes 0–174. Eight sampled sentences were replaced by the next sentence that states a fact about the past. Indexes 66, 72 and 84 are inscription text, so 70, 74 and 85 were taken. Index 30 is an argument, so 32. Index 162 is a Latin quotation, so 163. Indexes 168 and 174 are general maxims, and the maxims run on to 175, so 176 and 177 were taken. The first draw, every tenth sentence (20 claims), was replaced on 15 Dec 2026. |

## Context (0 none, 1 possible, 2 clear)

| Code | Score | Evidence |
|---|---|---|
| C1 Institution and country | *1* | The author held the chair of Romanian history at the University of Iași, a state university, as the title page states. A state institution of one national tradition gives at least 1. A 2 needs a declared position held by a state body, and none is shown. |
| C2 Funding and sponsorship | *0* | The edition states none. The publisher is a commercial Paris house (Leroux). |
| C3 Date and setting | *2* | The book is a direct reply, named in its preface and in this chapter, to Rösler 1871 and to Hunfalvy's *Die Rumänen und ihre Ansprüche* (1883). That second title is itself an answer to Romanian claims. The French edition carries the dispute to a Western readership. |

## Practice (0 to 3)

| Code | Score | Counts | Evidence (pages) |
|---|---|---|---|
| P1 Claims supported by citations | *1 (proposed, 16 Dec 2026)* | Read by marker (below), **22 of 30** claims have a candidate and **8** have none. 14 of the 22 followed: **8.5 of 30** (28%) so far, at most 17.5 (58%) if all eight unfollowed support. | Recorded separately, not scored: **11 of 30** name their own evidence in the text (claims 3, 4, 8–13, 15–17). Examples: Vopiscus p. 16; the coin legends p. 20; names on inscriptions pp. 22–23; Dacian cohorts p. 25; Ptolemy p. 26. |
| P2 Use of primary sources | *2, or 1 (proposed, 16 Dec 2026)* | First proposed tiers: **A 8**, **B 1**, **D 2**, **E 3**, **G 11**. Of the 8.5 counted for P1, **3.5–4.5** reach A–F (41–53%); the rest are Rösler, Jung and Hunfalvy (G). | The inscriptions (CIL III, Orelli) carry the argument from names and cults on pp. 22–25. The narrative candidates are late Roman (the *Historia Augusta*, Festus, Eutropius). The modern works named include Mommsen, Jung, Goos, Tocilescu and Hunfalvy. |
| P3 Engagement with opposing scholarship | *2* | **List, fixed before scoring:** (1) Rösler, *Romänische Studien* (1871); (2) Hunfalvy, *Die Rumänen und ihre Ansprüche* (1883); (3) Hunfalvy, *Ethnographie von Ungarn* (1877); (4) Sulzer, *Geschichte des transalpinischen Daciens* (1781–82) | Rösler is engaged with quotation and evidence, on the sources' wording and on the colonists. Hunfalvy 1883 is answered on the coin evidence and on CIL III p. 161. The *Ethnographie* is cited at pp. 342 and 344. Sulzer, who started the thesis, is absent from the chapter. Claims 5 and 23 set out the opponents' arguments fairly before answering them, which supports 2. A 3 would need the strongest counter-evidence, the absence of written mention north of the Danube, to be met in this chapter. It is deferred to later chapters. |
| P4 Tone | *2* | About **7** loaded terms in **6,241** words (the whole chapter, which the sample spans), about 1.1 per 1,000. National "we": **no** in the sample. | "Rien de plus faux!" p. 16. The imperial historians are "sans aucun esprit critique" p. 16 and are said to "cacher la vérité" p. 19. Other terms: "peuple presque barbare", "hordes plus sauvages" and "férocité" (of the invaders). The opponents' work rests on "bases absolument fausses" p. 36. Below 2 per 1,000 gives 2. A 3 also needs contested terms named as contested. |

## Notes

1. **Short units (settled).** At a step of ten, a chapter of 195 sentences gave only 20 claims. On 15 December 2026 the author amended the rubric: a unit of fewer than 300 sentences uses a step of its sentence count divided by 30, rounded down. The sample was redrawn at step 6.
2. **Claims about scholarship.** Claims 2, 3, 5, 19 and 23 report what scholars or the opponents hold, and claim 30 is about the author's own day. They were accepted as statements of fact about the past. See the same question on the Rösler sheet.
3. **Note markers.** The OCR renders note markers as stray characters (`■`, `^`, `\`). Text from the notes runs into the body in places, which is why indexes 66, 72 and 84 are inscription text. Attachment must be checked on the page images.
4. **Edition.** See the Edition row above. The sheet should not be used for `source-000019` as recorded.

## Candidate citations (prepared 15 December 2026)

**None had been followed when this table was drafted; it is kept as first drafted.** The tiers given are proposals, for P2. The two sections after it correct the attachments and give what the sources say.

| # | Index | p. | Claim (short) | Candidate | Tier |
|---|---|---|---|---|---|
| 1 | 0 | 15 | Dacia was Roman for 164 years (106–270), then abandoned by Aurelian | Vopiscus, *Aurelian* 39; Rufus Festus, *Breviarium* 8; Eutropius 9.15; Rösler p. 67 n. 1 (notes 1–3) | E |
| 2 | 6 | 16 | The claim that Rhaetia was evacuated has been shown false | Jung (1876), *Zeitschrift für österr. Gymnasien* p. 92 (note 1) | G |
| 3 | 12 | 16 | Rösler calls Vopiscus "very sensible" | Rösler p. 68 (note 2) | G |
| 4 | 18 | 17 | The same sources say Aurelian gave up Dacia because Illyricum and Moesia were laid waste | none on the page (the sources cited on p. 15) | – |
| 5 | 24 | 17 | The right bank had suffered from the Goths and needed people (Rösler, quoted) | Rösler p. 75 (note 2) | G |
| 6 | 32 | 18 | The empire felt itself weakening but would not admit it | none for this point (the notes cite Rösler p. 105 and Jung) | – |
| 7 | 36 | 18 | Towns in ruins still figured in the provinces' registers | Jung, *Die romanischen Landschaften* (note 2) | G |
| 8 | 42 | 19 | There is decisive proof that the Romans judged such a transplantation impossible | Eutropius 8 (note 3), on Hadrian's friends | E |
| 9 | 48 | 20 | Coins of Decius read *Dacia felix*; Apulum styles itself *Colonia nova* | the coin legends and the town's title (named) | B |
| 10 | 54 | 22 | Inscriptions prove the Dacian nation survived the conquest and was romanised | inscriptions (named generally); Goos p. 157 (note) | A, G |
| 11 | 60 | 22 | The name Justa among Dacian names of one family shows a close fusion | CIL III 917 (note 1) | A |
| 12 | 70 | 23 | Secundinus's wife and son bear half-Roman, half-Dacian names | CIL III 1559, 1588, 1195 (notes 2–4) | A |
| 13 | 74 | 23 | A second inscription gives the same mixture | Orelli 6844; *Ephemeris epigraphica* II 944 (note 1) | A |
| 14 | 78 | 24 | Inscriptions to Dacian gods are almost wholly lacking, because the Dacians were romanised | Tocilescu, *Dacia înainte de Romani* p. 250; Goos 1874 (note 1) | G |
| 15 | 85 | 25 | Dacian cohorts served at the other end of Europe, in Pannonia and elsewhere | CIL III 600, 6450; Ackner and Müller; *Notitia dignitatum* (note 2) | A, D |
| 16 | 90 | 25 | The worship of the British god Cocidius seems to exclude that | the dedication (named) | A |
| 17 | 96 | 26 | Ptolemy names thirty-seven Dacian towns | Ptolemy, *Geography* III 8 (note 3) | D |
| 18 | 102 | 28 | Samnites and Etruscans colonised Spain, Spain Gaul, Gaul Britain and Dacia | none | – |
| 19 | 108 | 29 | Dacia differed deeply from the other provinces, as several authors observe | Goos 1874 p. 318 (note 1) | G |
| 20 | 114 | 29 | Most of the people were romanised through military service | Mommsen, CIL III p. 903; Jung, *Römer und Romanen* p. 45 (note 4) | G |
| 21 | 120 | 30 | Discharged soldiers settled where they had served and their wives came from | Mommsen, *Röm. Geschichte* II p. 4; the diploma in Ackner and Müller no. 565 (notes 1–2) | G, A |
| 22 | 126 | 31 | Two centuries of this sufficed to denationalise "a people almost barbarian" | none | – |
| 23 | 132 | 31 | The third objection is the short Roman rule, 106–270 | Hunfalvy, *Ethnographie* p. 34x (note 2) | G |
| 24 | 138 | 32 | Dacia had two classes of population: the towns, mostly immigrant citizens, and the country | none for this point | – |
| 25 | 144 | 32 | The instinct of survival drove the poor to flee as well as the rich | none | – |
| 26 | 150 | 33 | The country people fled only short distances from their holdings | Moldavian chronicles, ed. Kogălniceanu, III pp. 70, 175, 188 (note 1), by analogy | E |
| 27 | 156 | 34 | South of the Danube the Vlachs are found in the Haemus, Rhodope and Pindus | Mommsen, cited by Jung (1876) p. 90 (note 1) | G |
| 28 | 163 | 35 | Later the Romanians are named expressly as mountain-dwellers | Fejér, *Codex diplomaticus* X.v p. 143 (note 3) | A |
| 29 | 176 | 35 | The well-off must have fled | none for this point | – |
| 30 | 177 | 36 | They still do so today when war threatens | none | – |

## Notes attached by their markers (16 December 2026, drafted by AI)

Note 3 holds: the Internet Archive OCR keeps the note markers as stray characters (`'`, `^`, `■`, `\`, `*`, digits). Each is matched to the note of the same number on the foot of its page, read in order. Claude (AI) read them on 16 December 2026 from the same OCR (`unenigmehistor00xeno`), by the rule used on the Rösler sheet: a note on a neighbouring sentence of the same passage that gives the claim's ground counts as the claim's candidate; a note on a different statement does not. The scorer confirms them on the page images.

| # | p. | Where the note's marker sits | Effect on the candidate |
|---|---|---|---|
| 1 | 15 | No marker on the claim. Notes 1–3 (Vopiscus, Festus, Eutropius) sit on the three quotations that follow, which are the claim's ground | candidate stands, attached to the ground |
| 2 | 16 | Jung 1876 (note 1, `■`) is on the sentence before, Eugippius on Rhaetia, which the claim judges | candidate stands |
| 3 | 16 | No marker. Rösler p. 68 (note 2) is on the sentence two before, which the claim restates | candidate stands |
| 4 | 17 | No note. "Ces mêmes sources" names the sources quoted on p. 15 | the p. 15 sources, **named in the text** |
| 5 | 17 | Note 1 is on the quotation: *Rom. Stud.* p. 74, "comp. p. 68". Rösler p. 75 is note 2, on the next quotation | candidate is **Rösler pp. 74 and 68**, not p. 75 |
| 6 | 18 | No note on the claim | none |
| 7 | 18 | Jung, *Die romanischen Landschaften* p. 403 (note 2; the OCR reads "'in3") is on the claim | attached |
| 8 | 19 | Note 2 (`^`) on the claim is Petru Maior (1812), the one author said to have seen the point. Eutropius 8 (note 3) is on the quotation that follows, the proof itself | candidate is **Eutropius**, attached to the ground; Maior is not a citation for the claim |
| 9 | 20 | No note. The coin legend and the town's title are named in the text; Zonaras (note 2) is on the Gallus sentence | coins and title **named in the text** |
| 10 | 22 | No marker. "Goos p. 157" at the foot of p. 22 is the run-on of a note from p. 21 | the inscriptions that follow (#11–13), **named in the text** |
| 11 | 22 | CIL III 917 (note 1) is on the inscription quoted just above | attached to the ground |
| 12 | 23 | Orelli 6844, with Tocilescu p. 231 and *Eph. epigr.* II 944 (note 1), is on the Secundinus inscription just above. CIL III 1559, 1588 and 1195 (notes 2–4) are on the three inscriptions after | candidate is **Orelli 6844**, not CIL III 1559, 1588, 1195 |
| 13 | 23 | The inscription that follows (Aelius Andenas) carries note 3, CIL III 1588 | candidate is **CIL III 1588**, not Orelli |
| 14 | 24 | Tocilescu p. 250 and Goos 1874 p. 126 (note 1) are on the sentence before, the 22 Dacian names. The claim's ground, the three inscriptions to Dacian gods that follow, carries notes 2–5: Hirschfeld, *Epigraphische Nachlese*; CIL III 964; Goos 1874 p. 132; CIL III 787 | candidate is **Hirschfeld, CIL III 964 and Goos p. 132**, not Tocilescu and Goos p. 126 |
| 15 | 25 | Note 2 is on the claim | attached |
| 16 | 25 | The claim sits in note 1 itself (Tocilescu p. 311; Duruy). The Cocidius dedications are quoted on p. 24 | the dedications, **named in the text** |
| 17 | 26 | Note 3 is on the claim: Ptolemy III 8, in the Essen edition of 1842 | attached |
| 19 | 29 | Goos 1874 p. 318 (note 1) is on the sentence before, Sarmizegetusa's twelve villages, which is the claim's ground | candidate stands |
| 20 | 29 | No marker. Note 4 (Mommsen, CIL III p. 903; Jung, *Römer und Romanen* p. 45 ff.) is on the next sentence, length of service and fixed stations, the claim's ground | candidate stands |
| 21 | 30 | No marker. Mommsen, *Röm. Gesch.* II p. 4 (note 1) is on the camp-children sentence before; Ackner and Müller "S65" (note 2, read as no. 865, the diploma quoted) is on the diplomas sentence after | candidate stands, attached to both neighbours |
| 23 | 31 | Note 2 (`\`) is on the claim: Hunfalvy, *Ethnographie* p. 342 | attached |
| 26 | 33 | Kogălniceanu (note 1) is on the refrain sentence before; the analogy is the claim's ground | candidate stands |
| 27 | 34 | No marker. Notes 1–2 (Mommsen cited by Jung 1876 p. 90; Jung *l. c.*) are on the Rhaetia and Tyrol quotations after it, a different statement | **no candidate** |
| 28 | 35 | Fejér (note 3) is on the 1434 letter quoted in the next sentence, the claim's example | candidate stands |

**Result:** 22 claims have a candidate, as on 15 December, but not the same 22. #4 gains its sources by name, and #27 loses Jung. Four candidates change: #5 (Rösler pp. 74 and 68), #12 (Orelli), #13 (CIL III 1588) and #14 (Hirschfeld). **8 of 30** have none: #6, #18, #22, #24, #25, #27, #29, #30.

## Candidates followed online (16 December 2026, drafted by AI)

Fourteen of the 22 could be read on the Internet Archive. Each verdict is Claude's (AI) reading, for the scorer to confirm on the same pages. A verdict counts toward P1 only once the scorer confirms it. Where Xenopol cites an edition not found, the verdict uses the edition named in the row.

| # | Claim (short) | Source read, and what it says | Verdict |
|---|---|---|---|
| 1 | Dacia was Roman for 164 years (106–270), then abandoned by Aurelian, who could not hold it against the Goths | Vopiscus, *Aurelian* 39 (ed. Jordan and Eyssenhardt, 1864, vol. 2, `scriptoreshisto00augugoog`): "cum uastatum Illyricum ac Moesiam deperditam uideret, prouinciam Transdanuuinam Daciam a Traiano constitutam sublato exercitu et prouincialibus reliquit". Eutropius 9.15 (Leipzig, 1866, `eutropiibreviar01eutrgoog`): "Provinciam Daciam … intermisit, vastato omni Illyrico et Moesia". Festus 8, read only as Mommsen quotes it in his *Jordanes* (1882, `cuaiordanisroman00jord`): "per Aurelianum translatis exinde Romanis duae Daciae … factae sunt" | **supports in part**: the abandonment by Aurelian yes. None gives 106–270 or 164 years, none names the Goths, and Festus has Dacia lost already under Gallienus |
| 3 | Rösler calls Vopiscus "very sensible" | Rösler 1871 p. 68 (`romnischestudie00roesgoog`): Vopiscus "war zwar kein Künstler in der Darstellung, aber ein sehr besonnener, sorgfältiger auf gründliche Prüfung der Thatsachen bedachter Geschichtschreiber, dem reiches Material zu Gebote stand" | **supports** |
| 4 | The same sources say Aurelian gave up Dacia because Illyricum and Moesia were laid waste | Vopiscus, *Aurelian* 39, and Eutropius 9.15, as in #1 | **supports** |
| 5 | The right bank had suffered from the Goths and needed people (Rösler, quoted) | Rösler 1871 p. 68: "die Donaulandschaften des rechten Ufers durch die Invasionen der furchtbaren Gothen sehr gelitten hatten, und einer Vermehrung ihrer zusammengeschwundenen Volkszahl wahrscheinlich dringend bedurften" | **supports**. The rest of Xenopol's quotation is from p. 74 (below) |
| 7 | Towns in ruins still figured in the provinces' registers | Jung 1881 pp. 403–404 (`dieromanischenl00junggoog`): the officials of lost provinces were kept in the *Notitia dignitatum*, "Ebenso wurden Städte, die zerstört worden waren, nach wie vor in den Provincialverzeichnissen aufgeführt" | **supports** (a tier-G work; Jung's own ground was not followed) |
| 8 | There is decisive proof that the Romans judged such a transplantation impossible | Eutropius 8.6 (1866 ed., p. 67): Hadrian's friends deterred him from giving up Dacia "ne multi cives Romani barbaris traderentur", because Trajan had brought "infinitas … copias hominum" there | **supports in part**: the friends' reason yes. That a removal was judged impossible is Xenopol's inference; Eutropius says only that the citizens would have been left to the barbarians |
| 11 | The name Justa among Dacian names of one family shows a close fusion | Ackner and Müller 1865 no. 685 (`diermischeninsc00mlgoog`), the same stone as CIL III 917 (marble, Vienna): Aia Nandonis, Andrada, Bricena, **Justa** and Bedarus, set up by Herculanus, freedman, "patronae bene merenti" | **supports in part**: Justa among Dacian names yes. The stone does not say the dead are one family |
| 13 | A second inscription gives the same mixture, and a Dacian in municipal office | Ackner and Müller no. 93 (Várhely), read here for CIL III 1588: "Aeliae Andene Aelius Macrinius Epidianus, qui et Epidius, augur coloniae, Macrinia, Martia, filiae posuerunt" | **supports in part**: a Dacian name in an Aelian family whose son holds a colonial office yes. Ackner and Müller read the honoured person as a woman (Aelia Andena) and the office as *augur*, where Xenopol prints "Aelio Andenae" and "Augustalis" |
| 14 | Inscriptions to Dacian gods are almost wholly lacking, because the Dacians were romanised | Hirschfeld, *Epigraphische Nachlese* (1874, *SB Wien* 77 p. 366–367, `11181467bsb`): one seeks in vain native gods among the Dacian dedications, but "ungleich grössere Schuld daran trägt aber sicher die erbarmungslose Härte, mit der die Ausrottung der alten Bewohner … vollzogen wurde". Ackner and Müller no. 456 reads Xenopol's third god, SVLE, as "Soli (? Silvano)" | **supports in part**: the lack yes. The reason given by the source Xenopol cites is the extermination of the old inhabitants, the opposite of his. Of his three Dacian gods, one is doubtful |
| 15 | Dacian cohorts served at the other end of Europe, in Pannonia and elsewhere | *Notitia dignitatum* Occ. 40.44 (ed. Seeck 1876, `notitiadignitat00silvgoog`): "Tribunus cohortis primae Aeliae Dacorum, Amboglanna", under the Dux Britanniarum. Ackner and Müller no. 157 (a prefect "militum Dacorum Iassiorum") and no. 479 ("vexillationis Dacorum Parthicae"). *Historia Augusta*, *Claudius* 17 ("militibus Daciscianis") and *Aurelian* 38 ("Daciscorum") | **supports in part**: Britain, the Iassii and the Parthian vexillation yes. Pannonia and Macedonia rest on CIL III 600 and 6450, not read |
| 17 | Ptolemy names thirty-seven Dacian towns | Ptolemy III 8.4, ed. Nobbe (1843, vol. 1, `claudiiptolemaei01ptol`) | **not settled**: the Greek OCR cannot be counted. The scorer counts on the page image, and decides which of Ptolemy's names are Dacian |
| 20 | Most of the people were romanised through military service | Jung, *Römer und Romanen* (1877, pp. 50–52, cited as "p. 45 ff.", `11420363bsb`): twenty and twenty-five years' service in one province and camp; "Diese eigentümlichen Militärverhältnisse haben nicht zum wenigsten dazu beigetragen, dass das Römische Element gerade in unsern Provinzen … rasch sich vermehrte" | **supports in part**: service and stations yes, and the army as a Romanising force in the Danube provinces. That it romanised the majority of the Dacians is Xenopol's (a tier-G work) |
| 21 | Discharged soldiers settled where they had served and their wives came from | Mommsen, *Röm. Geschichte* II (3rd ed., 1861, p. 4, `rmischegeschich22mommgoog`): Carteia was founded in 171 BC for the camp-children of Roman soldiers and Spanish slave women. Ackner and Müller no. 865 (Trajan's diploma of 110, Dacia under Scaurianus): citizenship and "connubium cum uxoribus" | **supports in part**: liaisons with local women and *connubium* yes. Neither says where veterans settled. Jung 1877 p. 52, cited at #20, says it nearly word for word; the scorer decides whether that note covers #21 |
| 23 | The third objection is the short Roman rule, 106–270 | Hunfalvy, *Ethnographie von Ungarn* (German ed. 1877, pp. 341–342, `ethnographievonu00hunf`): "Nach Verlauf von kaum zwei Jahrhunderten führte Aurelianus die römischen Colonisten … aus Dacien wieder heraus" | **supports in part**: Hunfalvy stresses the short time. But he grants that the provincial population "während 200 Jahren … vollständig lateinisch geworden ist", and his objection is to the subject and free Dacians |

**Not followed (8):** #2 Jung's 1876 article; #9 the coins (no catalogue named); #10, which rests on #11–13 and their fellows; #12 Orelli 6844; #16 the Cocidius dedications (CIL VII); #19 Goos in the *Archiv* 1874; #26 Kogălniceanu's chronicles (Iași, 1852; the 1872 edition is paged differently); #28 Fejér X. None of these was found on the Internet Archive in the edition cited.

**Running count:**
- 14 of the 22 candidates followed: 4 support (#3, #4, #5, #7), 9 support in part (#1, #8, #11, #13, #14, #15, #20, #21, #23), 1 not settled (#17).
- 8 not followed; 8 claims have no candidate.

**What the counts allow, before the scorer confirms.** Under the partial-support rule the 14 give **8.5 of 30** (28%), which gives 1. The eight unfollowed and #17 can add at most 9, giving 17.5 of 30 (58%), which would give 2. *Proposed P1 = 1*, unless the nine open claims add 6.5 or more (15 of 30 is 50%). For P2, the counted citations reaching A–F are #4 (E), and the halves of #1 (E), #8 (E), #11 (A), #13 (A) and #15 (A, D): 3.5 of 8.5 (41%), which gives 1. #14 and #21 cite an A object through a G work or beside one (Hirschfeld's reading of the stones; Mommsen beside the diploma). If the scorer counts them, 4.5 of 8.5 (53%), which gives 2. Rösler (#3, #5), Jung (#7, #20) and Hunfalvy (#23) are G: three of the four full supports are claims about scholarship. *Proposed P2: 2, or 1*.

**Side findings, for P3 and the Notes:**
1. **The cited source against the claim (#14).** Hirschfeld, whom Xenopol cites for the Dacian dedications, explains their absence by the extermination of the Dacians. Xenopol keeps the observation and reverses the explanation without saying so. This bears on P3: an opposing reading sits in his own note and is not met.
2. **The spliced quotation (#5).** Xenopol prints Rösler pp. 74 and 68 as one passage. Page 74 describes the Slav migration after Attila's death (453) and the Avars; page 68 the Gothic devastation before 271. The splice makes the sixth-century picture describe the Moesia of 271. Rösler's own point on p. 68 is quoted correctly.
3. **Citations taken over from Jung (#20–21).** Jung 1877 pp. 50–52 gives the Spanish camp-children, the soldier with four concubines, the veterans who settled where their wives came from, and the reference "Mommsen, Röm. Gesch. II. S. 4", in the order Xenopol uses on pp. 29–30. Xenopol cites Jung, so this is not a citation from outside his bibliography. The scorer may still judge the primary references as reached through Jung, for P2.
4. **The same Maximian (outside the sample).** On pp. 20–21 Xenopol accepts Rösler's reading of Lactantius c. 9 as the mother of the emperor Maximian ("arrivé au trône en 286, à un âge mûr"). The chapter is about Galerius (Rösler sheet, side finding 1). Both sides of the pair share the error. Not counted.

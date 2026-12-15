# Bias-audit sheet: Xenopol 1885, ch. II, "L'évacuation de la Dacie"

**Status: drafted by Claude (AI), 15 December 2026. Not scored.** Claude drew the sample, made the counts and proposed the scores, shown in italics, from the Internet Archive OCR. Under ADR 0027 a person scores the sheet. Until then, no Source records a `bias_audit[]` entry for it. Under the symmetry rule, nothing from it is used until its pair has been scored the same way. It was drafted before the Phase 0 gate by the WP6 exception (`../romanian-emergence/romanian-emergence-review-and-plan.md` §6, "Sequencing").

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
| P1 Claims supported by citations | *not scored: candidates not followed* | **22 of 30** claims have a candidate in a note on the same page or in the text (table below). **8 of 30** have none. | Recorded separately, not scored: **11 of 30** name their own evidence in the text (claims 3, 4, 8–13, 15–17). Examples: Vopiscus p. 16; the coin legends p. 20; names on inscriptions pp. 22–23; Dacian cohorts p. 25; Ptolemy p. 26. |
| P2 Use of primary sources | *not scored* | Proposed tiers for the candidates: **A 8**, **B 1**, **D 2**, **E 3**, **G 11**. Some claims have more than one. | The inscriptions (CIL III, Orelli) carry the argument from names and cults on pp. 22–25. The narrative candidates are late Roman (the *Historia Augusta*, Festus, Eutropius). The modern works named include Mommsen, Jung, Goos, Tocilescu and Hunfalvy. |
| P3 Engagement with opposing scholarship | *2* | **List, fixed before scoring:** (1) Rösler, *Romänische Studien* (1871); (2) Hunfalvy, *Die Rumänen und ihre Ansprüche* (1883); (3) Hunfalvy, *Ethnographie von Ungarn* (1877); (4) Sulzer, *Geschichte des transalpinischen Daciens* (1781–82) | Rösler is engaged with quotation and evidence, on the sources' wording and on the colonists. Hunfalvy 1883 is answered on the coin evidence and on CIL III p. 161. The *Ethnographie* is cited at pp. 342 and 344. Sulzer, who started the thesis, is absent from the chapter. Claims 5 and 23 set out the opponents' arguments fairly before answering them, which supports 2. A 3 would need the strongest counter-evidence, the absence of written mention north of the Danube, to be met in this chapter. It is deferred to later chapters. |
| P4 Tone | *2* | About **7** loaded terms in **6,241** words (the whole chapter, which the sample spans), about 1.1 per 1,000. National "we": **no** in the sample. | "Rien de plus faux!" p. 16. The imperial historians are "sans aucun esprit critique" p. 16 and are said to "cacher la vérité" p. 19. Other terms: "peuple presque barbare", "hordes plus sauvages" and "férocité" (of the invaders). The opponents' work rests on "bases absolument fausses" p. 36. Below 2 per 1,000 gives 2. A 3 also needs contested terms named as contested. |

## Notes

1. **Short units (settled).** At a step of ten, a chapter of 195 sentences gave only 20 claims. On 15 December 2026 the author amended the rubric: a unit of fewer than 300 sentences uses a step of its sentence count divided by 30, rounded down. The sample was redrawn at step 6.
2. **Claims about scholarship.** Claims 2, 3, 5, 19 and 23 report what scholars or the opponents hold, and claim 30 is about the author's own day. They were accepted as statements of fact about the past. See the same question on the Rösler sheet.
3. **Note markers.** The OCR renders note markers as stray characters (`■`, `^`, `\`). Text from the notes runs into the body in places, which is why indexes 66, 72 and 84 are inscription text. Attachment must be checked on the page images.
4. **Edition.** See the Edition row above. The sheet should not be used for `source-000019` as recorded.

## Candidate citations (prepared 15 December 2026)

**None has been followed.** The tiers given are proposals, for P2.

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

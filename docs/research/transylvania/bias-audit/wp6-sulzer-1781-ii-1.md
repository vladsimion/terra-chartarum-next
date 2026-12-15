# Bias-audit sheet: Sulzer 1781, vol. II, "Von dem Ursprunge der walachischen Nation"

**Status: drafted by Claude (AI) on 15 December 2026. Not scored.** Claude drew the sample, made the counts and proposed the scores from the Internet Archive OCR. The proposed scores are in italics. Under ADR 0027 the sheet is scored by a person, and until then no Source records a `bias_audit[]` entry for it. Under the symmetry rule nothing from it is used until its pair has been scored the same way. It was drafted before the Phase 0 gate under the WP6 exception (`../romanian-emergence/romanian-emergence-review-and-plan.md` §6, "Sequencing").

| | |
|---|---|
| Text | Franz Joseph Sulzer, *Geschichte des transalpinischen Daciens*, vol. II (Vienna: Gräffer, 1781), Hauptstück I, Abschnitt 1, "Von dem Ursprunge der walachischen Nation" (§ 104 ff.; the OCR's running heads read "1. Hauptstück"). The title page describes the author as "k. k. Hauptmann und Auditor". Registry: `bibliography_entry-000064`, `source-000011`. |
| Copy | Internet Archive `10787118bsb`, a Bayerische Staatsbibliothek scan; its title page reads "Zweeter Band … 1781". The OCR was read on 15 Dec 2026 from `https://archive.org/stream/10787118bsb/10787118bsb_djvu.txt`. The Google scan of the same volume (`geschichtedestr00sulzgoog`) has worse OCR and was not used. |
| Pages | Section pp. 3–63, which is also the sample |
| Pair | Not drafted. The natural counterpart is the Transylvanian School's reply: Petru Maior, *Istoria pentru începutul românilor în Dacia* (Buda, 1812), the part on the origin and continuity of the Romanians. It is not on the Internet Archive in a form this session could read. |
| Scorer, date | Draft: Claude (AI), 15 Dec 2026. Not scored. |
| Sample | `tools/sample_claims.py sulzer-1781-ii-ii-1` splits the section mechanically into **276 sentences**. Every tenth sentence from index 0 gives **28 claims**, short of 30 because the section is short (see the Xenopol sheet, note 1). Eleven were replaced by the next sentence that states a fact about the past, because the sampled sentence was an announcement, a rhetorical turn, a fragment or a quotation's opening. The sheet's index column gives each one taken. **Pages are approximate.** The OCR double-spaces every line and loses many running heads, so a sentence is often dated to a range such as "12–15". Notes marked "(a)" are cut from the text, but other note text and the printer's catchwords run into it. The tool's unit name keeps the "ii-ii-1" label it was first given. |

## Context (0 none, 1 possible, 2 clear)

| Code | Score | Evidence |
|---|---|---|
| C1 Institution and country | *1* | The author was an officer and military judge of the Habsburg army, as the title page states. He wrote as a servant of the crown whose policy towards the Vlachs of Transylvania was then in question. A 2 would need evidence that the book was commissioned or sanctioned by a state body. None is shown. |
| C2 Funding and sponsorship | *0* | None is stated beyond the publisher. The list of subscribers was not checked. |
| C3 Date and setting | *1* | The book was written during the dispute over the Vlachs' standing as a nation in Transylvania. Claim 6, on the 1744 union, shows the setting inside the sample. A 2 would need the text to present itself as an intervention in that dispute. The section argues a thesis but does not say it is written for a political end. |

## Practice (0 to 3)

| Code | Score | Counts | Evidence (pages) |
|---|---|---|---|
| P1 Claims supported by citations | *not scored: candidates not followed* | **13 of 28** claims name a candidate in the sentence or by a note marker (table below). **15 of 28** name none in the OCR. Notes that are not marked "(a)" could not be separated, so the second figure may be high. | Recorded separately, not scored: **10 of 28** name their own evidence in the text (claims 3, 4, 5, 8, 10, 11, 18, 20, 26, 28). These include the Andreanum of 1224, the diploma of 1247, a chronicle quoted, words compared, and two claims resting on the author's own travels and observation (4, 26). |
| P2 Use of primary sources | *not scored* | Proposed tiers for the candidates: **A 2**, **C 2**, **D 1**, **E 3**, **G 5** | The documents are the two Hungarian royal charters. Words are given as linguistic evidence. The rest is chronicles and the scholarship of his day (Thunmann, Stritter, Schlözer, Benkő). Autopsy, the author's own observation of terrain and villages, is not a tier in the framework (see Notes). |
| P3 Engagement with opposing scholarship | *2* | **List, fixed before scoring:** (1) Johann Thunmann, *Untersuchungen über die Geschichte der östlichen europäischen Völker* (1774); (2) Dimitrie Cantemir, *Descriptio Moldaviae*; (3) Antonio Bonfini, *Rerum Hungaricarum decades*; (4) György Pray, *Dissertationes historico-criticae* (1774) | In the section Thunmann is named 26 times. He is engaged at length, quoted and answered point by point, though often with ridicule ("Ungereimtheit"). Pray is named 10 times and used as a source more than opposed. Bonfini, the source of the Roman-descent tradition, is named once. Cantemir is not named. The strongest opposing work is engaged and the others are not, so 2. |
| P4 Tone | *2* | About **10** loaded terms in about **13,700** words, about 0.7 per 1,000. National "we": **no**. | The terms: "Ungereimtheit" (of Thunmann's thesis); "menschenscheuer Hirten"; "Einbildung!"; the Roman colonists as a "Geraffel von einem Gesinde"; the language "verdorben"; "teutschen Phlegma"; "böse Folgen des Nationalstolzes"; Slav women who "radebrechen" and are "lüstern"; Gretschan "einfältig". There is also a passage on "Nationalstolz aufgeblasen … Eigennutz", but it is about the ruling estates resisting the sovereign's reforms, not about the Vlachs. A rate below 2 per 1,000 gives 2. Some of the terms describe the Vlachs or their supposed forebears as a group, which the rate does not weigh (see Notes). |

## Notes

1. **Weight of group terms.** P4 counts loaded terms per 1,000 words. It does not distinguish a term aimed at a scholar from one aimed at a people. Here several are aimed at the people whose origin is in question, and the score is the same as for the other two drafts. The author may want P4 to record the target of each term.
2. **Autopsy.** Claims 4 and 26 rest on the author's own travels and observation. The evidence tiers do not provide for this. It is closest to D (contemporary narrative) about his own time.
3. **OCR quality.** The page attributions are ranges, and notes outside "(a)" markers run into the text. Before scoring, the claims should be checked against the page images (BSB or Internet Archive) and the page numbers corrected.
4. **Section number.** The OCR's start of the section shows § 104. Check this against the page image.
5. **No pair yet.** Under the symmetry rule this sheet waits for its counterpart. Maior 1812 is proposed, and it needs a copy.

## Candidate citations (prepared 15 December 2026)

**None has been followed.** A dash means the sentence names no source and no note marker survives in the OCR. The tier is a proposal, for P2.

| # | Index | p. | Claim (short) | Candidate | Tier |
|---|---|---|---|---|---|
| 1 | 1 | 3–5 | The Vlach nation now has little say in its own country, yet must be counted its first people (one word lost in the OCR) | none | – |
| 2 | 10 | 4–6 | Thunmann and those who agree: were not all Roman colonists removed at the end of the 3rd century? | Thunmann 1774 (named) | G |
| 3 | 25 | 9–10 | Even granting Vlachs in Transylvania before Stephen I, history does not mention them before the 10th century, whatever the Anonymus says | the Anonymus, *Gesta Hungarorum* (named) | E |
| 4 | 30 | 11–14 | The author travelled Dacia from the Tisza to the Prut and found no Carpathian refuges | the author's own travels | – |
| 5 | 41 | 12–15 | The Andreanum of 1224 mentions a forest of the Vlachs and Bissen | Andreanum, 1224 (named) | A |
| 6 | 50 | 16 | Only in 1744 were the united Vlachs joined to the other nations, and not as a nation of their own | Benkő, *Transsilvania* (1778), quoted | G |
| 7 | 60 | 17–18 | Béla IV and his successors, Charles Robert and Louis, supported the effort; the bishoprics of Milkow and Argeș | none named in the sentence | – |
| 8 | 70 | 21 | The Byzantines place Vlachs in the Peloponnese, the Pindus and Thessaly ("Great Vlachia") | the Byzantine historians (named generally; marker "(p)") | D |
| 9 | 81 | 25–26 | Kuthen would not have tolerated a Vlach prince in Cumania; now he had to yield to the Tatars | none | – |
| 10 | 90 | 25–26 | Béla's charter of 1247 to the Hospitallers names Lytuoy and Seneslau | the diploma of 1247 (named) | A |
| 11 | 100 | 28 | The chronicle locates Severin two days' journey from Craiova | the Wallachian chronicle (*Letopiseț*), quoted | E |
| 12 | 111 | 31 | They came gradually, not as whole tribes at once | none | – |
| 13 | 121 | 34–35 | Aromanians make up over half of Thrace's population and three-quarters of Macedonia's and Thessaly's | none | – |
| 14 | 130 | 34–35 | Aromanians understand the Dacian Vlachs better than they are understood | none | – |
| 15 | 141 | 36 | Thunmann: no region has suffered more revolutions | Thunmann 1774 (quoted) | G |
| 16 | 152 | 38 | The Aromanian understands the Vlach of Hotin as well as the Vlach of the Mureș and Olt | none | – |
| 17 | 161 | 39 | Words shared by Romanian and Italian beyond Latin may come from Roman peasant speech | Stritter, *Memoriae populorum*, Bulgarica p. 272 (reference run into the text) | G |
| 18 | 170 | 41–43 | *Fratre* and *torna* are no longer used in either language in the old sense | the words compared | C |
| 19 | 180 | 41–43 | Thunmann, in his notes on Schlözer's *Allgemeine nordische Geschichte*, links the Vlachs to the 7th century | Thunmann, quoted from his notes on Schlözer | G |
| 20 | 190 | 45 | Their prince is called Chagan by the Priest of Duklja | the Priest of Duklja (named) | E |
| 21 | 200 | 47 | Part of the Bulgars took up the Thraco-Roman language | none | – |
| 22 | 212 | 50–53 | Vlachs lived on the Haemus, mixed with Bulgars, before Asen's revolt against Isaac Angelos | none | – |
| 23 | 220 | 50–53 | Only part of the Cumans emigrated to Dacia | none | – |
| 24 | 230 | 51–54 | The mixed Romans and Moesians kept speaking Latin among the incoming peoples | none | – |
| 25 | 240 | 55–56 | The Bulgars speak Slavic yet are a "Hungarian" (Ugric) people, as all admit | none | – |
| 26 | 250 | 58 | In a Saxon or Hungarian village the Vlach holds stiffly to his customs | the author's own observation | – |
| 27 | 260 | 59–61 | The Slavs probably never merged with the Romans into one people | none | – |
| 28 | 271 | 62 | In Aromanian the word for "love" is a foreign word, not *amor* or *dragoste* | the words compared (marker "(r)") | C |

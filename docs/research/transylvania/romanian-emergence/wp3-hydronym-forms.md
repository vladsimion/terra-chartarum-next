# WP3: River-name forms (hydronyms)

TCX-113, under epic TCX-87 (W1, Population geography).
- **Where it is defined:** the plan (`romanian-emergence-review-and-plan.md`, §3.1 and §6), working through T-PN's *transmission path* field (`../hypotheses.md`).
- **Where the design comes from:** the grill of 14 December 2026 (Q1–Q10, every recommendation accepted), recorded in ADR 0031.
- **The CND question (plan §8.4):** the author chose on 14 December 2026 not to wait for CND. WP3 ships a reduced fallback, held outside CND.
- **When it was built:** before the Phase 0 gate, by the author's exception of 14 December 2026, on the same terms as WP1, WP2 and WP4. It makes records only; they are all held, and nothing is graded against Q1.

## What the layer is

**Two kinds of row** in `data/layers/hydronym-forms.yaml` (ADR 0031):
- **Forms** (`hf-NNNN`): one dated written form of a river's name in one source, with its locator. A form is Attestation-shaped (river × source × form) and marked `corpus: none`. When CND is accepted, each form gains the id of its CND Attestation and CND becomes canonical.
- **Derivations** (`hd-NNNN`): one transmission path a scholar gives for a river's name (`direct`, `via_slavic`, `via_hungarian`, or `other` with a note). Each rests on textual Evidence citing the scholar. The project adopts no derivation and proposes none of its own (plan §4).

**Files:**
- rows: `data/layers/hydronym-forms.yaml`;
- layer: `layer-000007` (`derived:hydronym-forms`);
- dataset: `dataset-000007`;
- rivers: `place-000009` Mureș, `place-000010` Olt, `place-000011` Someș, `place-000012` Criș, `place-000013` Timiș.

**Scope.** Rivers only. T-PN's other half, the first attestation of Romanian settlement names by county, waits for CND. Slice 1 has the five rivers the ticket names. The author chooses the rest of the "6–10" (for example the Danube, Siret, Argeș, Jiu or Cerna) once WP1 holds the toponymy studies.

## Rules for the rows

- **Dates** are those of the document carrying the form: a text's composition, a charter's issue, an inscription's date. A form known only from a later copy keeps the original's date and says so in `note`.
- **Language** is that of the text the form is read in (Greek, Latin, chancery Latin, Slavonic, Romanian). It is never the name's language of origin, which is what the derivations argue about.
- **Modern names** (ro, hu, de) live on the river Place's `names`, not in rows.
- **Confidence** on a form rates only the identification, "this form names this river". A disputed identification is `contested: true` and allows at most `possible`; `secure` needs a verified locator. On a derivation's Evidence, confidence rates only the attribution, "this scholar gives this path".
- **Nothing is drawn.** Every river is an unlocated Place. The build lists each river and pins nothing. A course gets drawn only from a named basis, decided later.

The gate enforces these (`HYDRONYM-*`).

## Slice 1 (14 December 2026)

Every form was found by Claude in the Internet Archive full text (OCR) of the edition its Source names, and its page and line were read from that text. No person has read the page images, so every locator is `pending` and every row is `possible`. The composition dates are general knowledge, marked `~` where approximate.

| Row | River | Form (language of the text) | Source and locator | Date |
|---|---|---|---|---|
| `hf-0001` | Mureș | Μορήσης (grc) | *De administrando imperio* 40, Bekker 1840, p. 174, l. 7; `source-000031` | 948~–952~ |
| `hf-0002` | Criș | Κρίσος (grc) | the same, p. 174, l. 7 | 948~–952~ |
| `hf-0003` | Timiș | Τιμήσης (grc) | the same, p. 174, l. 6 | 948~–952~ |
| `hf-0004` | Mureș | Marisia (la) | Jordanes, *Getica* §114, Mommsen 1882, p. 87, l. 15; `source-000032` | 551 |
| `hf-0005` | Criș | Grisia (la) | the same, p. 87, l. 15 | 551 |
| `hf-0006` | Timiș | Tibisia (la) | *Getica* §178, p. 104, l. 17, quoting Priscus | 551 |
| `hf-0007` | Olt | Aluta (la) | *Getica* §74, p. 75, l. 12 | 551 |
| `hf-0008` | Timiș | Τίβισκος (grc), **contested** | Ptolemy, *Geography* III.8.1–2, Nobbe 1843, vol. 1, p. 117; `source-000033` | 150~ |
| `hf-0009` | Olt | Ἀλούτα (grc, genitive) | Ptolemy III.8.3, p. 118 | 150~ |

- **What the OCR could not settle.** The DAI's Greek is garbled at Μορήσης (read as Ἰἤορήσης); the facing Latin (*Moreses*) and Bekker's index confirm the line. The Ptolemy page numbers are read from the running head of the next page.
- **Why `hf-0008` is contested.** Ptolemy makes the Tibiskos Dacia's western boundary against the Iazyges, which is where the Tisza runs. Whether he means the Timiș is disputed. Each reading becomes Evidence, with its scholars, once their works are in the registry.
- **Someș has no form yet.** Neither *Samus* nor a medieval form was found in a text that could be opened from here.
- **No derivations yet.** None of the toponymy studies is in the registry (WP1), so slice 1 has no `hd-` rows. Slice 3 adds the first.

## Slice 2 (15 December 2026)

The two classical forms that slice 1 could not read. Both were found by Claude in the Internet Archive OCR of an edition whose Greek reads cleanly, on the same terms as slice 1: pending locators, `possible`.

| Row | River | Form (language of the text) | Source and locator | Date |
|---|---|---|---|---|
| `hf-0010` | Mureș | Μάρις (grc) | Herodotus IV.48.4, Hude 1908 (OCT), vol. 1, l. 5 of its page; `source-000035` | -0439~ to -0424~ |
| `hf-0011` | Mureș | Μάρισος (grc) | Strabo VII.3.13, Kramer 1844, vol. 2, p. 29, l. 8 (Casaubon 304); `source-000036` | 0018~ to 0024~ |

- **The Herodotus page is not read.** The OCR of Hude's text has no page numbers, so the locator gives the chapter, the section by the standard division and the line on its page. A person reads the page number in the images.
- **Both rivers reach the Danube.** Herodotus has the Maris joining the Ister; Strabo has the Marisos flowing through the Dacians into the Danube. The Mureș joins the Tisza. Neither row is marked `contested`, because the identification with the Mureș is the usual one; whether scholars dispute it is for a person to check, as with Jordanes's *Aluta*.
- **No variant at Μάρισος.** Kramer's apparatus for that line notes only Δανούβιον in earlier editions. The Μαρίσου conjecture in the same apparatus belongs to VII.5.2 (the Parisos), not to this passage.
- **Kramer is named from general knowledge.** The Internet Archive record names no editor and the OCR does not show the title page.
- **The Someș still has no form.** *Samus* is not in any classical text found here. Its first medieval form (*Zomus*, in Anonymus) waits for the author's choice of edition.

## Slice 3 (16 December 2026): the first derivations

Every river now has at least one derivation, all from one scholar: Nicolae Drăganu, *Românii în veacurile IX–XIV pe baza toponimiei și a onomasticei* (Bucharest, 1933). It is in the public domain, and its full text is on the Internet Archive. It was added to the registry as `bibliography_entry-000092` with Source `source-000038`. The book is a reply to Melich, *A honfoglaláskori Magyarország* (1925–1929), so it states the competing path for every river it treats. Claude found each section in the OCR and read the page numbers from the running heads. No person has read the page images, so every Evidence has a `pending` locator and is `possible`. The confidence rates only the attribution, "Drăganu gives this path".

| Row | River | Path | Drăganu 1933 | Evidence |
|---|---|---|---|---|
| `hd-0001` | Timiș | `direct` | §94, pp. 244–250: inherited from a Thraco-Dacian *Timiš*, *or*… | `evidence-000140` |
| `hd-0002` | Timiș | `via_slavic` | …continuing a Slavic *Timiš* (p. 250). Not from Hungarian *Temes*. | `evidence-000141` |
| `hd-0003` | Criș | `direct` | §130, pp. 313–319: the etymon is left open; the Romanian form is older than the Hungarian, so it was not given by the Hungarians (p. 319). | `evidence-000142` |
| `hd-0004` | Criș | `via_slavic` | p. 319: if an intermediary is needed, it is a Slavic *Križ* or *Kris*. | `evidence-000143` |
| `hd-0005` | Mureș | `via_slavic` | §215, pp. 496–499: *Mariš* became Slavic *Moriš*, which gave both Romanian *Mureș* and Hungarian *Maros* (p. 498). | `evidence-000144` |
| `hd-0006` | Mureș | `via_hungarian` | p. 498: a re-borrowing from Hungarian, about the 13th century, is "not excluded". | `evidence-000145` |
| `hd-0007` | Olt | `other` | §232, pp. 536–541, and §249, p. 557: inherited as *Alt*, passed to the Hungarians and Saxons, then re-borrowed from Hungarian as *Olt*. | `evidence-000146` |
| `hd-0008` | Someș | `via_slavic` | §201, pp. 474–476: a Thracian *Sam* assimilated to Slavic *som*, or (his preference) a Slavic name in *-eš*; older than *Szamos*. | `evidence-000147` |

- **Two paths from one scholar.** Drăganu leaves two paths open for the Timiș and the Criș, and for the Mureș he allows a second. Each path has its own row and its own Evidence, so neither is promoted over the other in the file. The row's note says which one he prefers, where he says so.
- **The Olt is `other`.** Drăganu's path is a sequence (inherited, then re-borrowed), and none of the three single paths fits it. The note states the sequence.
- **Two rows for the editor to judge.** For `hd-0003`, Drăganu says only that the Romanian form came first, not where it came from; whether that is `direct` is for the editor. For `hd-0008`, his preferred reading makes the name Slavic in origin, not an ancient name passed through Slavic. It is still `via_slavic`, and the note says so.
- **Not recorded: the scholars Drăganu argues against.** Drăganu reports that Melich derives all five Romanian names through Hungarian, and the Hungarian forms of the Criș, Mureș and Someș from a Bulgar-Turkic one. Drăganu reports that the usual view (Weigand, Densusianu, Pușcariu, Kisch) has the Olt through Slavic. These are claims of other scholars, quoted by Drăganu, so they are leads, not Evidence. Each becomes a row with its own Evidence once the scholar's work is read. Melich's book and Kniezsa's *Erdély víznevei* are in the Hungarian Academy's REAL-EOD repository, which refused this session behind a bot challenge.
- **Tibiskos.** Drăganu (p. 244) lists Ptolemy's Τίβισκος among the old forms of the Timiș without discussing the identification. That is not a reading of `hf-0008`, so it is not recorded.

## Still to do

**For the author**

- [ ] Read each form in the page images: confirm the locator, the form as printed, and the composition dates. Then set each locator to `verified` and review its confidence. For `hf-0010`, also read the page number.
- [ ] Decide whether the Maris and Marisos (`hf-0010`, `hf-0011`), which both reach the Danube, are contested identifications of the Mureș.
- [ ] Decide whether Jordanes's *Aluta* (`hf-0007`), placed between the Iazyges and the Roxolani, is a contested identification of the Olt.
- [ ] Choose the further rivers for the "6–10" (Danube, Siret, Argeș, Jiu, Cerna, or others).
- [ ] Decide on release.

**Needs WP1 first**

- [ ] Read Drăganu's sections in the page images (slice 3): confirm each page, set each locator to `verified`, and decide on `hd-0003` (is it `direct`?) and `hd-0008`.
- [ ] Add the other toponymy studies to the registry (Melich, *A honfoglaláskori Magyarország*; Kniezsa, *Erdély víznevei*; Kiss, *Földrajzi nevek etimológiai szótára*; Schramm, *Eroberer und Eingesessene*; Iordan; Poghirc), then record each derivation they give as an `hd-` row or as further Evidence on an existing row. Drăganu 1933 is done (slice 3). Melich and Kniezsa are in REAL-EOD, which needs a person's browser.
- [ ] Record the readings of Ptolemy's Tibiskos (`hf-0008`), each as Evidence citing its scholars.
- [x] Add Herodotus IV.48 (Μάρις) and Strabo VII.3.13 (Μάρισος) from editions whose Greek OCR reads cleanly (slice 2).
- [ ] Add a form of the Someș. *Samus* was not found in a classical text; the first medieval form waits for the Anonymus edition (below).
- [ ] Add the medieval Hungarian-chancery forms (for example *Morisius*, *Zomus*, *Crisius*, *Temes*) and the first Romanian-language forms, from editions the author chooses. Anonymus waits for the author's choice of edition (WP1).

**Later**

- [ ] Decide how a river's course is drawn, and from what named basis (ADR 0031 §3).
- [ ] When CND is accepted, give each form its `attestation` id.

# Essay: Târgoviște: seat, press and frontier

**Essay record**: `content/essay/essay-000002.yaml` (at Outline, held; minted 22 November 2026, promoted to Corpus 25 November 2026, and to Research and Outline 5 December 2026, after the TCX-84 grill)

**Jira**: TCX-84 (Stage III rank 3, epic TCX-79)

**Kind**: article

**Legacy URL**: none

This is a one-page essay spec (CLAUDE.md, "Essays"). It needs no full spec, because it is an essay on the existing framework (spec 003). The Stage III grill (TCX-80) confirmed this on 22 November 2026. Two of its parts come from other Stage III work and are not built here:
- the dated residence intervals of the princely seats (TCX-85, Wallachian slice);
- the place roles of the 1508 Leitourgikon (spec 012, ADR 0021).

## Question and thesis

- **Question** (Concept): What made Târgoviște, for three centuries the princely seat of Wallachia, a place where the three Romanian lands met? And how much of its later image as a national capital is evidence, how much contemporary representation, and how much later myth?
- **Thesis** (on the record since the grill; tested from Research): Târgoviște mattered as a princely seat and a frontier, not as a capital in the modern sense. Its press, its monasteries and its routes to Brașov and the Danube tied Wallachia to Transylvania and Moldavia, and its standing as "the old capital" is largely a 19th- and 20th-century reading.
- **Hypotheses** (on the record):
  - **H1, seat:** Târgoviște was the prince's seat by residence, not a capital with institutions independent of the court. *Weakened by* offices or archives at Târgoviște that kept working while the prince lived elsewhere, before Bucharest's rise.
  - **H2, capital:** Târgoviște was a fixed capital from the 15th century, and the later "old capital" image reflects that. *Weakened by* residence intervals (TCX-85) showing the court regularly away from Târgoviște, and no institutions independent of the court.
  - A third, on ties across the Carpathians compared with Argeș and Bucharest, is held back as an open question: the corridor layer is editorial, and nothing compares the seats yet.

## Structure (Outline)

1. **Opening:** Mercator's 1589 label, *"Targouisco vel Teruis sedes Vaiuode"* ("Târgoviște, or Tervis, seat of the voivode"; Evidence 26, the reading checked on the image by Vlad Simion, 5 December 2026).
2. **Seat:** H1 against H2, and the alternation with Argeș and Bucharest (`seats-timeline`, once TCX-85 has intervals).
3. **Press:** Dealu 1508, Ljubavić 1545 and 1547, and Coresi's first Târgoviște work (spec 012). Where a book was made is kept apart from where its copies are held (ADR 0021).
4. **Frontier:** the Brașov corridor and the Danube road (`layer-000001`).
5. **After the seat:** the history stops when Târgoviște stops being the seat (c. 1714 on the current envelope). The "old capital" image of the 19th and 20th centuries is treated as reception, with the later texts as `historiographical` sources. The comparative history of 1700–1850 belongs to the Stage II essay "Between Three Empires".

Rovine gets one sentence, in section 2 or 4, marked disputed, and no Evidence record. The essay has no comparative chapter on rulers: they appear only where they bear on the seat, for example as the authors of charters. A possible closing is the walk up to Dealu (see Interactions).

## Rooms

- **Primary**: City
- **Secondary** (up to two): Road (the Brașov–Târgoviște–Brăila corridor); Archive (the 1508 press and its copies)

## Maps and rights

The collection holds no map of Târgoviște before c. 1570. The candidates come from the Stage III map-witness work (TCX-83) and the after-1570 list in the programme: the Stolnic Cantacuzino map of Wallachia (Padua, 1700) and Specht's Austrian military survey.

| Map record | Shown or source-only | Rights state | Blocking? |
|---|---|---|---|
| `map-000001`, Mercator, *Walachia, Servia, Bulgaria, Romania* (Duisburg, 1589), held | **shown: the essay's figure** (grill, 5 December 2026). The sheet names Târgoviște as the voivode's seat (Evidence 26) | No known copyright restrictions (Library of Congress, World Digital Library); `reproduction_cleared: false`, to clear before Publish (`RIGHTS-CLEARED`) | No: it has a rights state, which is all `ESSAY-CORPUS` needs |

The Cantacuzino map (1700) stays a candidate, not in the corpus, and the Padua print itself has no map record. The BnF copy on Wikimedia Commons proved to be Marco Antonio Gigli's reduction of it, printed in Venice in 1718. That sheet has a held record since 6 December 2026 (`map-000002`, public domain). It labels Târgoviște "TERGOVISTO" beside a large towered vignette marked with the legend's "Ville grosse" symbol, and Dealu Monastery on the hill above it as "Dal". Vlad Simion checked these readings, the cartouche and the imprint on the image on 6 December 2026.

**Next step, checked 23 November 2026:** the essay is at Concept, and the only stage it can move to is Corpus (stages are never skipped). `npm run registry -- promote tc:tc:essay:essay-000002 Corpus --by <person> --check` fails on one check: `ESSAY-CORPUS`, *maps: at least one map in the corpus*. It needs a map record with a rights state in the essay's `maps`. No Wallachian map has a record yet. The Cantacuzino map's rights could not be read on Commons that day (the API refused the request for rate), so no rights state was written. Once the author chooses the corpus and its records exist with rights, the promotion is the author's to run. **Update (23 November 2026, evening):** Mercator's 1589 map of Wallachia now has a held record with a rights state (`map-000001`, from the Library of Congress). If the author takes it into the corpus by adding it to the essay's `maps`, `ESSAY-CORPUS` passes. Whether the sheet names Târgoviște is not yet read. The Cantacuzino map is still without a record: the Library of Congress holds no copy, and Commons refused the request. The open questions are now on the record too (`open_questions`), as Research will require. **Done (25 November 2026):** the author took Mercator 1589 into the corpus, and the essay was promoted to Corpus by Vlad Simion with every entry check passing. **Next, Research:** `ESSAY-RESEARCH` needs Evidence records for the argument, each with a locator, and the `open_questions` list (already present). **Done (5 December 2026):** after the TCX-84 grill, the essay was promoted to Research by Vlad Simion, with evidence 16–20 and 26 and hypotheses H1 and H2; every entry check passed. **Next, Outline:** `ESSAY-OUTLINE` needs the thesis, which is on the record; **Done (5 December 2026):** promoted to Outline by Vlad Simion, every entry check passing (lifecycle `verified`). TCX-84's target stage is reached once this is on `main` with `gate` green. **Next, Draft:** `seats-timeline` is declared once TCX-85 gives Târgoviște an interval from a charter; then the `.mdx` body.

## Interactions

| Interaction id | Component | Question it answers | Evidence |
|---|---|---|---|
| seats-timeline | Timeline | When was the prince at Argeș, Târgoviște or Bucharest? | from TCX-85 (residence intervals); declared once Târgoviște has at least one interval from a charter, and before Draft. The shared Timeline plots single years only; whether it gains spans (a spec 009 amendment) is decided at Build (TCX-85 grill, 9 December 2026) |
| dealu-walk | (static sequence, no new component) | What lies between the town centre and Dealu on the hill? | to be gathered; a planned closing, undeclared. It becomes a candidate once Dealu has a location from a cited source, and is dropped if Dealu is still unlocated at Draft |

Neither interaction needs a new component. If one proves to, that part gets its own spec.

## Port or rewrite

- [ ] Faithful port of the legacy text
- [x] Rewrite: there is no legacy essay on Târgoviște. It is a new essay.

## Acceptance (what "Done" means for this essay)

The story is Done when the essay record reaches the stage below on `main` with `gate` green.

- [x] **Target stage**: Outline, for Stage III's first slice: the question, the thesis with what would weaken it, the structure, and each interaction declared once its evidence exists, and before Draft (changed in the grill, 5 December 2026, so that Outline does not wait on TCX-85's charters). Publish is a later story, once TCX-85's Wallachian slice and spec 012 are in. *Reached 5 December 2026: #236 merged to `main` (5603b3d) with `gate` green; TCX-84 Done.*
- [x] Every stage's entry conditions are met (`npm run registry -- promote essay-000002 <stage> --by <person> --check`): Concept, Corpus, Research and Outline each passed at promotion
- [x] No held entity leaks (`registry scan` on the built site): the leak scans in CI pass on `main` at 5603b3d
- [ ] At Publish, a `legacy_url` gives exactly one redirect rule: not applicable, as there is no legacy page

## Scope rules (from the ticket and the programme)

- **Three layers kept apart:** historical evidence, contemporary representation and later myth. Each claim's layer is carried by its `analytical_dimensions`, with no new field: evidence by the empirical dimensions (`historical`, `political`, `geographical`), representation by `historiographical` (plus `geographical` for maps), myth by `mythological` and `historiographical`. The body says the layer in prose.
- **Târgoviște was never a capital of modern Romania** (Bucharest from 1862). The essay says "princely seat" (GLOSSARY.md), not "capital", unless quoting.
- **Battle sites are marked confirmed or disputed.** Rovine is disputed.
- **Rulers get at most one comparative chapter** (Vlad III and Stephen the Great, as the external drafts proposed).
- **Dealu Monastery is part of the seat's landscape,** a few kilometres above the town. The 1508 book is attributed to Dealu, not to the town. That distinction is ADR 0021's `produced_at` with `basis: attributed`.
- **Dates:** from Stage III's corrected list. Bucharest is first attested in 1459, in a charter of Vlad III. Every date from the external drafts stays pending until it is traced to an original.

## Open questions

They are on the record (`open_questions`), revised in the grill:
- Is "seat, press and frontier" the final title? Kept until Draft.
- What else joins the corpus (Cantacuzino, Specht)?
- Which DRH B charters test H1 and H2?
- Were Târgoviște's ties across the Carpathians stronger than Argeș's or Bucharest's? (The held-back third hypothesis.)
- Where is Dealu Monastery, from a cited source?

## Grill record (TCX-84, 5 December 2026)

| # | Question | Decision |
|---|---|---|
| 1 | Opening | Mercator's 1589 label; the walk up to Dealu as a possible closing |
| 2 | The Mercator reading | Minted as Evidence 26 (with its entry and Source), `proposed_by: ai`; Vlad checked it on the image the same day (*Teruis*), and the locator is verified |
| 3 | Title | "Seat, press and frontier" kept until Draft |
| 4 | Hypotheses | H1 (seat) and H2 (capital); the cross-Carpathian one held back as an open question |
| 5 | The three layers | Carried by `analytical_dimensions`; no new field |
| 6 | Vocabulary | "Princely seat" added to GLOSSARY.md |
| 7 | End date | The history stops when Târgoviște stops being the seat; the later image is reception |
| 8 | Rovine | One sentence, marked disputed, no Evidence record |
| 9 | Figure | Mercator 1589; `reproduction_cleared` before Publish |
| 10 | Tier | `research_essay` kept |
| 11 | Evidence at Research | 16–20 and 26; no residence claim until a charter is read, with DRH B named as an open question |
| 12 | Outline before TCX-85 | Yes, without interactions; `seats-timeline` declared before Draft |
| 13 | `dealu-walk` | A planned closing, undeclared until Dealu is located |
| 14 | Rulers | No comparative chapter |
| 15 | Structure | The five sections above |
| 16 | Thesis | The wording above, on the record |
| 17 | Open questions | Revised as above |
| 18 | Promotions | Claude runs the checks; each promotion waits for Vlad's go |

Programme note for Stage II. Published 2026-11-28 as page 49086474 under Projects — Active Research & Implementation Programmes, and registered in that index's 2026-11-28 reconciliation checkpoint (version 13). Version 1 from main at 92dd5a9; version 2, after the TCX-95 grill, from main at 8f9f7bb; version 3, published 2026-12-09 from main at adca57a, carries the statuses reconciled with Jira (#244); version 4, published 2026-12-14 from main at 8c6b7d6 (#273), adds the WP numbers to the work-package table and the WP1, WP4 and WP2 bullets and the T-LX grill to section 6. The text below is what was published (the page opens with an info panel holding the first two paragraphs).

**Status:** Phase 0 open, not being worked (epic TCX-67, To Do since 9 December 2026). TCX-74, TCX-76, TCX-78 and TCX-95 (the module's grill) are Done; TCX-75 and TCX-77 are To Do until their copies are read; the Phase 0 gate is not passed yet. Phases 1–3 are To Do. **Owner:** Vlad. **Jira:** TCX-67 (Phase 0) and the Phase 1–3 epics TCX-87 to TCX-94. **Updated:** 9 December 2026.

This page summarises Stage II and points to the repository, where its working files live. It sets no priority: Vlad decides the order on evidence, context and resources. All locators are `pending` unless marked otherwise (constitution Principle VI).

## 1. Where Stage II sits

Terra Chartarum Next runs in **programme stages** (`GLOSSARY.md`): **I Dacia** (the v1 anchor, Terra Sigillata · Lapidarium Dacicum, published 18 November 2026), **II Transylvania** and **III Wallachia and Moldavia** (page 47120387, epic TCX-79). Stage II runs in Phases 0–3. One analytical framework governs every stage and phase: constitution 1.1.0 Principle XI, ADR 0020 and `FRAMEWORK.md` (Decision Log TC-D044). The framework was first written for this programme.

## 2. The programme

The programme document is "Transylvania, Wallachia and Moldavia: The Making of Historical Territories". It is kept outside the repository; `FRAMEWORK.md` holds its method, and the repository files below hold its Phase 0 work.

- **Core:** a critical, multi-dimensional assessment of the Hungarian Academy's *Erdély története* (Köpeczi, gen. ed., 1986) and its derivatives, read against the comparative control text, Pop, Nägler and Magyari, *The History of Transylvania* (cited in its 2018 English edition).
- **Rules carried from the earlier critique:** every citation names its edition, year and page; the cautious middle position gets no default advantage; presence, sovereignty and identity are kept apart, and evidence for one is not evidence for another.
- **Also in scope:** a Nicolae Iorga case study, and a comparative essay "Between Three Empires" (the Romanian lands, 1700–1850). Hungarian counterpart case studies are not planned.
- **Review:** a reviewer from each tradition, Romanian and Hungarian, has agreed to read the flagship draft.

## 3. Phases and Jira

| Phase | Epic | Scope |
|---|---|---|
| 0 | TCX-67 | Foundations: edition register, bibliography verification, schema and bias-audit rubric, competing hypotheses |
| 1 | TCX-87 (W1) | Population geography, c. 106–1200 |
| 1 | TCX-88 (W2) | Administrative geography, c. 1000–1920, with W2.1 Northern Transylvania 1940–45 as a nested Atlas layer |
| 1 | TCX-89 (W4) | Cartographic corpus, c. 1500–1800 |
| 2 | TCX-90 (W3) | Confession and society |
| 2 | TCX-91 (W5) | Historiography and memory, 1700–present |
| 2 | TCX-92 (Q) | Quantitative tests |
| 2 | TCX-93 (C) | Comparative control |
| 3 | TCX-94 (P) | Essays and Atlas |

## 4. Phase 0: where it stands

The gate (TCX-67): edition register complete; bibliography verified; schema and bias-audit rubric approved; hypotheses written with what would weaken them. **Not passed yet** (`phase-0-gate.md`, 23–24 November 2026).

| Story | State | What is left |
|---|---|---|
| TCX-74 Stage II epics | Done | — |
| TCX-75 Edition register | To Do | Ten editions recorded with sigla (`ET1986 I, 412`). Copies of the four collation witnesses (ET1986, ERT1989, HT1994, HT2001) are located. "Copy consulted" is empty in every row until a person has read the copy. A reading worksheet for the five rows the gate needs locates the three collation passages in each witness (16 December 2026). |
| TCX-76 Bibliography verification | Done | Accepted 24 November 2026. |
| TCX-77 Bias-audit rubric | To Do | Rubric approved 24 November 2026; the ET1986 test sheet is scored. The IT2003 sheet needs a copy of *Istoria Transilvaniei* vol. I, which is not online. |
| TCX-78 Competing hypotheses | Done | Approved 23 November 2026. Some cut-off dates and thresholds are fixed before Phase 1 grading starts. |
| TCX-95 Grill: Romanian-emergence module | Done | Grilled 28 November 2026 (ADR 0024). Its work moved to the Phase 1–3 epics (section 6). |

## 5. Competing hypotheses

Five research questions, each with its hypotheses, what would weaken each, and an *indeterminate* outcome that must also earn its place on evidence (`hypotheses.md`):

- **Q1** Population north of the Danube, 271 to c. 1200 (H1.1–H1.5, H1.0)
- **Q2** Transylvania as a distinct political and administrative unit
- **Q3** Estates, religions, economic roles and language groups
- **Q4** How cartographers named, bounded and subdivided Transylvania, c. 1500–1800
- **Q5** The national narratives and the 1986–89 controversy

Every "weakened by" line names a test or a source class. The programme's tests are T-ON (native Dacian names in inscriptions), T-SD (settlement density), T-PN (place-name layers, with a transmission path for each major river-name), T-DS (demographic series) and T-CN (cartographic naming and borders, with a copying tree), with T-LX (Romanian–Albanian shared vocabulary) added on 28 November 2026.

## 6. Module: the emergence of Romanian

Decided by Vlad on 28 November 2026 and grilled the same day (TCX-95; ADR 0024): a module on the emergence of Romanian and the Dacian question. It treats the debate's historiography and cartography; it does not try to settle a linguistic question. Files: `docs/research/transylvania/romanian-emergence/`.

- **Question:** how have maps, names and texts been used, from Ptolemy to Köpeczi, to place the emergence of Romanian in space, and what does the surviving evidence allow us to locate?
- **Hypotheses:** Q1 (H1.1–H1.5, H1.0). The module keeps no set of its own (Principle V).
- **No spec of its own.** Its work packages land in the Phase 1–3 epics:

| Work package | Epic |
|---|---|
| Corpus: the module's sources, tiered (WP1, TCX-111); Vlach mentions, 6th–13th centuries (WP4, TCX-112; ethnonym mentions, ADR 0030); river-name forms (WP3, TCX-113; through T-PN; held outside CND, ADR 0031) | W1, TCX-87 |
| "Dacia" as a moving name (Ptolemy, the Tabula, the Trajanic province, the late-Roman Dacias, humanist and Ortelian Dacia, Honterus, Lazius) (WP2, TCX-114) | W4, TCX-89 |
| Historiography from Sulzer and Rösler to Köpeczi and Pop–Nägler (WP6, TCX-115) | W5, TCX-91 |
| Substrate consensus register (WP5, TCX-96); T-LX lexical test (TCX-97) | Q, TCX-92 |
| The essay, on a one-page essay spec; first in the Stage II reading order, before the Köpeczi critique (WP7, TCX-116) | P, TCX-94 |

- **Substrate consensus register (WP5):** how far the "Dacian substrate" depends on who is counting. Five sources' verdicts on 40 pilot words, scored for agreement (Krippendorff's α, Gwet's AC1). It is a *research register*, not registry records. The full study is released as a Dataset at the version its analysis ran on, and the essay's computed results cite that Dataset; a statement about one word or one source's verdict is an Evidence record (ADR 0024). The five pilot sources all work in the Romanian tradition, so findings say so, and a sixth rater from outside it is added before the full study. The pilot may be coded before the Phase 0 gate passes (a stated exception); its results are read against Q1 only once the Phase 1 thresholds are fixed.
- **WP1 corpus (TCX-111):** started before the Phase 0 gate by Vlad's exception of 9 December 2026, because it makes records only. The public-domain primary and historiographical sources were recorded from Internet Archive catalogue metadata: Theophylact, Theophanes, Kekaumenos, Rösler and Sulzer. On 14 December 2026 six modern works were recorded from BnF catalogue records: Maiden et al. (2021), the *CAH* III.1 volume that holds Polomé's chapter, Du Nay (1996 revised edition), Boia (2001), Madgearu (2005) and Xenopol (1884). The remaining modern works (Friedman & Joseph, Russu, Brâncuș, Boerescu, Ungureanu) are not in that catalogue and wait for another catalogue or the author's copies; Rosetti, Sala and Anonymus wait for the author's choice of edition (BnF holds five editions of Anonymus, listed in the work list). A second pass the same day read the Internet Archive's OCR full text. It proposed locators for the three WP4 passages (still `pending`), found Theophanes vol. 2 as a separate item dated 1885, and noted Kekaumenos's origins excursus (p. 74) as a lead for WP6. A third pass (16 December 2026) brought the work list up to date with WP2: Ptolemy, the Tabula Peutingeriana, the *Parergon* and Lazius (chosen by Vlad, recorded for WP2) carry tier F, proposed by Claude at the editor's request. It also found the edition of Neacșu's letter (1521) in *DRH B* II (1972), no. 209, a volume already recorded for the Stage III princely seats. Whether the letter gets its own Source, and whether it stays in WP1 or goes to Stage III, are Vlad's to decide. Evidence tiers are the editor's. Work list: `romanian-emergence/wp1-corpus.md`.
- **WP4 Vlach mentions (TCX-112):** grilled on 14 December 2026 (Q1–Q16, ADR 0030) and built before the Phase 0 gate by Vlad's exception of that day, on the same terms as WP1: records only, held, nothing graded. A passage placing the Vlachs (`ethnonym`) or Romance speech (`speech`) is an authored row of `data/layers/vlach-mentions.yaml`, judged by six `MENTION-*` rules and drawn by a derived layer from the public view. Slice 1 holds two rows proposed by AI, both `possible` and held: the 587 episode (contested) and Kekaumenos on the Vlachs of Thessaly. Both places are unlocated regions, so nothing is drawn yet. Slice 2 (the same day) adds the four Byzantine authors the grill named. Skylitzes (in Cedrenus), Kinnamos, Niketas Choniates and Anna Komnene were recorded in WP1 from the title pages in the Internet Archive full text. Their passages became seven more rows (`vm-0003`–`vm-0009`), among them the Vlachs of the Haemus in 1185 and a passage on the Vlachs' speech. The rows were found and their locators proposed from the OCR text. They are all `possible`, held and unlocated, so nothing is drawn yet. Slice 3 (15 December 2026) reads Choniates after 1185 from the same OCR. Five rows (`vm-0010`–`vm-0014`) place the Vlachs at named sites: Chrysos "a Vlach by birth" at Prosakon, and Vlach captives there (1199); Vlachs about Adrianople and breaking into Serres (1205); Vlach armies marching on Didymoteichon (1206). All are `possible` and held, and their four places are unlocated, so nothing is drawn yet. Two further candidates are left for Vlad. Plan: `romanian-emergence/wp4-vlach-mentions.md`.
- **WP2 "Dacia" as a moving name (TCX-114):** grilled on 14 December 2026 (Q1–Q11). It was built before the Phase 0 gate by Vlad's exception of that day, on the same terms as WP1 and WP4: records only, held, nothing graded.
  - **The layer:** one ordinary layer (`layer-000006`, `data/layers/dacia-name-extents.geojson`) with one feature per stage of the name. Its Evidence carries `geometry_provenance`: `georeferenced_trace` for the maps, `scholarly_reconstruction` for Ptolemy's outline and the Roman units, which cite the Barrington Atlas.
  - **Undrawn features:** a feature with no named basis keeps `geometry: null`. The Atlas build now lists such a feature and does not draw it (spec 005 build-outputs contract).
  - **Slice 1:** nine features proposed by AI, all `possible`, all held and all undrawn, with eight Evidence records. Barrington was recorded from its BnF catalogue record. The 1556 Lazius map is not in BnF, so the Lazius stage waits for the author's choice of work.
  - **Lazius (14 December 2026):** BnF does not hold the 1556 map, and none of its Lazius holdings is scanned. Vlad chose Lazius's *Hungariae descriptio* as Ortelius printed it in the 1570 *Theatrum*, in the David Rumsey Map Collection's copy (CC BY-NC-SA 3.0). It was recorded as `bibliography_entry-000084`, `source-000030` and `evidence-000081`, all held. `dn-0009` is now dated 1570. Like the Tabula and Honterus, it is removed if, on reading, it does not write "Dacia".
  - **Readings (14 December 2026), proposed by AI and to verify:** Ptolemy's manuscript map, the Parergon (three Dacias, all north of the Danube) and Lazius (Dacia mediterranea over Transylvania, Dacia Alpestris over Wallachia) write "Dacia". Honterus 1532 does not, so Vlad removed `dn-0008` and its Evidence. Each map stays one feature, its several Dacias in `form`. The Tabula never names the land, across all of segments VII and VIII (read from the omnesviae.org IIIF image), but it names the Dacians as "Dagae". Vlad kept `dn-0002` on that basis, widening Q10 to the Dacian name of the land or the people. Ortelius's 1595 text names Lazius as a source for Dacia Alpestris.
  - **Plan:** `romanian-emergence/wp2-dacia-moving-name.md`.
- **WP3 river-name forms (TCX-113):** plan §8.4 settled by Vlad on 14 December 2026: WP3 does not wait for CND. Grilled the same day (Q1–Q10, ADR 0031) and built before the Phase 0 gate on the same terms as WP1, WP2 and WP4: records only, held, nothing graded. Each written form of a river's name is an Attestation-shaped row of `data/layers/hydronym-forms.yaml`, marked `corpus: none` until CND is accepted. Each scholar's transmission path (`direct`, `via_slavic`, `via_hungarian`, `other`) is a cited derivation row, and none is adopted. Seven `HYDRONYM-*` rules judge the rows. Slice 1 holds nine forms of the Mureș, Olt, Criș and Timiș from the DAI, Jordanes and Ptolemy, found by AI in the editions' OCR, all `possible` with pending locators. Slice 2 (15 December 2026) adds the Mureș in Herodotus IV.48 (Μάρις, Hude 1908) and Strabo VII.3.13 (Μάρισος, Kramer 1844), held on the same terms. Slice 3 (16 December 2026) adds the first derivations: eight rows for all five rivers, from Drăganu, *Românii în veacurile IX–XIV* (1933), found by AI in the book's OCR and held on the same terms. Where Drăganu leaves two paths open, each has its own row. Melich's paths and the other toponymy studies wait until their own works are read. The Someș has no form yet (its first medieval form waits for the Anonymus edition), and nothing is drawn. Plan: `romanian-emergence/wp3-hydronym-forms.md`.
- **WP6 historiography (TCX-115):** drafted before the Phase 0 gate by Vlad's exception of 15 December 2026. The exception covers bias-audit sheets for the public-domain works that can be read online. The sheets are drafted by AI and left unscored. No Source records a `bias_audit[]` entry for them, and nothing is used until a person has scored each sheet and its pair. There are four drafts, in two pairs:
  - Rösler 1871, ch. III (30 claims), paired with Xenopol 1885, ch. II (30 claims). Xenopol is on the French edition, because no copy of the 1884 Romanian original was reachable.
  - Sulzer 1781, vol. II, on the origin of the Vlachs (30 claims), paired with Maior 1812, ch. X, his reply to Sulzer (30 claims). Maior's sample is drawn from an AI transcription of the Library of Congress page images, because the scan's OCR is unusable.

  The first three are sampled mechanically from Internet Archive OCR with `bias-audit/tools/sample_claims.py`. Each sheet proposes context and practice scores and lists candidate citations, none of them followed. On 15 December 2026 Vlad amended the rubric's sampling rule in `FRAMEWORK.md`: a unit of fewer than 300 sentences takes every n-th sentence, where n is the sentence count divided by 30, rounded down. Xenopol and Sulzer were redrawn at steps 6 and 9, and Maior's 45-sentence chapter at step 1.

  The drafts raise open questions, set out in each sheet's Notes: claims about scholarship, note markers lost in the OCR, autopsy having no tier, and whether *ad hominem* testimony counts as a factual claim. Tone separates only the Maior–Sulzer pair. Sulzer's Internet Archive identifiers were corrected (`geschichtedestr01sulzgoog` is vol. 3).
- **T-LX:** the lexical test Q1's H1.1 asks for: the Romanian–Albanian shared non-Latin items in Orel (1998), with Brâncuș as a second check, classed by domain and by whether contact is required. Vlad does the classing and sets the "long contact" share in `hypotheses.md` before Phase 1 grading. Grilled on 9 December 2026 (TCX-97, Q1–Q17): one row per root, classed `contact`, `common` or `undecided`; the share is contact over contact plus common, reported with bounds for the undecided roots; the threshold line is written before any root is classed, and the validator refuses classes dated earlier; a blind 20% re-class at least 14 days later. Plan `romanian-emergence/tlx-lexical-test.md`; the empty register, its codebook and R tooling in `romanian-emergence/tlx-register/`. The candidate list waits for Orel's copy.

## 7. Sources

- Repository (at `main`): [FRAMEWORK.md](https://github.com/vladsimion/terra-chartarum-next/blob/main/FRAMEWORK.md), [ADR 0020](https://github.com/vladsimion/terra-chartarum-next/blob/main/docs/adr/0020-one-analytical-framework.md), [GLOSSARY.md](https://github.com/vladsimion/terra-chartarum-next/blob/main/GLOSSARY.md).
- Phase 0: [phase-0-gate.md](https://github.com/vladsimion/terra-chartarum-next/blob/main/docs/research/transylvania/phase-0-gate.md), [edition-register.md](https://github.com/vladsimion/terra-chartarum-next/blob/main/docs/research/transylvania/edition-register.md), [bibliography-verification.md](https://github.com/vladsimion/terra-chartarum-next/blob/main/docs/research/transylvania/bibliography-verification.md), [hypotheses.md](https://github.com/vladsimion/terra-chartarum-next/blob/main/docs/research/transylvania/hypotheses.md), [bias-audit/](https://github.com/vladsimion/terra-chartarum-next/tree/main/docs/research/transylvania/bias-audit).
- Module: [romanian-emergence/](https://github.com/vladsimion/terra-chartarum-next/tree/main/docs/research/transylvania/romanian-emergence), [ADR 0024](https://github.com/vladsimion/terra-chartarum-next/blob/main/docs/adr/0024-research-registers-and-computed-results.md).

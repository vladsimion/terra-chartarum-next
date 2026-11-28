Programme note for Stage II. Published 2026-11-28 as page 49086474 (version 1) under Projects — Active Research & Implementation Programmes, from main at 92dd5a9, and registered in that index's 2026-11-28 reconciliation checkpoint (version 13). The text below is what was published (the page opens with an info panel holding the first two paragraphs).

**Status:** Phase 0 in progress (epic TCX-67). TCX-74, TCX-76 and TCX-78 are Done; TCX-75 and TCX-77 are In Progress; the Phase 0 gate is not passed yet. Phases 1–3 are To Do. **Owner:** Vlad. **Jira:** TCX-67 (Phase 0) and the Phase 1–3 epics TCX-87 to TCX-94. **Updated:** 28 November 2026.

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
| TCX-75 Edition register | In Progress | Ten editions recorded with sigla (`ET1986 I, 412`). Copies of the four collation witnesses (ET1986, ERT1989, HT1994, HT2001) are located. "Copy consulted" is empty in every row until a person has read the copy. |
| TCX-76 Bibliography verification | Done | Accepted 24 November 2026. |
| TCX-77 Bias-audit rubric | In Progress | Rubric approved 24 November 2026; the ET1986 test sheet is scored. The IT2003 sheet needs a copy of *Istoria Transilvaniei* vol. I, which is not online. |
| TCX-78 Competing hypotheses | Done | Approved 23 November 2026. Some cut-off dates and thresholds are fixed before Phase 1 grading starts. |

## 5. Competing hypotheses

Five research questions, each with its hypotheses, what would weaken each, and an *indeterminate* outcome that must also earn its place on evidence (`hypotheses.md`):

- **Q1** Population north of the Danube, 271 to c. 1200 (H1.1–H1.5, H1.0)
- **Q2** Transylvania as a distinct political and administrative unit
- **Q3** Estates, religions, economic roles and language groups
- **Q4** How cartographers named, bounded and subdivided Transylvania, c. 1500–1800
- **Q5** The national narratives and the 1986–89 controversy

Every "weakened by" line names a test or a source class. The programme's tests are T-ON (native Dacian names in inscriptions), T-SD (settlement density), T-PN (place-name layers, with a transmission path for each major river-name), T-DS (demographic series) and T-CN (cartographic naming and borders, with a copying tree).

## 6. Module in preparation: the emergence of Romanian (pre-grill)

Decided by Vlad on 28 November 2026: a module on the emergence of Romanian and the Dacian question, placed in Stage II before the Köpeczi critique. It treats the debate's historiography and cartography; it does not try to settle a linguistic question. Files: `docs/research/transylvania/romanian-emergence/`.

- **Question:** how have maps, names and texts been used, from Ptolemy to Köpeczi, to place the emergence of Romanian in space, and what does the surviving evidence allow us to locate?
- **Work packages:** "Dacia" as a moving name (Ptolemy, the Trajanic province, Dacia Aureliana, humanist and Ortelian Dacia); a river-name attestation layer (waits for CND); Vlach attestations, 6th–13th centuries; a substrate consensus register; the historiography from Sulzer and Rösler to Köpeczi and Pop–Nägler.
- **Substrate consensus register (WP5):** how far the "Dacian substrate" depends on who is counting. Five sources' verdicts on 40 pilot words, scored for agreement between sources (Krippendorff's α, Gwet's AC1). The dataset is built and not yet coded; R validation with `testthat` is in place.
- **To settle in the grill:**
  - The module's own hypotheses (H0–H3) restate Q1's H1.0–H1.3. They should be mapped onto Q1, not kept as a second set (Principle V).
  - Q1's H1.1 asks for a lexical test of the Romanian–Albanian shared vocabulary. The register already records an Albanian-cognate attribute for each word (Orel), so it may supply that test.
  - Whether the register's verdicts become Evidence records with `analytical_dimensions`, as `DIM-MISSING` requires from Stage II Phase 1.

## 7. Sources

- Repository (at `main`): [FRAMEWORK.md](https://github.com/vladsimion/terra-chartarum-next/blob/main/FRAMEWORK.md), [ADR 0020](https://github.com/vladsimion/terra-chartarum-next/blob/main/docs/adr/0020-one-analytical-framework.md), [GLOSSARY.md](https://github.com/vladsimion/terra-chartarum-next/blob/main/GLOSSARY.md).
- Phase 0: [phase-0-gate.md](https://github.com/vladsimion/terra-chartarum-next/blob/main/docs/research/transylvania/phase-0-gate.md), [edition-register.md](https://github.com/vladsimion/terra-chartarum-next/blob/main/docs/research/transylvania/edition-register.md), [bibliography-verification.md](https://github.com/vladsimion/terra-chartarum-next/blob/main/docs/research/transylvania/bibliography-verification.md), [hypotheses.md](https://github.com/vladsimion/terra-chartarum-next/blob/main/docs/research/transylvania/hypotheses.md), [bias-audit/](https://github.com/vladsimion/terra-chartarum-next/tree/main/docs/research/transylvania/bias-audit).
- Module: [romanian-emergence/](https://github.com/vladsimion/terra-chartarum-next/tree/main/docs/research/transylvania/romanian-emergence).

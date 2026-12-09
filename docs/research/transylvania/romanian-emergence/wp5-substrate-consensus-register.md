# WP5 — Substrate consensus register: implementation plan

**Status**: Grilled (TCX-95, 2026-11-28; ADR 0024) · **Date**: 2026-11-28 · **Parent**: `romanian-emergence-review-and-plan.md` · **Placement**: Stage II, as a module that comes before the Köpeczi critique (decided by Vlad, 2026-11-28)
**Framework**: `FRAMEWORK.md` (Principle XI). Every locator is `pending` until Vlad has read the pages (Principle VI). No word list or attribution below is evidence until it has been coded from the source.

---

## 1. Question and claim

**Historical question (Principle I):** How far does the Romanian "Dacian substrate" depend on which scholar is counting it, and do the attributions group into schools of thought?

**What the register can show:** the structure of scholarly opinion. **What it cannot show:** which etymology is correct. The essay must say this plainly.

## 2. Design

| Element | Definition |
|---|---|
| Item | A Romanian lemma (citation form; Aromanian, Megleno-Romanian and Istro-Romanian forms recorded as attributes) |
| Rater | A source: one work by one author or team, not one person. An author's later work is a separate rater, and the link between the two is recorded |
| Rating | The **primary** origin the source assigns, plus any alternatives it gives and the strength of its hedging |
| Missing | "Not treated" is coded as missing (NA), **never** as "not substrate" |

**Origin categories (nominal; codebook in §5):**
`SUB-DAC` Dacian / Thracian / Daco-Moesian, named explicitly · `SUB-PRE` pre-Roman or autochthonous with no named language · `LAT` Latin · `SLV` Slavic · `ALB` borrowed from Albanian · `GRK` Greek · `HUN` Hungarian · `OTH` other named source (Celtic, Alpine, Germanic, Turkic…) · `UNK` origin stated as unknown.
**Hedge (ordinal, a secondary analysis):** 3 asserted · 2 probable · 1 possible / tentative · 0 mentioned without commitment.
**Binary collapse (sensitivity analysis):** substrate (`SUB-DAC` + `SUB-PRE`) vs not.

## 3. Sources (raters)

These are candidates. Before the full run, each one is checked for edition, availability and whether its verdicts are explicit enough to code.

| ID (prov.) | Source | Role | Notes to verify |
|---|---|---|---|
| R-HAS | Hasdeu, *Etymologicum Magnum Romaniae* (1886–98) | Ancestor of the tradition | Covers only part of the alphabet; use for the genealogy, possibly not as a rater |
| R-PHI | Philippide, *Originea românilor* (1923–28) | Early systematic list | Edition |
| R-RUS70 | Russu, *Elemente autohtone în limba română* (1970) | Maximalist list, highly cited | Relationship to Russu 1967 / 1981 |
| R-RUS81 | Russu, *Etnogeneza românilor* (1981) | Russu's revised list | Treat as a separate rater; link to R-RUS70 |
| R-POG | Poghirc, chapter on the substrate in *Istoria limbii române* II (1969) | Academic reference | Chapter and pages |
| R-BRA | Brâncuș, *Vocabularul autohton al limbii române* (1983) | Core reference, built on Albanian comparison | — |
| R-CIO | Ciorănescu, *Dicționarul etimologic al limbii române* (1958–66; 2001 edition) | Dictionary rater, often sceptical | Which edition |
| R-DEX | DEX (current edition) | Standard reference; tier D | Cite the edition, not dexonline |
| R-BOE | Boerescu, *Elementele de substrat (autohtone) ale limbii române* | A synthesis of earlier proposals | Year (2014 or 2018?); may count as a meta-source rather than a rater |
| R-PAL | Paliga, etymological dictionary (EDRL) | Maximalist; reviewers treat it as marginal | Kept so the maximalist cluster is visible |
| R-VIN | Vinereanu, *Dicționar etimologic* | Maximalist / fringe | Same reason |
| R-UNG | Ungureanu, *Analele Banatului* XXVII (2019) 349–362 | Revisionist minimalist | — |

**Albanian-side control (an attribute, not a rater):** Orel, *Albanian Etymological Dictionary* (1998), and Demiraj, *Albanische Etymologien* (1997). These record whether an Albanian cognate exists and whether it is inherited or borrowed.

**Pilot raters (5):** R-RUS81, R-BRA, R-CIO, R-PAL, R-UNG. Together they give a maximalist, two mainstream and a minimalist position.

**Scope (TCX-95):** all five work in the Romanian etymological tradition, so their agreement measures agreement within that tradition, and every finding says so. Before the full study is coded, Vlad chooses and approves a sixth rater from outside it (for example Georgiev's Thracian work, or an etymology from the Hungarian tradition). The programme gives no position a default advantage.

## 4. Word list

### 4.1 Full sampling frame
The **union** of every lemma proposed as substrate by any rater, plus the controls. The union is inflated by the maximalist sources, so every analysis is also reported on a **core list**: lemmas treated by at least half the raters.

### 4.2 Pilot list (40 lemmas)
The 32 candidates are lemmas that recur in the standard lists, chosen to cover pastoral, natural, body and household vocabulary. Six of them come from the reviewed overview. The 8 controls have uncontroversial etymologies; they test the codebook and show which sources over-attribute.

**Candidates (32):**
abur · baci · baltă · balaur · barză · brad · brânză · brâu · buză · căciulă · cătun · ceafă · copil · gard · grumaz · gușă · mal · mazăre · mânz · mugure · murg · năpârcă · pârâu · rânză · sâmbure · strugure · șopârlă · țap · urdă · vatră · viezure · zgardă

**Controls (8):**
- Latin: apă · pâine · frate · biserică
- Slavic: a iubi · nevastă · prieten
- Hungarian: oraș

Inclusion in the pilot is **not** a claim that a word is substrate. The list is for testing the method and is not representative.

### 4.3 Attributes per lemma
- Albanian cognate (yes / no / disputed, with the Orel/Demiraj reference)
- Attested in Aromanian / Megleno-Romanian / Istro-Romanian (yes / no; source)
- Semantic field (pastoral · flora · fauna · body · household · landscape · other)
- First attestation in Romanian (EDTF date; source), per ADR 0006

## 5. Codebook (the rules)
1. Code the source's **primary** verdict as it is stated. If the source says "probably Dacian, perhaps Latin *x*", the primary is `SUB-DAC`, the alternative is `LAT`, and the hedge is 2.
2. `SUB-DAC` requires the source to **name** Dacian, Thracian or Daco-Moesian. "Autochthonous" or "pre-Roman" alone is `SUB-PRE`.
3. If a source discusses a word and rejects every etymology, code `UNK`. If it does not discuss the word, code NA.
4. If a source just repeats another without independent argument, code the verdict and also add a genealogy row (§6).
5. Every verdict carries a locator (page or entry) and a short excerpt of no more than 15 words, kept privately for adjudication.
6. An LLM may help **locate** passages. It never assigns a code (Principle VI).

**Coder reliability:** Vlad codes everything. A second coder independently codes a stratified 20% sample (a reviewer, or a Romanian-reading linguist). Target α ≥ 0.80 between coders before the analysis is reported. If it comes out lower, revise the codebook and re-code.

## 6. Data model (a research register, ADR 0024)

The register is a **research register**: a validated working table in `wp5-register/`, not registry records. Its categories and enums are its own, checked by `R/validate.R` (`ENUM-INVALID` and the other rules there), not ADR 0003 vocabularies.

| Table | Key fields |
|---|---|
| `lemma` | `id`, `form`, `variety_forms`, `alb_cognate`, `alb_ref`, `semantic_field`, `first_attestation` (EDTF), `in_pilot`, `is_control` |
| `rater` | `id`, `bibliography_id` (→ canonical bibliography entry), `author`, `year`, `edition`, `school` (assigned **after** the analysis, never before), `is_meta_source` |
| `verdict` | `id`, `lemma_id`, `rater_id`, `primary` (enum), `alternatives[]`, `hedge` (0–3), `locator`, `locator_status` (`pending`/`verified`), `verified_by`, `verified_on`, `consulted_copy`, `coder`, `notes` |
| `genealogy` | `rater_id`, `cites_rater_id`, `lemma_id` (nullable = the whole work) |
| `coder_check` | `verdict_id`, `second_coder`, `second_primary`, `adjudicated_primary` |

- **No quoted text:** the register holds codes, hedge levels, headwords and locators, never a source's wording beyond a few words, so the released Dataset can carry CC BY 4.0.
- **Citation:** the pilot tests the codebook and is never cited. The full study is released as a Dataset record at the version its analysis ran on. A result the essay computes from it cites that Dataset and the analysis script; a claim about one word or one source's verdict is an Evidence record with a Source and a locator, tagged with its `analytical_dimensions` (`DIM-MISSING` applies from Stage II Phase 1).
- **Coding:** an LLM may help find passages but never assigns a category (Principle VI). `NT` is analysed as missing.

## 7. Analysis plan (written before any coding)
1. **Overall agreement:** Krippendorff's α (nominal) on the full union and on the core list; Gwet's AC1 alongside it (robust to the prevalence paradox). Bootstrap 95% CIs, resampling lemmas.
2. **Pairwise α matrix** between raters → hierarchical clustering + MDS. Prediction to test: a maximalist cluster and a minimalist cluster. School labels are attached only after this step.
3. **Substrate size by rater:** the count of `SUB-*` verdicts, and the count among lemmas each rater treats, with CIs.
4. **Per-lemma consensus:** normalised entropy across the raters that treat the word, plus the modal category and its share. These map to suggested confidence labels; the author makes the final judgement (ADR 0020).
5. **Controls check:** any rater that codes a control as substrate is flagged and reported, not removed.
6. **Sensitivity:** (a) the binary collapse; (b) dependent raters removed using `genealogy`; (c) raters flagged as fringe (R-PAL, R-VIN) removed; (d) the hedge-weighted version.
7. **Exploratory only:** whether an Albanian cognate, attestation in the other Eastern Romance varieties and semantic field predict consensus (logistic or beta regression). Labelled exploratory throughout.

**R tooling:** `irr` / `krippendorffalpha`, `irrCAC`, `boot`, `cluster`, plus `testthat` for the schema and the metric functions (Principle X: test fixtures with known α values are written first).

## 8. Delivery

No spec of its own (TCX-95): WP5 is a story under the Q epic (TCX-92), with T-LX as a sibling story.

| Step | Output | Exit check |
|---|---|---|
| Grill | ADR 0024; `GLOSSARY.md` (Research register) | Done 2026-11-28 |
| S1 Register and validation | `wp5-register/`: tables, codebook, `R/validate.R`, `testthat` fixtures | Done 2026-11-28 (20 tests) |
| S1b Agreement statistics | `wp5-register/R/agreement.R`: α (nominal), AC1, bootstrap CIs, between-coder α; known-value fixtures (Krippendorff 2011) written first | Done 2026-12-09 (33 tests); the two choices in §9 await the author |
| S2 Pilot coding | 40 lemmas × 5 raters; may start before the Phase 0 gate (stated exception) | Between-coder α reported; codebook frozen |
| S3 Go / no-go | Are the sources explicit enough? Is there enough coverage? | Vlad decides |
| S4 Full union | All raters, including the sixth from outside the Romanian tradition; genealogy coded | Locators verified for every lemma the essay cites |
| S5 Analysis | R pipeline outputs | `testthat` green; sensitivity results reported |
| S6 Release | A Dataset record at the analysed version (CC BY 4.0), with its bibliography entry | Integrity gate passes |
| S7 Essay register | Word × source heatmap (not colour-only; Principle IX), per-word cards, the substrate-size chart | Design QA |

## 9. Open items
- Get hold of Russu 1970/1981, Poghirc (ILR II), Brâncuș 1983 and Philippide: library or digitised copies.
- Settle Boerescu's year and whether it counts as a rater or a meta-source.
- Decide whether DEX counts as a rater (it is tier D, but it is the public's reference).
- Find the second coder.
- Choose the sixth rater, from outside the Romanian tradition, before S4.
- **Confirm two choices in `R/agreement.R` before coding starts (2026-12-09):**
  - **AC1 counts the whole scale.** Gwet's AC1 depends on the number of categories q. The code uses all nine origin codes (two after the binary collapse), whether or not a source used them, as Gwet defines it. Counting only the categories observed would raise pe and lower AC1.
  - **`NT` is a category between coders.** Between sources `NT` is missing (§2). Between the first and second coder, whether a source treats a word at all is a coding decision they can disagree on, so the coder check counts `NT` as a value.

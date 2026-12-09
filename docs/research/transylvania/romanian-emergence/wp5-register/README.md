# WP5 — Substrate consensus register (pilot)

Stage II module, *The emergence of Romanian*. Plan: `wp5-substrate-consensus-register.md` in the Terra Chartarum project. Coding rules: `codebook.md`.

**Status (9 Dec 2026):** tables built for the 40-word pilot × 5 sources = 200 verdict rows, and the agreement statistics are ready (`R/agreement.R`). **No verdict is coded yet.** Every locator is `pending`.

## Files

| File | What it holds |
|---|---|
| `data/lemma.csv` | 40 words (32 candidates, 8 controls). Attribute columns are empty, for you to fill |
| `data/rater.csv` | 5 pilot sources + 5 planned ones (`in_pilot=FALSE`). `school` stays empty until after the analysis |
| `data/verdict.csv` | 200 rows to code. The last three columns (`locator_hint`, `hint_source`, `pdf_pages_mentioned`) are search aids, not evidence |
| `data/genealogy.csv` | Which source repeats which (empty) |
| `data/coder_check.csv` | Second-coder sample (empty) |
| `R/validate.R` | Integrity checks. `Rscript R/validate.R data` while coding; add `analysis` to also require every row coded |
| `R/agreement.R` | Agreement statistics (plan §7, step 1): Krippendorff's α (nominal), Gwet's AC1 over the whole scale, bootstrap CIs over lemmas, and between-coder α against the 0.80 target. `Rscript R/agreement.R data` |
| `tests/testthat/` | Tests for the checks (20) and the statistics (33), with valid fixtures and known-value agreement fixtures (`fixtures/agreement/`) |
| `tools/` | The Python scripts that searched the sources and built the tables, with their raw output (transformation log) |

## How the locator hints were found

Text was extracted from the author's own copies of each source and searched for each word, allowing for old spelling (î for â) and OCR errors.

| Source | Copy searched | Hint gives | Reliability |
|---|---|---|---|
| Brâncuș 1983 | `Grigore_Brancus_Vocabularul_autohton_al.pdf` | entry page; printed = PDF page | good (26 of 32 candidates found) |
| Paliga 2024 | `Sorin_Paliga_An_Etymological_Dictionary.pdf` | "s.v." + PDF page (no printed page numbers in the text) | good |
| Russu 1981 | `etnogeneza-romanilor-...compress.pdf` | densest page range in the lexical section; printed = PDF + 1 | rough: the OCR is poor |
| Ungureanu 2019 | `CÎT DIN SUBSTRATUL...pdf` | pages mentioning the word; printed = PDF + 348 | good for mentions; absence may still mean "not treated" |
| Ciorănescu (DER) | dexonline | link to search the word | look up by hand |
| Orel 1998 (Albanian cognate attribute) | `Albanian Etymological Dictionary.pdf` (scan, OCR'd for searching only) | `alb_ref_hint` in `lemma.csv`: page from Orel's own index of Romanian words (PDF = printed + 36) and the Albanian headword where found | good; *cătun* and *strugure* are not in his index |

**No entry found (check by hand, or code `NT`):**
- Brâncuș: gard, gușă, mugure, năpârcă, șopârlă, urdă (Boerescu cites Brâncuș pages for several of these), plus the 8 controls.
- Paliga: abur, copil, mugure, sâmbure, strugure, viezure, prieten.
- Russu: baci, ceafă, mugure, pârâu (OCR misses likely), plus most controls.
- Ungureanu: the 8 controls.

A shortcut for Russu, Brâncuș, Poghirc and Ciorănescu: Boerescu's entry for each word cites their pages. His word index gives the entry page (printed page = PDF page in the OCR copy).

## Next steps

1. Code the 40 words for one source first (Brâncuș is the cleanest), to test the codebook.
2. Fill `alb_cognate` and `alb_ref` from Orel, starting from `alb_ref_hint`; Demiraj as a second check later.
3. Second-code the 20% sample into `data/coder_check.csv`, then `Rscript R/agreement.R data` reports between-coder α against the 0.80 target.
4. After all 200 rows: `Rscript R/validate.R data analysis`, then `Rscript R/agreement.R data` for agreement between sources (both the nine codes and the binary collapse), then the pilot go/no-go (spec step S3).

Running the tests needs R with `testthat` (`Rscript -e 'testthat::test_dir("tests/testthat")'`). The statistics use base R only. They are not run in CI.

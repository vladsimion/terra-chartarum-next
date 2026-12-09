# T-LX — Romanian–Albanian lexical test (register)

Research register for the programme test T-LX (`../../hypotheses.md`, H1.1 and H1.2). Plan: `../tlx-lexical-test.md` (TCX-97 grill, Q1–Q17). Classing rules: `codebook.md`. It stays outside the registry while it is being classed and is released as a Dataset when the count runs (ADR 0024).

**Status (9 Dec 2026):** tables and tooling built. **No root is listed yet:** the candidate list waits for Orel's copy, and nothing may be classed before the threshold line is written into `hypotheses.md`.

## Files

| File | What it holds |
|---|---|
| `data/item.csv` | One row per Romanian root Orel cites beside an Albanian word (empty). `orel_hint` and `orel_pdf_page` are search aids, not evidence |
| `data/reclass.csv` | The blind 20% re-class (empty until drawn) |
| `R/validate.R` | Integrity checks. `Rscript R/validate.R data` while classing; add `analysis` to require every inclusion decided, every included root classed, the re-class done and the threshold written |
| `R/share.R` | The count (plan §4): headline share, bounds and reading against the threshold, the pastoral share, the share over Brâncuș-listed roots, the roots Brâncuș gives another origin, and Orel's view beside the class. `Rscript R/share.R data`; it refuses to count a register that fails the `analysis` checks |
| `R/reclass.R` | `Rscript R/reclass.R draw data <seed>` draws the re-class once, without the first classes; `Rscript R/reclass.R report data` gives Krippendorff's α and Gwet's AC1 from WP5's `agreement.R` |
| `tests/testthat/` | Tests for the checks, the share and the re-class, against the fixture in `fixtures/valid/` |

The validator reads the threshold line from `../../hypotheses.md` and WP5's words from `../wp5-register/data/lemma.csv`, found from the data folder.

## Checks

| Rule | Fails when |
|---|---|
| `ID-PATTERN`, `ID-DUPLICATE` | `item_id` is not `LX` and three digits, or repeats; a root is drawn twice for the re-class |
| `ROOT-MISSING` | a row has no root |
| `ENUM-INVALID` | a value is outside the codebook |
| `EXCLUSION-REASON` | an excluded root has no reason, or a root that is not excluded has one |
| `CLASS-NOT-INCLUDED` | a root not included (or not yet decided) is classed |
| `BASIS-MISSING` | `contact` without `basis` |
| `CLASS-FIELDS` | a classed root lacks `semantic_field`, `orel_view`, `brancus`, `classed_by` or `classed_on` |
| `DATE-INVALID` | a date is not YYYY-MM-DD |
| `THRESHOLD-MISSING` | a root is classed (or, at analysis, the count is asked for) with no threshold line |
| `THRESHOLD-DUPLICATE`, `THRESHOLD-RANGE` | the line is written twice, or its share is not strictly between 0 and 1 |
| `CLASSED-BEFORE-THRESHOLD` | `classed_on` is earlier than the threshold's date |
| `LOCATOR-VERIFIED` | `verified` without `orel_locator`, `verified_by`, `verified_on` and `consulted_copy` |
| `BRANCUS-PAGE` | `listed` or `other` without `brancus_page` |
| `LEMMA-UNKNOWN`, `LEMMA-FIELD` | `lemma_id` is not one of WP5's words, or the root's field differs from WP5's |
| `RECLASS-UNKNOWN`, `RECLASS-FIELDS`, `RECLASS-EARLY` | a re-classed root was not classed; a drawn row lacks its date and seed, or a re-classed one its coder and date; re-classed fewer than 14 days after `classed_on` |
| `INCLUSION-OPEN`, `CLASS-OPEN`, `RECLASS-SHORT`, `RECLASS-OPEN`, `INVENTORY-EMPTY` | analysis only: something is still open, or nothing is included |

Running the tests needs R with `testthat` (`Rscript -e 'testthat::test_dir("tests/testthat")'` from this folder). The scripts use base R only. They are not run in CI.

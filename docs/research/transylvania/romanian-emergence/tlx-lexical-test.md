# T-LX — Romanian–Albanian lexical test: plan

**Status**: Grilled (TCX-97, 9 December 2026) · **Jira**: TCX-97 (epic TCX-92, Quantitative tests) · **Test**: T-LX in `../hypotheses.md` (H1.1, H1.2) · **Register**: `tlx-register/` (ADR 0024)
**Framework**: `FRAMEWORK.md` (Principle XI). An LLM may find passages; it never includes, excludes or classes an item (Principle VI). Every locator is `pending` until Vlad has read the entry.

Decided in the TCX-95 grill and recorded in the ticket: the inventory is every Romanian–Albanian shared non-Latin item in Orel, *Albanian Etymological Dictionary* (1998), with Brâncuș, *Vocabularul autohton al limbii române* (1983), as a second check; Vlad does the classing; the "long contact" share is written into `hypotheses.md` before grading; T-LX is separate from WP5 but joins its word table. The decisions below are the TCX-97 grill's (questions Q1–Q17, all accepted).

## 1. What T-LX measures, and what it does not (Q4)

T-LX measures **how much of the shared vocabulary needs contact between the two languages** to explain it. It does not measure *where* that contact happened. H1.1's line ("requires long contact south of the Danube") and H1.2's ("Romanian–Albanian shared vocabulary") read the location from the count when they are graded; the argument for a place is made there, with the other evidence, not here. `hypotheses.md` keeps its wording; the only change T-LX makes to it is the threshold line (§5).

## 2. The inventory (Q1, Q2, Q14)

- **Candidates** come from Orel's own index of Romanian words. A script reads the author's copy of Orel and writes, for each Romanian word he cites, the Albanian headword it is cited under, the printed page and the PDF page. These are **hints**: places to read, not evidence.
- **Inclusion is Vlad's.** A candidate is included when Orel treats the two words as connected and derives neither from Latin nor from a third language both took it from (Slavic, Greek, Turkish, Hungarian). An excluded candidate keeps its row with the reason.
- **One row per root.** Derivatives (*brânză*, *brânzar*, *brânzărie*) are listed on the root's row and not counted, so a productive pastoral root counts once.
- **Orel's copyright.** Neither the PDF nor its OCR is committed. The script takes the path to the author's copy as an argument; only its output (Romanian word, Albanian headword, pages) enters the repository. The tooling is built first; the candidates wait until a copy is supplied to a session.
- **WP5.** A root that is one of WP5's 40 words carries WP5's `lemma_id`, so the two registers join without copying. Its `semantic_field` must match WP5's.

## 3. The classing (Q3, Q5, Q6, Q10, Q11)

For every included root Vlad records:

| Field | Values | Note |
|---|---|---|
| `contact_class` | `contact` · `common` · `undecided` | `contact`: the form shows a sound change or morphology of one language only, so it passed from one to the other. `common`: parallel inheritance from a shared (Paleo-Balkan) substrate explains it as well. `undecided`: neither can be preferred |
| `basis` | text | Required for `contact`: the sound change or morphology that decides it |
| `orel_view` | `alb_to_rom` · `rom_to_alb` · `common` · `unstated` | What Orel says, read from his entry. Kept apart from `contact_class`, so the two can be compared |
| `semantic_field` | WP5's seven: `pastoral` · `flora` · `fauna` · `body` · `household` · `landscape` · `other` | T-LX's pastoral / other split is derived: `pastoral` against the other six |
| `brancus` | `listed` · `other` · `not_treated` | Brâncuș's position: autochthonous with an Albanian parallel, another origin, or absent. `listed` and `other` need `brancus_page` |

## 4. The share (Q8)

- **Headline:** `contact / (contact + common)` over the included roots. `undecided` is in neither, and its count is reported.
- **Bounds:** the share with every `undecided` counted as `contact` (upper), and as `common` (lower).
- **Reading:** above the threshold if the lower bound is above it; below if the upper bound is below it; **undecided** if the threshold lies within the bounds.
- **Reported also:** the pastoral share (no threshold of its own), and the same figures over the roots Brâncuș `listed` (the second check). Roots where Orel and Brâncuș disagree are listed and left unresolved.

## 5. The threshold (Q9, Q15)

One number: the overall contact share that counts as "long contact". Vlad writes it into `hypotheses.md` as one line, in this form, **before any root is classed**:

```
T-LX long-contact threshold: 0.40 (fixed 2026-12-15 by Vlad Simion)
```

That line is its only copy. The validator reads it: a classed row with no threshold line, or classed before the threshold's date, fails. The number above is an example, not a proposal.

## 6. One coder, re-classing blind (Q16)

Vlad is the only coder. After classing, a random 20% of the classed roots (at least one) is drawn with a recorded seed and written to `data/reclass.csv` **without** the first classes. Vlad re-classes them no earlier than 14 days after the first classing. Agreement on `contact_class` is reported with Krippendorff's α and Gwet's AC1 (WP5's `agreement.R`). A low value is reported, not acted on.

## 7. Locators and hints (Q12)

As in WP5: every root's `orel_locator` is `pending` until Vlad has read the entry, then `verified` with `verified_by`, `verified_on` and `consulted_copy`. Script output sits in `orel_hint` and `orel_pdf_page`, marked as search aids.

## 8. Release (Q13)

The register stays outside the registry while it is being classed (ADR 0024). When the count runs it is released as a Dataset record at that version (CC BY 4.0), and the figure H1.1 and H1.2 are graded against cites the Dataset.

## 9. Recorded where (Q17)

This plan holds the grill's answers; `tlx-register/codebook.md` holds the definitions for classing. No ADR (ADR 0024 already decides the register model) and no glossary terms (`contact` and `common` are codebook values).

## 10. Steps

- [x] Grill (TCX-97, 9 December 2026).
- [x] Tooling: empty tables, codebook, validator, share and re-class scripts, tests.
- [ ] Vlad: supply Orel's copy to a session; the candidate script is written against it and run.
- [ ] Vlad: write the threshold line into `hypotheses.md`.
- [ ] Vlad: decide inclusion, then class every included root, with locators read.
- [ ] Vlad: the blind 20% re-class, 14 days later.
- [ ] Count (`Rscript R/share.R data`), release the Dataset, grade H1.1 and H1.2.

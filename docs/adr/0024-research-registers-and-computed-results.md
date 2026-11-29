# ADR 0024 — Research registers stay outside the registry; computed results cite a released Dataset

**Status**: Accepted · **Date**: 2026-11-28 · **Jira**: TCX-95 (grill of the Romanian-emergence module) · **Epic**: TCX-67 (Stage II Phase 0) · **Extends**: ADR 0003, ADR 0014, ADR 0020 · **Amended**: 2026-11-29 by ADR 0027 (a Source may point at a bias-audit sheet)

## Context
The Romanian-emergence module's substrate consensus register (WP5) records what five sources say about the origin of 40 Romanian words, and scores how far they agree. Its plan assumed each source's verdict on each word would be an Evidence record. But an Evidence record states that a source supports a claim about a target, and the target must be an entity or a layer feature (ADR 0006). A Romanian word is neither. Making the verdicts Evidence records would need a new `lemma` family, its schema and gate rules, and 200 records for the pilot alone.

The essay will also state results that the register computes, such as "about ten words are accepted by every source". Such a result is not a claim about the past. Anyone can reproduce it from the data and the analysis script.

## Decision
1. **A research register is not a registry record.** The substrate consensus register, the edition register and the bias-audit sheets are working tables kept in `docs/research/`, with their own validation (for WP5, R and `testthat`). They join no shared vocabulary and no gate rule applies to their contents; a Source may point at a bias-audit sheet by path, and the gate checks only that the pointer is complete and the file exists (ADR 0027). `GLOSSARY.md` gains **Research register**.
2. **Released as a Dataset to be cited.** Nothing cites a research register directly. When its contents are to be published, they are released as a Dataset record at a stated version, with a licence. For WP5, only the full study is released; the pilot tests the codebook and is never cited.
3. **A computed result cites the Dataset at its version**, with the analysis script that produced it. It is not an Evidence record.
4. **A claim about a source or the past stays Evidence.** When the essay names one word or one scholar's verdict ("Russu treats *brânză* as substrate"), that claim is an Evidence record with a Source and a locator, tagged with its `analytical_dimensions`, as for any other claim.
5. **No quoted text in a register.** A register holds codes, hedge levels, headwords and locators, never a source's wording beyond a few words, so that a released Dataset can carry CC BY 4.0 without rights from each publisher.

## Considered options
- **Each verdict an Evidence record, with a new `lemma` family:** rejected. It adds a family to ADR 0006's closed list for one study, and fills the registry with records no essay cites one by one.
- **A computed result as an Evidence record whose target is the Dataset:** rejected. The source and the target would be the same thing.
- **A "Dacian substrate" term record (ADR 0022):** rejected for the computed results. It would need a new `term_stage` value, and the agreement scores are measurements, not stages in a term's history. The historiography of the substrate lists may still use term records later.

## Consequences
- The WP5 plan's data model (§6) describes a research register; its categories are its own, not ADR 0003 vocabularies.
- The essay needs both citation routes: Dataset citations for the agreement results and Evidence records for named words and verdicts.
- Releasing the full study means creating a Dataset record (and a bibliography entry for it) at the version the analysis ran on.

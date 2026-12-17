# Confluence entry: Decision Log (page 12648509)

Published 2026-12-17 in page version 27 (TC-D052 to TC-D054 appended together, in ADR order), directly after TC-D053; the rest of the page was left unchanged (checked by reading the page back). The text below is what was published.

### TC-D054 — river-name forms are held outside CND as Attestation-shaped rows; derivations are cited claims

**Date:** 14 December 2026    
**Status:** Accepted (decided by the author) · **ADR:** 0031 · **Extends:** ADR 0002, 0007, 0013, 0020, 0030 · **Jira:** TCX-113 (epic TCX-87)

**Decision:** WP3 of the Romanian-emergence module does not wait for CND (plan §8.4). A *hydronym form* is one dated written form of a river's name in one source, with its locator. It is an Attestation-shaped row of `data/layers/hydronym-forms.yaml` (`hf-NNNN`), marked `corpus: none`. When CND is accepted, the row gains its CND Attestation's id and CND becomes canonical. Each transmission path a scholar gives for a river's name (`direct`, `via_slavic`, `via_hungarian`, `other`) is a *derivation* row (`hd-NNNN`), resting on textual Evidence that cites the scholar. The project adopts none.

- **Scope:** rivers only, for T-PN's transmission path. Settlement names wait for CND.
- **Dates and language:** a form's date is that of the document carrying it. Its language is the language of that text, never the name's language of origin.
- **Confidence:** on a form, it rates only the identification of the form with the river (contested allows at most `possible`; `secure` needs a verified locator). On a derivation's Evidence, it rates only the attribution.
- **Drawing:** the river is a Place with `place_type: river`, unlocated in this slice. Nothing is drawn until a course has a named basis.

**Context:** a form is a source naming a place, which makes it CND's Attestation, deferred by ADR 0002. The CND pilot release has no rivers, so the fallback duplicates nothing that exists today. ADR 0002's Trench A cells set the precedent: local data marked `corpus: none`, retrofitted by id.

**Alternatives considered:**

- Waiting for CND. Rejected by the author.
- Attestation records made by hand now. Rejected: CND would duplicate them.
- One row per river with nested forms. Rejected: it does not map one-to-one onto CND.
- A general name-form file for every place. Rejected: it would rebuild CND outside CND.
- A `transmission_path` field on Evidence. Rejected in favour of derivation rows, which leave the Evidence schema unchanged.

**Consequences:**

- seven `HYDRONYM-*` rules judge the rows as errors at every lifecycle, and `REF-FEATURE` accepts `hf-` and `hd-` ids as features of the layer; each rule has a named mutation;
- `GLOSSARY.md` gains **Hydronym form** and the `transmission_path` vocabulary;
- the first slice (TCX-113) holds nine forms of the Mureș, Olt, Criș and Timiș from the DAI, Jordanes and Ptolemy. They were found by AI in the editions' OCR and are all `possible`, held, with pending locators. Ptolemy's Tibiskos is contested. The Someș has no form yet and there are no derivations until WP1 adds the toponymy studies. Built before the Phase 0 gate by the author's exception: records only, nothing graded.

**Evidence:** `tests/registry/unit/hydronyms.test.ts`, `tests/atlas/unit/hydronym-features.test.ts`, the derived-hydronym block of `tests/atlas/build/convert.test.ts`; seven named mutations in `tests/registry/support/mutations.ts`.

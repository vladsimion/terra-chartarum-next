# Confluence entry: Decision Log (page 12648509)

Not yet published. When it is, take the next free number on the live page, rename this file `decision-log-tc-dNNN.md` and say here which page version carries it (`docs/confluence/README.md`).

### TC-D??? — a collection and a dataset state the historical question they answer

**Date:** 1 December 2026    
**Status:** Accepted (decided by the author) · **Amends:** ADR 0006 · **Spec:** 001 T124 (epic TCX-2)

**Decision:** collection and dataset records gain a `question` field, the historical question the record answers, as one line of text. `FAM-REQUIRED` asks for it as it asks for any family field: a warning before `ready_for_build`, an error from there on, so no collection or dataset is published without one.

**Context:** Constitution Principle I says every feature, interaction and dataset MUST answer a stated historical or historiographical question, and the GLOSSARY defines a Collection as canonical layers that together answer one. Neither schema had a place to state it, and the field the retired parallel branch used was rejected by `FAM-UNKNOWN` (T122). T124 asked where the branch fixtures' fields belong: every other field already had a home from a later spec (place `names`, `bibliography[]`, layer `theme`, room `order` and description, a layer's `envelope`).

**Alternatives considered:** an optional field with no rule. Rejected: Principle I would stay unenforced, as it was. A field on collections only, with datasets read as answering their collection's question. Rejected: a dataset can serve several collections, and the constitution names datasets directly. No field, the description carrying the question in prose. Rejected: neither a reader nor the gate can find a question inside free prose.

**Consequences:**

- the 7 collections and 30 datasets under `content/` are all `proposed` or `researching`, so each carries one new `FAM-REQUIRED` warning (150 warnings in all, 0 errors) until its question is written;
- `registry new collection` and `registry new dataset` stubs carry `question` in their checklist, read from the rule (spec 010 FR-003); a collection's checklist is no longer empty (spec 010 FR-019 annotated);
- the question is not yet public: the projection is unchanged, and showing it on collection and Atlas pages is for a later spec.

**Evidence:** `tests/registry/unit/family-fields.test.ts`, `tests/registry/unit/question-schema.test.ts`, `tests/registry/unit/checklist.test.ts`; two named mutations in `tests/registry/support/mutations.ts` (a dataset with no question, a collection with a blank one), both caught.

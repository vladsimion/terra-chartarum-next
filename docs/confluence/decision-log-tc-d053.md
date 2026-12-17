# Confluence entry: Decision Log (page 12648509)

Published 2026-12-17 in page version 27 (TC-D052 to TC-D054 appended together, in ADR order), directly after TC-D052; the rest of the page was left unchanged (checked by reading the page back). The text below is what was published.

### TC-D053 — a passage placing the Vlachs, or Romance speech, is an authored mention, not an attestation

**Date:** 14 December 2026    
**Status:** Accepted (decided by the author) · **ADR:** 0030 · **Extends:** ADR 0007, 0013, 0020, 0029 · **Jira:** TCX-112 (epic TCX-87)

**Decision:** an *ethnonym mention* is one passage of one source that places a people (kind `ethnonym`), or Romance speech (kind `speech`), at a place and a reported time. It is one row of a mentions file, `data/layers/vlach-mentions.yaml` (id `vm-NNNN`), not a registry record. Evidence targets it as a feature of a layer whose asset is `derived:vlach-mentions`.

- **Dates:** the row carries the date the passage reports, and each Evidence carries its source's composition date.
- **Confidence** rates only the placement. A source copied from another counts once (`derived_evidence`). A source composed more than a century later, alone, or a disputed reading (`contested`) allows at most `possible`. `secure` needs two independent sources and a verified locator.
- **Places:** a row may name an unlocated Place, such as a region, which is listed and never pinned. The build draws located mentions from the public view only.
- **Scope:** narrative sources, 6th to 13th century, both banks of the Danube. Charters go to the Vlach charters register, and Neacșu (1521) to Stage III. The dark millennium is described in the layer's text, with no silence rows.

**Context:** WP4 of the Romanian-emergence module asked for a "witness layer of Vlach attestations". In this project an Attestation is a source naming a *place* (CND, deferred by ADR 0002) and a Witness is a copy of a map. The 587 "torna, torna fratre" episode records Romance speech without naming a people, so treating it as a mention of the Vlachs would conflate language and population.

**Alternatives considered:**

- Reusing Attestation. Rejected: it blurs CND's definition.
- A new registry family. Rejected, as for residence intervals.
- One file for every people. Rejected: speech rows name no people.
- A dependency field on Evidence. Rejected in favour of `derived_evidence` on the row.
- Pinning regions at a representative point. Rejected (Principle III).
- Silence rows for c. 271–c. 1000. Rejected for this layer and left to the essay.

**Consequences:**

- six `MENTION-*` rules judge the rows as errors at every lifecycle, and `REF-FEATURE` accepts a mention id as a feature of its layer; each rule has a named mutation;
- `GLOSSARY.md` gains **Ethnonym mention** and the `mention_kind` vocabulary;
- the first slice (TCX-112) holds two rows, `possible` and held, with AI-proposed passages whose locators are `pending`: the 587 episode (Theophylact; Theophanes as derived evidence; contested) and Kekaumenos on the Vlachs of Thessaly. Both places are unlocated regions, so nothing is drawn yet;
- Anonymus waits for the editor's choice of edition. The work is built before the Phase 0 gate by the author's exception: records only, nothing graded.

**Evidence:** `tests/registry/unit/mentions.test.ts`, `tests/atlas/unit/mention-features.test.ts`, the derived-mentions block of `tests/atlas/build/convert.test.ts`; six named mutations in `tests/registry/support/mutations.ts`.

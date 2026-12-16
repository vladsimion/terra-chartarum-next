# Confluence entry: Decision Log (page 12648509)

Published 2026-12-14 in page version 23, appended directly after TC-D048, from `main` at fd5fab4 (#278); the rest of the page was left unchanged (checked by reading the page back). The text below is what was published.

### TC-D049 — the handbook covers both editions; successor facts are linked to the repository, not restated

**Date:** 14 December 2026    
**Status:** Accepted (decided by the author) · **Extends:** ADR 0001 · **Source:** documentation audit 2026-12-14, Q1 (`documentation-audit-2026-12-14.md`)

**Decision:** the nine-volume handbook (master index 2457601, Volumes I–IX) stays the living handbook for both editions. Each volume opens with a "Both editions" panel. Where the first edition and the successor disagree, the text is labelled by edition in place, and first-edition text is kept rather than deleted. Volumes I and IV–IX each have a successor section that names the ADR, spec or repository file owning each fact. Those sections copy no rule, count or status. Volumes II and III are background scholarship shared by both editions; a successor claim rests on a registry record, not on them. The handbook pages stay native: they are edited in Confluence, and the repository's canon wins any disagreement about the successor.

**Context:** the audit found the volumes described only the first edition while the master index called them canonical. A reader asking about the successor got wrong answers: "dimensions" for portal facets, the `/embed/` isolation layer, Tailwind and the old token path, Trench A as "complete", and delivery state from the KAN board only.

**Alternatives considered:** freezing the volumes as the first edition's record with a one-line banner each. This was cheaper and matched ADR 0001's frozen archive. It was rejected by the author: the volumes would then give no route to the successor's canon for the domains they own (workflow, essays, data, catalogue, technical, delivery). Copying successor rules into the volumes was also rejected. It would create a second home for facts the repository owns, and those copies would drift.

**Consequences:**

- the master index's ownership rule gains a successor paragraph: the volume is where to look, and the repository is where the fact lives;
- a change to a successor ADR or spec that a successor section names should be checked against that section at the next quarterly audit; the sections carry no counts, so `npm run status` is not involved;
- the quarterly audit (KAN-383) compares the native pages, including these sections, with the repository's canon; the next is due 2027-03-14;
- the two first-edition child pages, Editorial Pipeline Specification (3604481) and Technical Specification (3571713), carry a "First edition" note.

**Evidence:** `docs/confluence/documentation-audit-2026-12-14.md` §3 action 4 (page versions); `docs/confluence/README.md` (mirrored and native pages).

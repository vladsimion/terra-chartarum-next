# ADR 0026 — Inherited essays from the first edition

**Status**: Accepted · **Date**: 2026-11-29 · **Jira**: TBD · **Amends**: ADR 0001 §2 ("essays are rebuilt"), ADR 0016 (essay scope) · **Depends on**: ADR 0025 · **Spec**: 008

## Context
ADR 0001 migrates canonical data but has every essay re-authored natively, and ADR 0016 imports essay links only to seed those rebuilds. That leaves the first edition's published essays (the archive's front page counts twelve and lists nine) behind a long rebuild queue, and readers lose them from the main site until each is rebuilt. About ten further essays were prepared but never published.

## Decision

### 1. Scope
- **Published first-edition essays** may enter with `tier: inherited`.
- **Prepared but unpublished essays** are not inherited, because a banner saying "inherited from the first edition" would be untrue for them. They enter as new **essay-tier drafts** (ADR 0025), keeping any canonical IDs they already reference.
- Essays already rebuilt natively (Trench A, ADR 0017) are outside this ADR.

### 2. The `inherited` tier
- The text is kept as published, with light editing for typos and broken links only. Any change to the argument makes it a rebuild.
- `inherited_from: {url, first_published}` records the first-edition address and date (`ESSAY-INHERITED`); no other tier carries it.
- A visible banner reads: *"Inherited from the first edition. Not yet reviewed under the current editorial standards."*
- All claims are `unknown`; no confidence is shown. Citations stay as given, and their locators are `pending`.
- **Bespoke interactions are exempt from Principle IV while inherited**: a declaration needs only its `id` (`ESSAY-INTERACTION`). They are listed as open items, and the question / evidence / interpretation declaration becomes due on upgrade.

### 3. Rules that still apply
- **Canonical references (Principle V).** Every map, place and source the essay shows resolves to a canonical record ID. Where the old essay describes a map differently from its canonical record, the canonical record is shown and the difference goes into a **conflict log**. The editor resolves each entry, either correcting the canonical record (with provenance) when the essay's version is better, or closing the entry.
- **The always-blocking checks** (ADR 0025 §3). Old bespoke pages that fail accessibility or performance are fixed before they are inherited. Images stay referenced on the frozen archive and withheld until cleared, as in ADR 0016.

### 4. Eligibility screen
Before import each essay is screened, and the result is recorded in the migration register:
1. Does its argument rest on a contested origin or continuity question? Then it is **not eligible** and is rebuilt as a `research_essay`.
2. Rights state for every image.
3. How much of it is bespoke interaction, which sets the adapter's cost.
4. A spot check of its 3–5 most sweeping claims; anything doubtful is listed in the open items.

### 5. Upgrade path
`inherited → essay` (or another tier) once that tier's checks pass, including the Principle IV declarations and a resolved conflict log. The upgrade is a major version and removes the banner. Inherited essays have no time limit; the backlog lists them in order of readership.

### 6. Migration mechanics (spec 008)
- An essay adapter converts the old page into a native record and body, keeps IDs, and adds the old URL to the redirect inventory (ADR 0016).
- **Pilot first:** one compact essay (proposed: *Maps That Age*, nine Ortelius impressions tied to the collection) to measure the adapter's real cost before committing to the rest.
- The frozen archive stays as the record of the first edition.

## Implementation status
In this change: the `inherited` value of `essay_tier`, the `inherited_from` field, the rule `ESSAY-INHERITED`, and the interaction exemption in `ESSAY-INTERACTION`, with tests. The adapter, the migration register, the conflict log, the banner and the eligibility screen are spec 008 work.

## Alternatives considered
- Rebuild every essay (ADR 0001 as written): the most consistent, and the slowest.
- Link out to the archive only: cheap, but readers leave the publication and the essays drop out of search and the linked graph.
- Inherit without a banner: fast, but readers cannot tell which essays passed the current checks.
- Declaring interactions before import, or making them static: too costly for inherited essays.

## Grill record (2026-11-29)
| # | Question | Decision |
|---|---|---|
| Q3 | The prepared but unpublished essays | Enter as essay-tier drafts, not inherited |
| Q5 | Inherited interactions and Principle IV | Exempt while inherited; declaration due on upgrade |
| Q6 | The essay's description differs from the canonical record | Canonical shown; the editor resolves the conflict log |

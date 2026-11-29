# Pilot: inheriting *Maps That Age* (ADR 0026 §6, spec 008 T050, TCX-106)

**Run**: 2026-11-29, on the pinned snapshot `e82afd990fd473a2cdf80896401bc64602a1bd29` (2026-10-01), with `registry inherit-essay`. The editor gave the question; the adapter writes none.

## What the adapter did
- Staged and applied `tc:tc:essay:essay-000003`, at **Concept**, held, tier `inherited`, `legacy_url` `/essays/maps-that-age/`, `first_published_on` 2026-07-29 (legacy `publishedAt`; `releaseAt` is the same day, before the snapshot, so the essay counts as published).
- Rooms: archive, with map and theatre as secondary rooms, as in the first edition.
- **Maps: all nine Ortelius impressions.** Seven come from the body's `/collection/` links. The 1571 and 1572 impressions appear only inside the plate-state explorer, so they come from `migration/essay-links.json`. Before the adapter read that file, it found only seven; that gap is now covered by a test.
- **Body: 3,403 words, kept word for word.** Six sections became headings, and one essay link became a plain link. The four islands became `<Interaction>` declarations with static equivalents: `compare-slider`, `plate-state-explorer`, `adaptive-timeline` and `cartometry-chart`.
- The screen report (`screen.json`) lists the maps and their rights, no unknown links, the four islands, and the legacy accent `#b78d62`, dropped because it is not a named slot. The conflict log (`conflicts.json`) is empty, because the inherited body copies no map description.
- The gate passes at Concept with 0 errors (one new warning: the essay has no `rights`).
- The adapter itself took seconds; it is not where the cost lies.

## Dry run of the promotions
This was run in a throwaway copy of the registry, `--by "pilot dry run"`, with nothing kept. Placeholders, marked as such, were added only to see past each block.

| Stage | Result |
|---|---|
| Corpus | **Blocked** until the tier is confirmed (`tier_confirmed`), and on four maps with no rights state: age-ort1-1575, age-ort1-1584, age-ort2-1588, age-ort3-1613. `ESSAY-CORPUS` is always-blocking. |
| Research, Outline | **Pass.** Missing evidence, `open_questions` and thesis are warnings for an inherited essay (ADR 0025 §6), so the lighter tier works as designed. |
| Draft | Pass. |
| Build | **Blocked** on the essay's own `rights` (`RIGHTS-MISSING`), then passes. |
| Design QA | Passes on the registry side; accessibility and performance are proved by CI on the publishing PR. |
| Publish | **Blocked** only on the editor's own steps: the `inheritance` sign-off, `design_qa_passed`, `version`/`changelog`, `release: released`, `published_on`. |

## What publishing would need (the preview build: 88 errors)
`essay:preview` treats the essay and the maps it uses as published. That shows what release requires. All of it is editorial or scholarly data, not adapter work:

| Count | Rule | What it asks | Where |
|---|---|---|---|
| 9 | `IMPORT-REVIEW` | the editor confirms each imported map record | all nine maps |
| 9 | `MAP-DEALER-ONLY` | at least one evidence record for each map's attribution | all nine |
| 49 | `MAP-FIELD-STATUS` | fields still marked not yet verified: `atlas_context`, `georeferencing_status`, `language`, `provenance`, `publication_place`, `images` | all nine |
| 6 + 6 | `FAM-REQUIRED`, `MAP-SCOPE` | `witness_kind` on six single-object records | 1570, 1572, 1575, 1584, 1588, 1613 |
| 4 + 4 | `RIGHTS-MISSING`, `ESSAY-CORPUS` | rights on the four maps above | 1575, 1584, 1588, 1613 |
| 1 | `RIGHTS-MISSING` | a licence for the essay's own text | the essay |

So most of the cost of inheriting this essay is **catalogue remediation of its nine map records**. Any essay that shows those maps needs the same work, rebuilt or inherited.

The pilot also fixed a preview bug: the preview stamped the three QA sign-offs and no tier confirmation, and an inherited essay needs one `inheritance` sign-off (ADR 0026 §2). It now stamps that, and confirms an unconfirmed tier only as a preview.

## Decisions for the editor
1. **Confirm the tier** (`tier_confirmed`). The essay is about the history of a copperplate, not a contested origin, so `inherited` is eligible. That is the editor's call, recorded on the screen.
2. **The essay's licence** (`rights`). Trench A uses CC-BY-4.0.
3. **An accent slot** in place of `#b78d62` (optional).
4. **The interactive figures.** Under ADR 0026 the old URL redirects once the essay is published. Readers then see the four static equivalents, and the first edition's interactive versions are no longer reachable. Two options: accept this until the upgrade, or rebuild the four components first. The plate-state explorer and the cartometry chart carry most of the argument.
5. **The nine map records** (table above), in the catalogue (spec 004), before release.
6. **Links to the catalogue.** The body links to `/collection/<id>/` pages, which exist only for public maps, so the maps must be released with the essay or the site-wide link check fails at cutover.

## Measured cost
- Adapter: about a second per essay.
- Editor, essay record: about six fields and sign-offs.
- Catalogue: nine map records, about 88 gate findings, most of them verification of existing fields.
- Components: four, if the interactive figures are to survive the redirect.

The catalogue figure is the one to plan around before the other inherited essays.

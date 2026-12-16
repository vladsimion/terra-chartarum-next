# Confluence entry: Decision Log (page 12648509)

Published 2026-12-14 in page version 22, appended directly after TC-D047, from `main` at 8c6b7d6 (#273); the rest of the page was left unchanged (checked by reading the page back). The text below is what was published.

### TC-D048 — "Dacia" as a moving name is an ordinary layer of extents; an extent with no basis is listed, not drawn

**Date:** 14 December 2026    
**Status:** Accepted (decided by the author) · **ADR:** none (no change to the model) · **Amends:** spec 005 `contracts/build-outputs.md` · **Jira:** TCX-114 (epic TCX-89)

**Decision:** WP2 of the Romanian-emergence module traces where the name Dacia was placed. It is one ordinary `historical` layer (`layer-000006`, `data/layers/dacia-name-extents.geojson`) with one feature per stage of the name:
- Ptolemy;
- the Tabula Peutingeriana;
- the Trajanic province;
- Dacia Aureliana, Ripensis and Mediterranea;
- Ortelius's Parergon;
- Honterus, 1532;
- Lazius.

Evidence targets each feature and carries its `geometry_provenance`:
- `georeferenced_trace` for a feature traced from a georeferenced map;
- `scholarly_reconstruction`, with `reconstruction: true`, for Ptolemy's outline (drawn from his numbers) and for the Roman units (from a cited modern atlas, Barrington 2000).

A feature gets geometry only from such a named basis. Until then its `geometry` is `null`. The Atlas build judges it like any other feature, leaves it out of the FlatGeobuf and the facet counts, and lists it in the build result as not drawn.

Each feature carries two kinds of date:
- `valid_from` / `valid_to`: when the witness placed the name there, or, for a Roman administrative unit, its lifespan;
- `depicts`: the period a witness claims to show, when that differs from its date.

**Context:** the ticket assumed that Stage I layers already held Dacia Aureliana and a Ptolemaic extent. They do not, and the Roman Empire 117 layer's polygons carry no properties. Principle III forbids drawing an extent from memory, and nothing can be georeferenced from the cloud environment, so every stage starts with no geometry.

**Alternatives considered:**

- **A `term` record for "Dacia" (ADR 0022).** Rejected for now: `term_stage` does not describe an extent, and the family is Stage III's to build.
- **Authored rows and a derived layer, as for residence intervals and mentions.** Rejected: those rows carry places and dates, not polygons.
- **Leaving a stage without geometry out of the GeoJSON.** Rejected: Evidence could not target it, and the stage would live only in prose.
- **`modern_reference` for the Roman outlines.** Rejected: the build accepts that provenance only on a `context` layer, and the outlines are reconstructions, so they are marked as such.

**Consequences:**

- **Atlas build:** a null-geometry feature in a GeoJSON layer is listed, not drawn. The build result's `unlocated` covers it beside unlocated mentions, and the integration logs both kinds. A layer with nothing drawn yet still builds: an empty FlatGeobuf and no facet counts. Before this, the build threw on such a layer; a released mentions layer with no located row would have hit the same fault.
- **Slice 1** (14 December 2026, before the Phase 0 gate by the author's exception):
  - nine features, all `possible`, held and undrawn, with eight Evidence records proposed by AI and their locators `pending`;
  - Barrington recorded from its BnF catalogue record;
  - the Lazius stage waits for the author's choice of work, because BnF does not hold the 1556 map;
  - the Tabula and Honterus features are removed if, on reading, they do not write "Dacia".
- **Readings and Q10 widened** (14 December 2026, by the author):
  - **Honterus 1532:** writes neither "Dacia" nor the Dacians, so `dn-0008` and its Evidence were removed.
  - **The Tabula:** names the Dacians only as a people, "Dagae" (the copyist's *Dacae*) and "Dacpetoporiani", never the land. Its feature is kept.
  - **The rule from now on:** a witness is a stage if it writes the Dacian name, of the land or of the people. A people's stage is drawn where the witness places that people, not as a province.
  - **Maps naming several Dacias:** the Parergon (three) and Lazius (two) each stay one feature, with their names in `form`.

**Evidence:** the "a feature with no geometry yet" block of `tests/atlas/build/convert.test.ts`; `docs/research/transylvania/romanian-emergence/wp2-dacia-moving-name.md`.

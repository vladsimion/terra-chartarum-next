# Contract: what the Atlas build writes

The Atlas build is an Astro integration (`src/integrations/atlas.ts`) that runs in `astro:build:done`, after the registry gate and the registry's own outputs. It reads public records only (published and released) and writes into the static output. It fails the build, writing nothing, on any build-time check of [atlas-rule-ids.md](./atlas-rule-ids.md).

## Outputs

| File | Content |
|---|---|
| `data/layers/<slug>.fgb` | a GeoJSON source converted to FlatGeobuf, each feature with `_from_min`, `_from_max`, `_to_min`, `_to_max`, `_from_unc` and `_to_unc` added. A feature whose `geometry` is `null` has no basis for drawing yet (TCX-114): it is judged by every feature check like any other, then left out of the FlatGeobuf and of the facet counts, and listed instead (below) |
| `data/layers/<slug>.pmtiles` | a pre-tiled source copied unchanged |
| `data/layers/<slug>.fgb` (derived) | a layer whose `asset` is `derived:place-roles` has no source file: the build makes it from the registry, one point per public edition and place role at its place's location (`src/atlas/build/network-features.ts`; [spec 012 contract](../../012-printing-network/contracts/network-layer.md)), then converts it as any GeoJSON source. `LIFE-AVAILABILITY` treats the asset as available; `ATLAS-ASSET-SIZE` judges the built file |
| `data/layers/<slug>.info.json` | what the inspector shows about the layer: the whole description, role, theme, envelope, provenance, source dataset title, licence line, methodology links, public essays that use it, rooms and collections (`src/atlas/inspector-data.ts`) |
| `data/layers/<slug>.facets.json` | per declared facet: category values with counts, or the range minimum and maximum |
| `data/overlays/<slug>.json` | the georeferencing annotation of an overlay layer, copied |
| `vendor/maplibre/*` | MapLibre as it ships: `maplibre-gl.mjs`, `maplibre-gl-shared.mjs`, `maplibre-gl-worker.mjs`, `maplibre-gl.css`, copied unchanged from the pinned package |
| `data/basemap.fgb` | the Natural Earth country outlines (copied from `data/basemap/countries.fgb` in the repository, not from a registry; research R11) |
| `data/atlas-index.json` | metadata of public layers and collections for the catalogue (FR-021) |
| `data/atlas-slugs.json` | live slugs and slug histories of public layers and collections |
| `data/place-index.json` | normalised names and locations of public places (research R5) |
| `data/overview/<collection-slug>.svg` | the no-WebGL overview of a collection's default layers (research R6) |

## Features listed, not drawn

The build's result carries `unlocated`: per layer slug, the features it lists but does not draw. Two cases, never pinned and never failing the build:
- a mention whose place has no location, as `id (place name)` (ADR 0030 §6);
- a GeoJSON feature whose `geometry` is `null`, as `id (name)`, or `id` when it has no `name` (TCX-114, WP2: an extent with no named basis yet stays in the layer, so Evidence can target it).

A layer none of whose features is drawn yet still builds: its FlatGeobuf holds no features (geometry type Unknown), and it has no facet counts, so a declared facet with no drawn values is not an `ATLAS-FACET-PROPERTY` failure. The integration logs each list. A layer's `description` names the same features for readers; that sentence is kept in step by hand.

## `atlas-index.json`

`{ layers: [ { slug, title, role, theme, provenance, collections: [slug], rooms: [room name], tags, synonyms, envelope: { from, to }, time_mode, description } ], collections: [ { slug, title, description, members: [slug], default_layers: [slug] } ] }`, ordered by title. Nothing else: no stable id of a layer, no source path, no field of a held entity. `provenance` is the layer-level geometry provenance. The description is the plain first paragraph of the layer's `description` (a field spec 005 adds to layers and collections, spec 001 amendment).

## Feature property conventions

`valid_from` and `valid_to` (EDTF), `geometry_provenance`, `name`, `place` (a place ID), plus the properties named in `facets[]`. The build-added `_from_min`, `_from_max`, `_to_min`, `_to_max` are years (integers, negative for BCE); an undated feature takes the layer envelope's bounds. `_from_unc` and `_to_unc` are 1 when that endpoint carries `?`, `~` or `%` and 0 otherwise: such an endpoint is only possibly valid on its own boundary year, and no width is invented for it (`src/atlas/time.ts`).

## Leak rule

No output may contain the id, slug or title of a held layer, collection, place or essay, or a private value; the registry leak scan runs over these outputs in CI (SC-005, `ATLAS-LEAK`).

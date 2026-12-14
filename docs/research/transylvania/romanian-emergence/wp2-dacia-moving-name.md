# WP2: "Dacia" as a moving name

This is TCX-114, under epic TCX-89 (W4, Cartographic corpus).
- **Where it is defined:** the plan (`romanian-emergence-review-and-plan.md`, §3.5 and §6) defines the work package.
- **Where the design comes from:** the grill of 14 December 2026, Q1–Q11, every recommendation accepted.
- **When it was built:** before the Phase 0 gate, by the author's exception of 14 December 2026, on the same terms as WP1 and WP4. It makes records only; they are all held, and nothing is graded.

## What the layer is

**The idea.** Each feature is one stage of the name: an extent that a named witness, or a cited modern reconstruction, called Dacia. Laid side by side in time, the features show the name moving:
- from Ptolemy's Dacia north of the Danube;
- through the Roman province;
- to the late-Roman Dacias south of the river;
- and back north on the humanist maps.

This is the cartographic spine of the module's essay (WP7).

**Files:**
- features: `data/layers/dacia-name-extents.geojson`;
- layer: `layer-000006`, a `historical` layer whose `geometry:` points at the same file, so that Evidence can target its features;
- dataset: `dataset-000006`.

**Not a `term` record.** ADR 0022's `term` family is for the history of a word. When Stage III builds that family, "Dacia" may become one, and this layer would then be its geography. WP2 needs no new family, rule or ADR.

**Not the existing attestation layers.** The Stage I layers (`dacia-attestations`, research tier) record whether sources name *places* within the Dacia corpus. They do not record where the name *Dacia* itself was placed.

**The dependency the ticket claimed.** TCX-114 said the Stage I Dacia layers already existed. Only part of that holds:
- The Roman Empire in 117 is in the repository, but as 112 polygons without properties, so Dacia can't be picked out of it.
- There is no Dacia Aureliana layer.
- There is no Ptolemaic extent.

WP2 therefore makes its own extents. If the 117 layer's Dacia polygon is ever identified, it can serve as a modern reference outline.

## Rules for the features

**Geometry only from a named basis (Principle III).** A feature gets geometry from one of three sources, each with its `geometry_provenance` on the Evidence:

| Basis | Provenance |
|---|---|
| Traced from a georeferenced scan of the witness (the Tabula, the Parergon, Honterus, Lazius) | `georeferenced_trace` |
| Outlined from Ptolemy's III.8 numbers by a stated transformation | `scholarly_reconstruction`, with `reconstruction: true` |
| A cited modern reconstruction (the Trajanic province; Dacia Aureliana, Ripensis, Mediterranea; Barrington, `source-000020`) | `scholarly_reconstruction`, with `reconstruction: true` |

Until a feature has one of these, its `geometry` is `null`:
- The Atlas build judges it like any other feature, then lists it as not drawn and leaves it out of the FlatGeobuf (spec 005 `contracts/build-outputs.md`, "Features listed, not drawn").
- The layer's description names the undrawn features for readers.
- `modern_reference` is not used: the build accepts it only on a `context` layer.

**Two dates.** `valid_from` and `valid_to` are the time the slider uses:
- for a witness, its own date, when it placed the name there;
- for a Roman administrative unit, its lifespan.

`depicts` holds the period a witness claims to show, when that differs from the witness's date; so far only the Parergon has one. Each label gives both dates.

**Fields:**
- `id` (`dn-NNNN`);
- `name`;
- `stage`;
- `form`: the name as the witness writes it, left empty until read;
- `valid_from` and `valid_to`;
- `depicts`;
- `confidence`;
- `label`;
- `note`.

**Readings.** Locators stay `pending` until a person verifies them (Principle VI). Every confidence is `possible` until the witness is read.

## Slice 1 (14 December 2026)

Claude proposed every feature and Evidence record from general knowledge, not from a reading. The dates are conventional and are to be checked. Every record is held, and nothing is drawn.

| Feature | Stage | Dates | Evidence (source) | Provenance |
|---|---|---|---|---|
| `dn-0001` | Ptolemaic Dacia | c. 150 | `evidence-000041` (`src-ptolemy-geographia`) | scholarly reconstruction |
| `dn-0002` | Dacia on the Tabula Peutingeriana | c. 400, the repository's date (the surviving copy is medieval) | `evidence-000042` (`src-tabula-peutingeriana`) | georeferenced trace |
| `dn-0003` | The Trajanic province | 106 to c. 271 | `evidence-000043` (Barrington, `source-000020`) | scholarly reconstruction |
| `dn-0004` | Dacia Aureliana | c. 271 to c. 285 | `evidence-000044` (Barrington) | scholarly reconstruction |
| `dn-0005` | Dacia Ripensis | c. 285 to c. 600 | `evidence-000045` (Barrington) | scholarly reconstruction |
| `dn-0006` | Dacia Mediterranea | c. 285 to c. 600 | `evidence-000046` (Barrington) | scholarly reconstruction |
| `dn-0007` | Ortelian Dacia (Parergon) | 1595; depicts 106–271 | `evidence-000047` (`src-ortelius-parergon`) | georeferenced trace |
| `dn-0008` | Honterus's Transylvania | 1532 | `evidence-000048` (`src-honterus-chorographia`) | georeferenced trace |
| `dn-0009` | Lazius's Dacia | 1545–1563 (the span of his maps) | none yet | — |

**New record:** Talbert (ed.), *Barrington Atlas of the Greek and Roman World* (Princeton 2000). It is `bibliography_entry-000074` with `source-000020`, taken from the BnF catalogue record ark:/12148/cb37121931x, the atlas volume. The *Map-by-map directory* (ark:/12148/cb37569899q) is not recorded.

**Lazius.** BnF does not hold the 1556 *Regni Hungariae descriptio vera*, so `dn-0009` has no Evidence yet. The BnF holdings the author can choose from (catalogue, 14 December 2026):
- *Hungariae descriptio* / Wolfgango Lazio auct., a single sheet of 50 × 35 cm, catalogued as before 1565 (ark:/12148/cb43549576c; a later printing is ark:/12148/cb407115982);
- *Rei contra Turcas gestae, anno 1556, brevis descriptio, cum adjecta chorographia* (1557), with a map (ark:/12148/cb30757839j);
- *Commentariorum Reipub. romanae … in exteris provinciis … libri duodecim* (1551), which treats the Roman provinces (ark:/12148/cb30757830f);
- the facsimile *Karten der österreichischen Lande und des Königreichs Ungarn aus den Jahren 1545–1563* (1906; ark:/12148/cb40720543r), the source of the 1545–1563 bracket.

**Two features to check.** I'm not sure that the Tabula's segment (`dn-0002`) or Honterus's map (`dn-0008`) writes "Dacia". If either does not, its feature and Evidence are removed, not kept as a stage.

## Still to do

**For the author**

- [ ] Choose the Lazius work; then add its bibliography entry, Source and Evidence for `dn-0009`.
- [ ] Read each witness:
  - fill the locator and `form`;
  - confirm the dates;
  - check that the Tabula and Honterus write "Dacia" (remove a feature that does not);
  - check the Parergon's Van den Broecke number (plan §7).
- [ ] Assign evidence tiers to Barrington and the witnesses (ADR 0027 §3).
- [ ] Decide on release.

**Geometry**, one feature at a time, each with its basis:
- [ ] Georeference and trace the Parergon Dacia map, Honterus 1532, the Tabula's segments and the chosen Lazius map (Allmaps).
- [ ] Read Ptolemy's III.8 coordinates, state the transformation and outline his Dacia.
- [ ] Read the Barrington map and grid squares for the four Roman units, then draw them as reconstructions.

**Later**

- [ ] Piccolomini's "Flaccus" etymology belongs in the essay, not the layer: an etymology has no extent.
- [ ] If Stage III builds the `term` family, link a "Dacia" term record to this layer.

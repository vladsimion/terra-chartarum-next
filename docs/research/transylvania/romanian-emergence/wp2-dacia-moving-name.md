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
| `dn-0002` | The Dacians on the Tabula Peutingeriana (Dagae) | c. 400, the repository's date (the surviving copy is medieval) | `evidence-000042` (`src-tabula-peutingeriana`) | georeferenced trace |
| `dn-0003` | The Trajanic province | 106 to c. 271 | `evidence-000043` (Barrington, `source-000020`) | scholarly reconstruction |
| `dn-0004` | Dacia Aureliana | c. 271 to c. 285 | `evidence-000044` (Barrington) | scholarly reconstruction |
| `dn-0005` | Dacia Ripensis | c. 285 to c. 600 | `evidence-000045` (Barrington) | scholarly reconstruction |
| `dn-0006` | Dacia Mediterranea | c. 285 to c. 600 | `evidence-000046` (Barrington) | scholarly reconstruction |
| `dn-0007` | Ortelian Dacia (Parergon) | 1595; depicts 106–271 | `evidence-000047` (`src-ortelius-parergon`) | georeferenced trace |
| ~~`dn-0008`~~ | ~~Honterus's Transylvania~~ | 1532 | ~~`evidence-000048`~~, removed 14 December 2026: the map does not write "Dacia" | — |
| `dn-0009` | Lazius's Dacia | 1570 (Ortelius's printing of Lazius's 1556 Hungary) | `evidence-000081` (`source-000030`), added 14 December 2026 | georeferenced trace |

**New record:** Talbert (ed.), *Barrington Atlas of the Greek and Roman World* (Princeton 2000). It is `bibliography_entry-000074` with `source-000020`, taken from the BnF catalogue record ark:/12148/cb37121931x, the atlas volume. The *Map-by-map directory* (ark:/12148/cb37569899q) is not recorded.

**Lazius.** The author chose the witness on 14 December 2026: Lazius's *Hungariae descriptio* as Ortelius printed it in the *Theatrum orbis terrarum* (Antwerp: Gielis Coppens van Diest, 1570), engraved by Frans Hogenberg. The copy is the David Rumsey Map Collection's, list no. 10000.093:
- the record: https://www.davidrumsey.com/luna/servlet/detail/RUMSEY~8~1~275306~90048459;
- the full-resolution scan, through the Internet Archive: https://archive.org/details/dr_hungariae-descriptio-wolfgango-lazio-auct-cum-privilegio-10000093;
- licence CC BY-NC-SA 3.0, with the credit "David Rumsey Map Collection, David Rumsey Map Center, Stanford Libraries".

**New records:** `bibliography_entry-000084`, `source-000030` and `evidence-000081`, all held. `dn-0009` is now dated 1570, the date of this witness, not 1545–1563.

**Why this copy.** BnF does not hold the 1556 *Regni Hungariae descriptio vera*. None of its four Lazius holdings has a Gallica scan:
- *Hungariae descriptio*, before 1565 (ark:/12148/cb43549576c), and a later printing (ark:/12148/cb407115982);
- *Rei contra Turcas gestae … cum adjecta chorographia* (1557; ark:/12148/cb30757839j);
- *Commentariorum Reipub. romanae … libri duodecim* (1551; ark:/12148/cb30757830f);
- the 1906 facsimile of the 1545–1563 maps (ark:/12148/cb40720543r).

Other copies of the Ortelius printing:
- **for comparing states:** Vrients's 1608 printing, Rumsey 10001.282;
- **not used:** the University of Alberta's 1570 and 1571 copies on the Internet Archive (`WCW_33147`, `WCW_33146`). They carry Canadian copyright terms, and the 1570 copy is annotated by hand.

Lazius's *Typi chorographici* (1561) is also scanned, but it maps only the Austrian lands. If a scan of the 1556 original turns up (Budapest, OSZK; Vienna, ÖNB; Arcanum), it can replace this witness, and the date goes back to 1556.

**Three features to check** (see Readings for the outcome). I'm not sure that the Tabula's segment (`dn-0002`), Honterus's map (`dn-0008`) or Lazius's Hungary (`dn-0009`) writes "Dacia". If one does not, its feature and Evidence are removed, not kept as a stage.

## Readings (14 December 2026)

Claude read the scans the author downloaded. Every reading is proposed by AI and still to verify on the image. The locators stay `pending`, and each feature's `form` is filled but marked "to verify" in its note.

| Feature | Scan read | Does it write "Dacia"? | Reading |
|---|---|---|---|
| `dn-0001` Ptolemy | Commons, a Latin manuscript's *Nona Europe tabula* | Yes | "DACIA", between the Tisza and the Hierasus. The feature's outline still comes from the III.8 numbers. The manuscript is not yet identified. |
| `dn-0002` Tabula | ÖNB Cod. 324: the author's scans, then the omnesviae.org IIIF image of the whole roll (host allowed on 14 December 2026) | **No**, across all of segments VII and VIII | Peoples only: "Sarmatarum", "Amaxobii Sarmatae" and "Lupiones Sarmate" on VII; "Venadi Sarmatae", "Blastarni", "Dacpetoporiani", "Piti", "Gaete" and "Dagae" on VIII. The roads to Tibisco, Sarmategte, Romula and Porolisso are drawn, but the region is not named. |
| `dn-0007` Parergon | BnF copy on Gallica: the map and both text pages | Yes, three times | "Dacia Mediterranea, quae Gepidia", "Dacia Ripensis" and "Dacia Alpestris", all lettered north of the Danube. |
| `dn-0008` Honterus | Commons, 1532 | **No** | Not in the title, the regions, the margins, the dedication or either verse. |
| `dn-0009` Lazius | Rumsey 10000.093 (1570) | Yes, twice | "Transilvania Herdel, olim Dacia mediterr." and, over Wallachia, "Havasalfeulde … olim Dacia Alpestris". |

**What the readings change:**
- **Honterus (`dn-0008`):** removed on 14 December 2026, with `evidence-000048`, at the author's word (Q10). `src-honterus-chorographia` stays: other records use it. The other features keep their ids.
- **The Tabula (`dn-0002`):** the whole Dacian stretch writes no "Dacia". The author kept the feature on 14 December 2026, as "The Dacians on the Tabula Peutingeriana", with `form` "Dagae; Dacpetoporiani". **This widens Q10:** a witness is a stage if it writes the Dacian name, whether of the land or of the people. Its extent, when drawn, is where the Table places the people. Honterus stays removed, because he writes neither. For the essay: the road map draws the province but names only its peoples. One of them is the Dacians: "Dagae", the copyist's spelling of *Dacae* (ToposText's transcription, `topostext.org/work/236`, as the author noted), and "Dacpetoporiani". So the name is on the map, but as a people, not as the land.
- **Several Dacias on one map:** the Parergon letters three and Lazius two. The author decided on 14 December 2026 that each map stays one feature, and its several names go in `form`.
- **A chain between the witnesses:** Lazius's "Dacia Alpestris" over Wallachia is the source Ortelius names in 1595. His text reads: "Sunt (inter quos Lazius) qui Alpestrem addunt: quo freti antiquorum scripto, mihi ignotum". This belongs in the essay.
- **The Parergon's copy:** `evidence-000047` now names the scan as its `consulted_copy`, the BnF copy on Gallica, ark:/12148/btv1b53194602t (recorded 14 December 2026). The ark came from the Wikimedia Commons file name, and the author checked it on Gallica the same day: it is the 1595 Parergon Dacia map.
- **The Flaccus etymology:** the Parergon's text verso derives Wallachia's name from Flaccia, "a Flacco quodam Romano". That gives the essay an early modern witness for the etymology (see Later).
- **The Van den Broecke number for Lazius:** Rumsey's record gives the 1570 Lazius map as Van den Broecke Ort 150 (Koeman Ort 42), and it is now in `bibliography_entry-000084`. The Parergon's number, Van den Broecke Ort 212 as `evidence-000005` gives it, was checked on 14 December 2026 against Rumsey's record of its copy of the plate (10001.399, in the 1608 Vrients edition: Koeman Ort 30P; Van der Krogt 7710H:31; Van den Broecke Ort 212), read from its Internet Archive mirror. It is noted in `evidence-000047`.

## Still to do

**For the author**

- [x] Choose the Lazius work; then add its bibliography entry, Source and Evidence for `dn-0009` (the 1570 Rumsey copy, 14 December 2026).
- [ ] Read each witness:
  - fill the locator and `form`;
  - confirm the dates;
  - check that the Tabula, Honterus and Lazius write "Dacia" (remove a feature that does not);
  - ~~check the Parergon's Van den Broecke number (plan §7)~~: done, Ort 212 (14 December 2026).
- [x] Assign evidence tiers to Barrington and the witnesses (ADR 0027 §3; 14 December 2026, proposed by Claude at the editor's request, the editor may revise):
  - Barrington (`source-000020`): `G`, modern scholarship. A research essay that cites it needs a bias audit.
  - Ptolemy (`src-ptolemy-geographia`), the Tabula (`src-tabula-peutingeriana`), the Parergon (`src-ortelius-parergon`) and Lazius (`source-000030`): `F`, maps and images.
  - Ptolemy is the judgement call. *Geographia* III.8 is a coordinate catalogue, a text, so `D` is the alternative. WP2 uses it for where Ptolemy placed Dacia, which is a question about perception, so it is `F`. The editor kept `F` the same day: III.8 is a map written as coordinates, and `D`'s checks are for narrative.
- [ ] Decide on release.

**Geometry**, one feature at a time, each with its basis:
- [ ] Georeference and trace the Parergon Dacia map, Honterus 1532, the Tabula's segments and the chosen Lazius map (Allmaps).
- [ ] Read Ptolemy's III.8 coordinates, state the transformation and outline his Dacia.
- [ ] Read the Barrington map and grid squares for the four Roman units, then draw them as reconstructions.

**Later**

- [ ] Piccolomini's "Flaccus" etymology belongs in the essay, not the layer: an etymology has no extent.
- [ ] If Stage III builds the `term` family, link a "Dacia" term record to this layer.

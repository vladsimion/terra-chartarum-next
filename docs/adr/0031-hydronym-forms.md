# ADR 0031 — Hydronym forms: a held river-name layer outside CND, with competing derivations as cited rows

**Status**: Accepted · **Date**: 2026-12-14 · **Jira**: TCX-113 (WP3 grill) · **Epic**: TCX-87 (TRANS-W1) · **Extends**: ADR 0002 (CND deferred), ADR 0007 (EDTF dates), ADR 0013 (Atlas contracts), ADR 0020 (confidence), ADR 0030 (ethnonym mentions)

## Context
WP3 of the Romanian-emergence module (`docs/research/transylvania/romanian-emergence/romanian-emergence-review-and-plan.md`, §6) asks for a layer of about 6–10 rivers, each with its classical, medieval and modern forms and the competing derivations. It serves T-PN's *transmission path* field (`docs/research/transylvania/hypotheses.md`): whether a major river-name reached Romanian directly from Latin, or through Slavic or Hungarian. H1.1, H1.2 and H1.3 are each weakened by one answer.

Each form is a source naming a place, which makes it an **Attestation**, CND's family. ADR 0002 defers CND until its pilot is accepted. The plan left open (§8.4) whether WP3 waits for CND or ships a reduced fallback that does not depend on it. The author chose the fallback on 14 December 2026, held and graded against nothing, as for WP1, WP2 and WP4. The CND pilot release (`dacia-attestations-research`) has no rivers: its place types are settlement, fortification, archaeological site and crossing. The fallback therefore duplicates no CND row that exists today.

## Decision
1. **A hydronym form** is one dated, written form of a river's name in one source, with its locator. In shape it is an Attestation (place × source × form). It is an authored row of `data/layers/hydronym-forms.yaml`, under `forms:`, with an id `hf-NNNN` that is never reused or renumbered. The rows are not registry records and form no new family. Each row is marked `corpus: none`, as ADR 0002's amendment marks Trench A's cells. When CND is accepted, a row gains `attestation` (the id of its CND Attestation), CND becomes canonical, and nothing else changes. Hand-made Attestation records now were rejected, as for Trench A: CND would duplicate them (Principle V).
2. **Rivers only.** The fallback covers river names, for T-PN's transmission path. T-PN's other half, the first attestation of Romanian settlement names by county, waits for CND. A general name-form file would rebuild CND outside CND.
3. **The river is a Place** with `place_type: river`. In this slice it is `location_status: unlocated`. Its standard modern names (ro, hu, de) are on the Place's `names`, not rows. The layer draws nothing yet: the build lists each river as not drawn, and the layer's description names them. A course gets drawn only from a named basis, decided later. Natural Earth's rivers are a `modern_reference`, which the build accepts only on a `context` layer.
4. **A form's fields:** `id`, `river`, `source`, `locator` (`value`, `state`, as on Evidence), `form` (`{ text, language }`), `valid_from`, `valid_to`, `confidence` and `corpus` (or `attestation`). It may also carry `contested` and `note`.
   - The dates are those of the *document that carries the form*: the composition date of a narrative or geographic text, the issue date of a charter, the date of an inscription. A form known only from a later copy keeps the original's date and says so in `note`.
   - `form.language` is the language of the *text* (Greek, Latin, the chancery Latin of Hungary, Slavonic, Romanian). It is never the name's language of origin, because that is what the derivations argue about. The first Romanian-language written form is an ordinary row.
5. **Competing derivations** are a second kind of row in the same file, under `derivations:`, with an id `hd-NNNN`. Each states its `river` and its `path` (`transmission_path`):
   - `direct`: from the ancient form straight into Romanian;
   - `via_slavic`;
   - `via_hungarian`;
   - `other`, which needs a `note`.

   At least one textual Evidence targets each derivation as a feature of the layer, citing the scholar's work with its locator. Two scholars who give the same path share a row, each with their own Evidence. The Evidence schema is unchanged. The project adopts no derivation and writes none of its own (plan §4).
6. **Confidence** on a form rates only the *identification*: "this form in this source names this river".
   - A disputed identification is `contested: true` and allows at most `possible`.
   - `secure` needs a verified locator and an undisputed identification.

   On a derivation's Evidence, confidence rates only the *attribution*, "this scholar gives this path", and never the etymology. Nothing is graded against Q1 until the Phase 1 thresholds are fixed.
7. **The layer is derived:** `asset: derived:hydronym-forms`, with a dataset. Like the other derived layers, it reads only the public view.

## Considered options
- **Waiting for CND:** rejected by the author (plan §8.4). T-PN's transmission path would wait on an unrelated pilot.
- **Attestation records made by hand now:** rejected (decision 1).
- **One row per river with a nested list of forms:** rejected. It does not map one-to-one onto CND.
- **A general name-form file for every place:** rejected (decision 2).
- **A `transmission_path` field on Evidence that targets the Place:** rejected in favour of derivation rows, which leave the Evidence schema unchanged, as ADR 0030 does.
- **Drawing Natural Earth's modern courses:** rejected for this slice (decision 3).

## Consequences
- **Gate rules** (spec 001 `contracts/rule-ids.md`), all errors at every lifecycle:
  - `HYDRONYM-ROW`: a malformed row (a missing or duplicate id, a missing field, an ill-typed optional field, neither `corpus: none` nor `attestation`);
  - `HYDRONYM-PLACE`: the river is a Place with `place_type: river`;
  - `HYDRONYM-SOURCE`: the source is a Source and the locator's state is `pending` or `verified`;
  - `HYDRONYM-DATES`: both dates are EDTF and in order;
  - `HYDRONYM-PATH`: the path is in `transmission_path`, and `other` has a note;
  - `HYDRONYM-EVIDENCE`: each derivation has at least one textual Evidence;
  - `HYDRONYM-CONFIDENCE`: the caps of decision 6.
- `REF-FEATURE` accepts an `hf-` or `hd-` id as a feature of the layer. `PROV-GEOMETRY` skips the layer, because its asset is derived.
- **GLOSSARY.md** gains **Hydronym form** and the `transmission_path` vocabulary.
- **The plan's §8.4** is closed, and §6 records the fifth exception to the Phase 0 gate: records only, held, nothing graded.
- **The plan and the first slice** are in `docs/research/transylvania/romanian-emergence/wp3-hydronym-forms.md`.

# ADR 0030 — Ethnonym mentions: authored layer rows that place a people or Romance speech

**Status**: Accepted · **Date**: 2026-12-14 · **Jira**: TCX-112 (WP4 grill) · **Epic**: TCX-87 (TRANS-W1) · **Extends**: ADR 0007 (EDTF dates), ADR 0013 (Atlas contracts), ADR 0020 (confidence), ADR 0029 (residence intervals)

## Context
WP4 of the Romanian-emergence module (`docs/research/transylvania/romanian-emergence/romanian-emergence-review-and-plan.md`, §3.4) asks for a "witness layer of Vlach attestations": the early passages that place the Vlachs, with place, date, source and confidence. Q1 of the Stage II hypotheses needs it: H1.2 predicts "Vlachs named in Balkan sources well before Transylvanian ones".

Neither word fits the project's vocabulary. An **Attestation** is place × source × form, a source *naming a place*: it is CND's family, deferred by ADR 0002. A **Witness** is one copy of a map. One of the plan's candidates does not even name the Vlachs: the 587 "torna, torna fratre" episode records Romance speech south of the Danube. Treating that as a mention of a people would be the language / population conflation that Principle III and the plan (§4) warn against.

## Decision
1. **An ethnonym mention** is one passage of one source that places a people, or Romance speech, at a place and a reported time. It is not an Attestation and not a Witness. The plan's "witness layer" is this layer.
2. **Authored rows, as in ADR 0029.** A mention is one row of a mentions file, one file per layer: `data/layers/vlach-mentions.yaml` for this one, ids `vm-NNNN`, never reused or renumbered. The rows are not registry records and form no new family. Evidence targets a row as a feature of the layer. Each row states `kind`, `place`, `valid_from`, `valid_to` and `confidence`. It may also carry:
   - `form` (`{ text, language }`, the words as the edition prints them, left empty until a person reads the passage);
   - `contested`, `derived_evidence`, `reconstruction` and `note`.

   The code and the rules are generic, so a later Cuman or Szekler layer adds a file and an entry in `MENTION_LAYERS`, not new rules.
3. **Two kinds** (`mention_kind`):
   - `ethnonym`: the passage names the people;
   - `speech`: it records words of a Romance vernacular, whether or not it names anyone.

   The two support different claims and are kept apart in the data and in the legend.
4. **Two dates.** A row's `valid_from` and `valid_to` are the date the passage *reports*. Each Evidence record carries its source's *composition* date in its own `valid_from`. The layer is timed per feature by the reported date, and a point's label gives both, so a late source shows as late. Every passage is `textual` Evidence.
5. **Confidence** rates only the row's claim: "this source places Vlachs (or Romance speech) here at this time". It says nothing about continuity or ethnicity. On top of `FRAMEWORK.md`:
   - (i) a passage whose source took it from another source's passage counts as the same witness; the row lists it in `derived_evidence`;
   - (ii) when every source was composed more than a century after `valid_to`, the row allows at most `possible`;
   - (iii) when scholars dispute what the passage shows, the row is `contested: true` and allows at most `possible`, and each reading is its own Evidence citing the scholars who hold it. No reading is adopted.
   - `secure` needs passages from two different Sources, neither listed in `derived_evidence`, and a verified locator.
6. **Any Place, drawn only where located.** A row names a Place of any `location_status`. A region (the Haemus, Thessaly) is a Place of `place_type: region` with `location_status: unlocated`. It gets no polygon and no centroid, because a centroid would be a pin with no basis (Principle III). The build draws only rows whose Place has a location. It lists the rest by id and place, in the build log and in the layer's description. Drawing regions as areas is deferred. This is a deliberate difference from ADR 0029, where an interval's seat must be located.
7. **The layer is derived.** The layer record declares `asset: derived:vlach-mentions`, and the build draws each located mention as a point at its Place's location. Like the printing network and the residence intervals, it reads only the public view. A mention whose place, or every passage, is held is left off and counted.
8. **Scope of this layer.** It covers narrative and literary sources from the 6th to the 13th century, on both banks of the Danube. Charters naming Vlachs belong to the Vlach charters register that `hypotheses.md` plans for Phase 1, not here. Neacșu's letter (1521) is outside the window and belongs to Stage III.
9. **The "dark millennium"** (c. 271–c. 1000) is stated in the layer's description as a typed absence. Whether it means non-survival or meaningful silence is left to the essay (WP7). There are no `silence` rows: choosing a silence state for each source is itself contested, and the TCX-95 grill dropped the one hypothesis line that argued from silence.

## Considered options
- **Reusing Attestation with a new form:** rejected. It blurs CND's definition and falls under ADR 0002's deferral.
- **A new family, `ethnonym_mention`:** rejected, as for residence intervals (ADR 0029): a spec 001 amendment, a schema and a release state for one layer's data.
- **One file for every people, with a `people` field:** rejected. `speech` rows name no people.
- **A field on Evidence marking a dependent source:** rejected in favour of `derived_evidence` on the row, which leaves the Evidence schema unchanged.
- **Pinning a region at a representative point:** rejected (decision 6).
- **Silence rows for the dark millennium:** rejected for this layer (decision 9). They can be reconsidered at the essay's Outline.

## Consequences
- **Gate rules** (spec 001 `contracts/rule-ids.md`), all errors at every lifecycle:
  - `MENTION-ROW`: a malformed row (missing or duplicate id, missing field, ill-typed optional field);
  - `MENTION-KIND`: the kind is `ethnonym` or `speech`;
  - `MENTION-PLACE`: the place is a Place;
  - `MENTION-DATES`: both dates are EDTF and in order;
  - `MENTION-EVIDENCE`: at least one textual passage targets the row, each with its composition date, and `derived_evidence` names only those passages;
  - `MENTION-CONFIDENCE`: the caps of decision 5.
- `REF-FEATURE` accepts a mention id as a feature of its layer. `PROV-GEOMETRY` skips the layer, because its asset is derived.
- **GLOSSARY.md** gains **Ethnonym mention** and the `mention_kind` vocabulary.
- **The plan and the first slice** are in `docs/research/transylvania/romanian-emergence/wp4-vlach-mentions.md`. Slice 1 holds two rows, both `possible` and held, with AI-proposed passages whose locators are `pending` and whose `form` is empty: the 587 episode (Theophylact, with Theophanes as derived evidence, contested) and Kekaumenos on the Vlachs of Thessaly. Both places are unlocated regions, so the slice draws no points. Anonymus waits for the editor's choice of edition.
- **Built before the Phase 0 gate,** by the author's exception of 14 December 2026, like WP1: records only, held, nothing graded against Q1 until the Phase 1 thresholds are fixed.

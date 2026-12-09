# ADR 0029 — Residence intervals: authored layer rows that rest on charters

**Status**: Accepted · **Date**: 2026-12-09 · **Jira**: TCX-85 (grill of the princely seats) · **Epic**: TCX-79 (Stage III) · **Extends**: ADR 0007 (EDTF dates), ADR 0013 (Atlas contracts), ADR 0020 (confidence), ADR 0021 (place roles), ADR 0023 (person records)

## Context
The Târgoviște essay tests whether Târgoviște was a fixed capital or a seat the court moved to and from (its H1 and H2). It needs the dates at which each prince of Wallachia held court at Argeș, Târgoviște or Bucharest, and later the Moldavian seats. The glossary already defines a **Princely seat** (TCX-84 grill) but nothing records when a seat was one.

The evidence is mostly the princes' own charters and letters, which name the place they were written ("scris în Târgoviște") and give a date. It is tempting to compute the intervals from them: the first and last charter per place. But a charter's place shows where the chancery was that day. Princes issued charters on campaign and while travelling, so a computed interval would look objective while saying more than its sources.

## Decision
1. **An interval is authored, not computed.** A *residence interval* says that one prince is attested holding court at one seat over a span. It is one row of `data/layers/residence-intervals.yaml`, with a stable id `ri-NNNN` that is never reused or renumbered. The rows are not registry records and form no new family: they are a layer's data, like the corridors layer's features, and Evidence targets them as layer features.
2. **One interval per prince per seat.** A reign that used two seats has two intervals, and they may overlap. Each row names its `place` (a Place ID), its `prince` (a Person ID), `valid_from` and `valid_to` (EDTF), a `confidence`, and `reconstruction` (true when a bound is inferred).
3. **Bounded by the charters.** `valid_from` and `valid_to` are the dates of the first and last charter dated at the place that the interval cites. An interval is stretched to the limits of a reign only when a source says so, and is then marked `reconstruction: true`. A single charter gives an interval of one day (from = to), drawn as a point.
4. **Every interval rests on a charter.** Each charter is one Evidence record targeting the feature (`target: { entity: <layer>, feature: ri-NNNN }`), with `evidence_type: archival`, the charter's date as its `valid_from`, and its edition and locator. A chronicle, a traveller or a foreign letter may support or extend an interval as non-archival Evidence.
5. **Confidence.** Charters come from one chancery, so they are not independent sources (`FRAMEWORK.md`). Charters alone give at most `probable`. `secure` needs at least one non-archival source that agrees, and a single-charter interval is never `secure`.
6. **A seat is derived.** A place is a princely seat because it has a residence interval. Nothing on the Place record says so.
7. **The prince is a person record** (ADR 0023), minted when an interval first needs him. **Person** is widened to include someone who acts in the evidence studied.
8. **The layer is derived.** The layer record declares `asset: derived:residence-intervals`. The build draws each interval as a point at its Place's location, so no coordinate is stored twice. Like the printing network, it reads only the public view of the registry. An interval whose place or prince is still held is not drawn, and the build reports how many were withheld. The layer is timed `per_feature`.
9. **Editions.** Charters are cited from *Documenta Romaniae Historica*, series B (DRH B). DIR is used where DRH B has not reached a charter. Tocilescu's *534 documente istorice slavo-române* (1931) may be cited while DRH B cannot be read here. A charter's DRH B reading replaces a Tocilescu reading once a person has read the DRH B page. A reading proposed by AI is `proposed_by: ai` with a `pending` locator.
10. **Drawing spans in an essay** is not part of this decision. The shared essay Timeline plots single years, and whether it gains spans is decided at the Târgoviște essay's Build stage.

## Considered options
- **Computing intervals from charter dates:** rejected (Context).
- **A new family, `residence_interval`:** rejected for now. It would need a spec 001 amendment, its schema and its own release state, for what is one layer's data. Rows follow the layer's release.
- **A `seat_intervals` field on Place:** rejected. It puts a contested historical claim into the place authority, beside the names and the location.
- **A hand-drawn GeoJSON file, as for the corridors:** rejected. It would copy each seat's coordinates.
- **One interval per seat, whoever reigned:** rejected. It hides a reign that used two seats, which is exactly what H2 asks about.
- **A gate error for an interval on a held place or prince:** rejected in favour of leaving it off the public layer (decision 8), as the printing network does with held places.

## Consequences
- **Gate rules** (spec 001 `contracts/rule-ids.md`), all errors at every lifecycle:
  - `RESIDENCE-PLACE`: the place is a Place with a location;
  - `RESIDENCE-PRINCE`: the prince is a Person;
  - `RESIDENCE-DATES`: both dates are EDTF and `valid_from` is not after `valid_to`;
  - `RESIDENCE-CHARTER`: at least one archival Evidence record targets the interval;
  - `RESIDENCE-BOUNDS`: unless `reconstruction` is true, the bounds equal the earliest and latest archival Evidence dates;
  - `RESIDENCE-CONFIDENCE`: `secure` needs non-archival Evidence and more than one day.
  - `RESIDENCE-ROW` reports a malformed row (missing id, duplicate id, missing field).
  - `REF-FEATURE` accepts an interval id as a feature of the residence-intervals layer.
  - `PROV-GEOMETRY` does not ask Evidence about a feature of a derived layer for its geometry provenance: the point is drawn at the Place's location, and the Place carries that provenance (decided by the author after the first slice, 9 December 2026).
- **GLOSSARY.md** gains **Residence interval**, refines **Princely seat** and widens **Person**.
- **The plan and the first slice** are in `docs/research/stage-3/princely-seats.md`: Târgoviște and Bucharest first; Argeș waits for DRH B, because Tocilescu has no dated charter from it.
- **Known consequence:** two princes who alternated on the throne at one seat (Dan II and Radu II at Târgoviște in the 1420s) get overlapping intervals at the same place. The span says when each is attested there, not that he reigned without a break.

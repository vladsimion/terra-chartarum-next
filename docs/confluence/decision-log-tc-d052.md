# Confluence entry: Decision Log (page 12648509)

Published 2026-12-17 in page version 27 (TC-D052 to TC-D054 appended together, in ADR order), directly after TC-D051; the rest of the page was left unchanged (checked by reading the page back). The text below is what was published.

### TC-D052 — when a prince held court at a seat is an authored interval resting on charters

**Date:** 9 December 2026    
**Status:** Accepted (decided by the author) · **ADR:** 0029 · **Extends:** ADR 0007, 0013, 0020, 0021, 0023 · **Jira:** TCX-85 (epic TCX-79)

**Decision:** a *residence interval* says that one prince is attested holding court at one seat over a span. It is one row of `data/layers/residence-intervals.yaml` (id `ri-NNNN`), not a registry record, and Evidence targets it as a feature of a layer whose asset is `derived:residence-intervals`. Its ends are the dates of the first and last charter dated at the place that it cites, unless it is marked `reconstruction: true`. Charters alone give at most `probable`; `secure` needs a source outside the chancery and more than one day. A place is a princely seat because it has an interval, and the prince is a Person record. The build draws each interval at its seat's location from the public view, leaving out and counting any whose seat or prince is held. Charters are cited from DRH B, then DIR, and from Tocilescu (1931) while DRH B cannot be read.

**Context:** the Târgoviște essay (TCX-84) tests whether Târgoviște was a fixed capital or a seat the court moved to and from. A charter's place shows where the chancery was on one day, and princes issued charters on campaign, so an interval computed from charters would look objective while saying more than its sources.

**Alternatives considered:** intervals computed from the charters. Rejected for that reason. A `seat_of` field on the Place. Rejected: it would store as a fact what is a judgement about evidence. A gate error for an interval on a held place or prince. Rejected in favour of leaving it off the public layer, as the printing network does with held places.

**Consequences:**

- seven `RESIDENCE-*` rules judge the rows as errors at every lifecycle, and `REF-FEATURE` accepts an interval id as a feature of the layer; each rule has a named mutation;
- `PROV-GEOMETRY` no longer asks Evidence about a feature of a derived layer for its geometry provenance: the point is the Place's location, and the Place carries it;
- the first slice (TCX-85) proposes two intervals from Tocilescu nos. 54 and 80, Târgoviște 1437 and Bucharest 1470, each `probable`, with `pending` locators proposed by AI and the layer held;
- Argeș and the full sequence of reigns wait for DRH B.

**Evidence:** `tests/registry/unit/residence-intervals.test.ts`, `tests/atlas/unit/residence-features.test.ts`, the derived-residence block of `tests/atlas/build/convert.test.ts`; seven named mutations in `tests/registry/support/mutations.ts`.

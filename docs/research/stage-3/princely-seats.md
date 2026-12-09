# Princely seats over time: plan

Stage III rank 4, TCX-85 (epic TCX-79). Grilled on 9 December 2026: the decisions are ADR 0029, and the terms are **Residence interval**, **Princely seat** and **Person** in `GLOSSARY.md`. No full spec: this reuses the layer, Evidence and person models and the printing network's derived-asset build.

**What it is for.** The Târgoviște essay (`docs/essays/targoviste.md`) declares `seats-timeline` once Târgoviște has an interval from a charter, and tests its H2 ("a fixed capital") against the intervals.

## The model, in one paragraph

Each row of `data/layers/residence-intervals.yaml` says that one prince is attested holding court at one seat, from the first to the last charter dated there. Each charter is an archival Evidence record targeting the row as a feature of the layer `layer-000004`, whose asset is `derived:residence-intervals`. The build draws each public row as a point at its Place's location. Seven `RESIDENCE-*` rules check the rows (ADR 0029, Consequences).

## Slices

1. **Wallachia, first intervals** (this PR): Târgoviște and Bucharest, one interval each, from Tocilescu (1931). Proposed by AI, every locator `pending`, layer held.
2. **Wallachia from DRH B**: Argeș, the full sequence of reigns to 1714, and DRH B readings replacing Tocilescu's. Needs a readable DRH B.
3. **Moldavia**: Siret, Suceava, Iași, from DRH A, on the same model.

## First slice: what Tocilescu gives

Tocilescu, *534 documente istorice slavo-române din Țara Românească și Moldova privitoare la legăturile cu Ardealul, 1346–1603* (Bucharest, 1931; printed in Vienna 1905–06), read through the Internet Archive's text of the dacoromanica.ro scan on 9 December 2026. The dates below are read from each document's own dating clause (Byzantine year), not only from Tocilescu's headings.

| Interval | Seat | Prince | Charter | Dating clause (Tocilescu's translation) | Date |
|---|---|---|---|---|---|
| `ri-0001` | Târgoviște | Vlad II Dracul | no. 54, privilege for Brașov | "a scris-o Mihail diacul în scăunala Târgoviște, în luna lui Aprilie 8 dile, în anul 6945" | 1437-04-08 |
| `ri-0002` | Bucharest | Radu III cel Frumos | no. 80, letter to Brașov | "Scris în cetatea București, în luna Martie 6, în anul 6978, indictionul 3" | 1470-03-06 |

Both are single-charter intervals (`probable`, drawn as a point). No. 54 calls Târgoviște "scăunala", the seat.

**Other candidates, for slice 2:**
- Târgoviște: no. 7 (Radu II, 1421-11-21), no. 10 (Dan II), no. 18 and 19 (Dan II, 1431-01-30, from the heading only; the dating clause was not read), no. 92 (Basarab Laiotă, 1475-07-11).
- **No. 10 is dated two ways.** Tocilescu's heading says 1420 October 23. The document's own clause reads "în anul 6931, endiction 1, Octombre 23", which is 1422. The DRH B reading should settle it.
- Argeș: no. 17 (Dan II) is undated, so it cannot bound an interval. Argeș waits for DRH B.
- Bucharest is first attested in a charter of Vlad III of 1459 (DRH B), which is not in Tocilescu, whose documents concern Transylvania only.

## Tasks

- [x] Grill (9 December 2026): ADR 0029, `GLOSSARY.md`.
- [x] Rules `RESIDENCE-*` and the `REF-FEATURE` extension, test-first; spec 001 `contracts/rule-ids.md` and `data-model.md` amended; `npm run status -- --write`.
- [x] Derived layer build, test-first.
- [x] First slice: two persons, the Tocilescu bibliography entry and Source, two archival Evidence records, the layer and its dataset, all held.
- [ ] You: the two charters carry `PROV-GEOMETRY` warnings (a claim about a feature names its geometry provenance), which become errors at `ready_for_build`. The point's geometry is the seat's, so either the rule skips derived layers or each charter states the seat's provenance. Decide which.
- [ ] You: assign the Tocilescu Source its `evidence_tier` (ADR 0027 §3).
- [ ] You: read nos. 54 and 80 against the scan and verify the locators (page and dating clause).
- [ ] You: decide when the layer is released.
- [ ] Slice 2, once DRH B can be read.

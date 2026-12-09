# Princely seats over time: plan

Stage III rank 4, TCX-85 (epic TCX-79). Grilled on 9 December 2026: the decisions are ADR 0029, and the terms are **Residence interval**, **Princely seat** and **Person** in `GLOSSARY.md`. No full spec: this reuses the layer, Evidence and person models and the printing network's derived-asset build.

**What it is for.** The Târgoviște essay (`docs/essays/targoviste.md`) declares `seats-timeline` once Târgoviște has an interval from a charter, and tests its H2 ("a fixed capital") against the intervals.

## The model, in one paragraph

Each row of `data/layers/residence-intervals.yaml` says that one prince is attested holding court at one seat, from the first to the last charter dated there. Each charter is an archival Evidence record targeting the row as a feature of the layer `layer-000004`, whose asset is `derived:residence-intervals`. The build draws each public row as a point at its Place's location. Seven `RESIDENCE-*` rules check the rows (ADR 0029, Consequences).

## Slices

1. **Wallachia, first intervals** (PR #248, merged): Târgoviște and Bucharest, one interval each, from Tocilescu (1931). Proposed by AI, every locator `pending`, layer held.
2. **Wallachia from DRH B**: Argeș, the full sequence of reigns to 1714, and DRH B readings replacing Tocilescu's. Needs a readable DRH B.
3. **Moldavia**: Siret, Suceava, Iași, from DRH A, on the same model. A first Suceava slice is proposed from Tocilescu (below), which stands in for DRH A as it does for DRH B; DRH A readings replace it once read.

## First slice: what Tocilescu gives

Tocilescu, *534 documente istorice slavo-române din Țara Românească și Moldova privitoare la legăturile cu Ardealul, 1346–1603* (Bucharest, 1931; printed in Vienna 1905–06), read through the Internet Archive's text of the dacoromanica.ro scan on 9 December 2026. The dates below are read from each document's own dating clause (Byzantine year), not only from Tocilescu's headings.

| Interval | Seat | Prince | Charter | Dating clause (Tocilescu's translation) | Date |
|---|---|---|---|---|---|
| `ri-0001` | Târgoviște | Vlad II Dracul | no. 54, privilege for Brașov | "a scris-o Mihail diacul în scăunala Târgoviște, în luna lui Aprilie 8 dile, în anul 6945" | 1437-04-08 |
| `ri-0002` | Bucharest | Radu III cel Frumos | no. 80, letter to Brașov | "Scris în cetatea București, în luna Martie 6, în anul 6978, indictionul 3" | 1470-03-06 |

Both are single-charter intervals (`probable`, drawn as a point). No. 54 calls Târgoviște "scăunala", the seat.

**Added in PR #249**, from the same text, each read from its dating clause:

| Interval | Seat | Prince | Charter | Dating clause (Tocilescu's translation) | Date |
|---|---|---|---|---|---|
| `ri-0008` | Târgoviște | Radu II | no. 7, privilege for Brașov | "carele am scris în Târgoviște, în luna Noemvrie a 21 di, în anul 6930, indictionul 15" | 1421-11-21 |
| `ri-0009` | Târgoviște | Dan II | no. 18, customs privilege for Brașov | "Si Nicula a scris în orașul de scaun Târgoviște, luna Ianuarie 30, în anul curgător 6939, indictionul al 9" | 1431-01-30 |
| `ri-0010` | Târgoviște | Basarab III Laiotă | no. 92, confirmation of Brașov's privileges | "Scris în Târgoviște, Iulie 11, în anul 6983" | 1475-07-11 |

November falls before 1 January, so 6930 in November is 1421 (6930 - 5509); the indictions of nos. 7 and 18 agree. No. 18 calls Târgoviște "orașul de scaun", the seat town; no. 19 is another copy of the same charter, not a second charter.

**Still held back:**
- **No. 10 is dated two ways.** Tocilescu's heading says 1420 October 23. The document's own clause reads "în anul 6931, endiction 1, Octombre 23", which is 1422. The DRH B reading should settle it.
- Argeș: no. 17 (Dan II) is undated, so it cannot bound an interval. Argeș waits for DRH B.
- Bucharest is first attested in a charter of Vlad III of 1459 (DRH B), which is not in Tocilescu, whose documents concern relations with Transylvania only.
- Letters dated at Târgoviște or Bucharest with a day and month but no year (nos. 14, 101, 156, 160, 163, 282, 286, 296, 324 and others) wait until their years can be checked; Tocilescu's headings alone do not bound an interval here.

## Moldavian slice: Suceava from Tocilescu

Read from the same text on 9 December 2026. Tocilescu's Moldavian documents (nos. 479–534) are the princes' dealings with Brașov, Bistrița and the Hungarian crown. Five dating clauses at Suceava carry the year; each date below is read from the clause (6958 - 5508 = 1450 for January to August).

| Interval | Prince | Charter | Dating clause (Tocilescu's translation) | Dates |
|---|---|---|---|---|
| `ri-0003` | Bogdan II | no. 484, oath of fealty to John Hunyadi | "Scrisă în Suceva, la anul 6958, luna Iulie, 5 dile" | 1450-07-05 |
| `ri-0004` | Alexandru II | no. 482, oath of fealty to John Hunyadi | "Scrisu-sa acestă carte în cetatea Sucevei, la anul 6961, luna Februarie, 17 dile" | 1453-02-17 |
| `ri-0005` | Petru Aron | no. 485, customs privilege for Brașov | "Scris-a Vulpaș în Suceva, la anul 6963, luna Iunie 2" | 1455-06-02 |
| `ri-0006` | Ștefan cel Mare | no. 486 and no. 487, customs privileges for Brașov | "A scris Iliaș în Suceva, la anul 6966, Martie 13"; "Scris în Sucéva, la anul 6980, luna Ghenarie 3" | 1458-03-13 to 1472-01-03 |
| `ri-0007` | Ieremia Movilă | no. 512, to the official at Câmpulung | "Scris în Suceva, 7111, Iulie 12" | 1603-07-12 |

All are `probable` (charters alone). `ri-0006` is the first interval bounded by two charters; it says Ștefan is attested at Suceava from 1458 to 1472, not that he never left.

**Held back:**
- **No. 479 (Petru II) is dated two ways.** The clause reads "Scris în Suceva, la anul 6956, luna Septembrie 11", which is 11 September 1447, since the Byzantine year begins on 1 September. Tocilescu's heading says 1448, which would be 6957. DRH A should settle it.
- About a dozen further letters are dated "Scris în Suceva" with a day and month but no year (for example Ștefan cel Mare's, July 8 and 10). Their years are Tocilescu's, from the heading; they wait until the heading's dating can be checked.
- Siret: no charter in Tocilescu is dated there. Iași: none dated there among the documents read. Charters dated at Vaslui (nos. 480, 481, 489) and Roman (nos. 483, 488) fall outside the six seats TCX-85 names. By the glossary a dated charter would make them seats too; whether they get intervals is for you to decide.

## Tasks

- [x] Grill (9 December 2026): ADR 0029, `GLOSSARY.md`.
- [x] Rules `RESIDENCE-*` and the `REF-FEATURE` extension, test-first; spec 001 `contracts/rule-ids.md` and `data-model.md` amended; `npm run status -- --write`.
- [x] Derived layer build, test-first.
- [x] First slice: two persons, the Tocilescu bibliography entry and Source, two archival Evidence records, the layer and its dataset, all held.
- [x] `PROV-GEOMETRY` skips a feature of a derived layer, whose geometry is its Place's (decided 9 December 2026); the two charters no longer warn.
- [ ] You: assign the Tocilescu Source its `evidence_tier` (ADR 0027 §3).
- [ ] You: read nos. 54 and 80 against the scan and verify the locators (page and dating clause).
- [ ] You: decide when the layer is released.
- [x] Moldavian slice (Suceava): five persons, six archival Evidence records and intervals `ri-0003` to `ri-0007`, all held, locators `pending`.
- [x] Three more Târgoviște intervals (`ri-0008` to `ri-0010`): three persons, three archival Evidence records, held, locators `pending`.
- [ ] You: read nos. 7, 18, 92, 482, 484, 485, 486, 487 and 512 against the scan and verify their locators.
- [ ] You: decide whether Vaslui and Roman get intervals.
- [ ] Slice 2, once DRH B can be read; Siret and Iași, once DRH A can be read.

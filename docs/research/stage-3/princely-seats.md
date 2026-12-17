# Princely seats over time: plan

Stage III rank 4, TCX-85 (epic TCX-79). Grilled on 9 December 2026: the decisions are ADR 0029, and the terms are **Residence interval**, **Princely seat** and **Person** in `GLOSSARY.md`. No full spec: this reuses the layer, Evidence and person models and the printing network's derived-asset build.

**What it is for.** The Târgoviște essay (`docs/essays/targoviste.md`) declares `seats-timeline` once Târgoviște has an interval from a charter, and tests its H2 ("a fixed capital") against the intervals.

## The model, in one paragraph

Each row of `data/layers/residence-intervals.yaml` says that one prince is attested holding court at one seat, from the first to the last charter dated there. Each charter is an archival Evidence record targeting the row as a feature of the layer `layer-000004`, whose asset is `derived:residence-intervals`. The build draws each public row as a point at its Place's location. Seven `RESIDENCE-*` rules check the rows (ADR 0029, Consequences).

## Slices

1. **Wallachia, first intervals** (PR #248, merged): Târgoviște and Bucharest, one interval each, from Tocilescu (1931). Proposed by AI, every locator `pending`, layer held.
2. **Wallachia from DRH B**: Argeș, the full sequence of reigns to 1714, and DRH B readings replacing Tocilescu's. Vol. I (1247–1500) is drawn below (15 December 2026), and vols. II (1501–1525), III (1526–1535), IV (1536–1550), V (1551–1565), VI (1566–1570), VII (1571–1575) and VIII (1576–1580) after it (16 December 2026). Vols. IX to XX (1581–1625) are not in the upload, a gap recorded below; vols. XXI (1626–1627) and XXII (1628–1629) follow, then XXIII (1630–1632), XXIV (1633–1634) and XXV (1635–1636, all 17 December 2026). Vol. XXV is the last in the upload; vols. XXVI onward (1637–1714) wait for another copy.
3. **Moldavia**: Siret, Suceava, Iași, from DRH A, on the same model. A first Suceava slice is proposed from Tocilescu (below), which stands in for DRH A as it does for DRH B; a second, from Bogdan (1913) and Costăchescu (1931–1932), adds Iași (below). DRH A readings replace both once read.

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
- Siret: no charter in Tocilescu is dated there. Iași: none dated there among the documents read. (Both were looked for again in Bogdan and Costăchescu; see the next section.) Charters dated at Vaslui (nos. 480, 481, 489) and Roman (nos. 483, 488) fall outside the six seats TCX-85 names. By the glossary a dated charter would make them seats too; whether they get intervals is for you to decide.

## Moldavian slice 2: Iași, and Ștefan cel Mare at Suceava, from Bogdan and Costăchescu

Read on 14 December 2026 through the Internet Archive's text of two editions, neither in the BnF catalogue:

- **Bogdan**, *Documentele lui Ștefan cel Mare*, 2 vols (Bucharest, 1913), the B.C.U. Iași copies. It covers Ștefan's charters, each in Slavonic under a Romanian heading that gives the place and date. The Slavonic is not legible in the OCR, so a place and date are Bogdan's heading unless the table says otherwise. A place in brackets is Bogdan's inference and is not cited.
- **Costăchescu**, *Documentele moldovenești înainte de Ștefan cel Mare*, 2 vols (Iași, 1931–1932), the BCU Cluj copies. It covers the charters before 1457, each with a Romanian translation, so the dating clause can be read in the translation.

| Interval | Seat | Prince | Charter | Reading | Date |
|---|---|---|---|---|---|
| `ri-0012` | Iași | Ștefan II | Costăchescu 1, no. 125 | "A scris Costea, în Târgul Iașilor, în anul 6942 Mai 25" | 1434-05-25 |
| `ri-0013` | Iași | Alexandru II | Costăchescu 2, no. 101 | "Şi a scris Vasco gramatic, în Iași, în anul 6957 Iunie 27" | 1449-06-27 |
| `ri-0013` | Iași | Alexandru II | Costăchescu 2, no. 141 | "A scris Dobrul, în Iași, în anul 6963 luna Fevruarie 8" | 1455-02-08 |
| `ri-0011` | Iași | Ștefan cel Mare | Bogdan 1, no. XIX | Bogdan's translation of the clause: "A scris Vulpaș în Iași, la anul 6967, Iunie 12" | 1459-06-12 |
| `ri-0011` | Iași | Ștefan cel Mare | Bogdan 2, no. XCV | heading "Iași, 17 Fevruarie 1502" | 1502-02-17 |
| `ri-0006` | Suceava | Ștefan cel Mare | Bogdan 1, no. III | heading "Suceava, 13 Fevruarie 1458" | 1458-02-13 |
| `ri-0006` | Suceava | Ștefan cel Mare | Bogdan 2, no. CXVII | heading "Suceava, 6 Octomvrie 1503" | 1503-10-06 |

Each Iași row is `probable`, from charters alone. `ri-0013` spans the reigns of Bogdan II and Petru Aron, who came between Alexandru II's reigns. It says when Alexandru is attested at Iași, not that he reigned without a break (ADR 0029, Consequences). `ri-0006` now runs from 1458 to 1503. Its two Tocilescu charters (1458, 1472) fall inside it and stay cited. Which Ștefan issued Costăchescu 1, no. 125 ("Noi Ștefan Voevod", 1434) is for you to confirm: Ștefan II is proposed.

**Held back, or for you:**
- **Siret, dated two ways.** The one act found dated at Siret is Alexandru II's homage to Casimir IV, Costăchescu 2, external documents, no. 225. Its clause reads "S'a scris, în Târgul Siretiului, în anul 6961 luna Septemvrie 23", which is 23 September 1452, the date Hurmuzaki gives. Costăchescu's heading gives 1453. DRH A, or your reading, should settle it; Siret then gets its first interval. (Settled as 1452 on 17 December 2026; Siret's interval is `ri-0087`, in the "Other seats" section below.)
- **`ri-0004` may be off by a day.** Tocilescu no. 482, Alexandru II's oath to Hunyadi, is Costăchescu 2, external no. 224. Costăchescu reads its clause as "în Cetatea Sucevei, în anul 6961 luna Fevruarie în 16 zile". Tocilescu reads the 17th, and `ri-0004` follows Tocilescu. Read the original (Vienna, HHStA) or the plate in Bogdan, *Cinci documente istorice*.
- **The later Iași charter is not cited.** Bogdan 2, no. XCVII (22 February 1502) is later than no. XCV, but its place "(Iași)" is in brackets.
- **The Doge letter is not cited.** Ștefan's letter to the Doge, Bogdan 2, no. CXC, is dated "in castro nostro Zuchaviense", 15 October 1503, later than no. CXVII. It survives only in Sanuto's copy, and the copies give different days (11, 15 and 30 October); Bogdan settles on the 15th.
- **Suceava before 1457** is drawn in the next section.
- **Other places.** Bogdan's calendar also dates charters of Ștefan at Vaslui (about 45), Hârlău (about 13), Roman (about 12), Bacău, Bârlad, Neamț and Badeuți. These counts are from the OCR of the contents, so they are approximate. Costăchescu dates charters at Vaslui, Roman, Bârlad, Baia, Neamț, Hotin, Cotnari and Târgul de jos. As with Vaslui and Roman above, whether these get intervals is yours to decide.

## Suceava before 1457, from Costăchescu

Read on 14 December 2026 from the same text of Costăchescu. Each interval is bounded by the first and last charter (or act) dated at Suceava whose dating clause was read in Costăchescu's translation, and whose prince is named in the intitulatio.

| Interval | Prince | First | Last |
|---|---|---|---|
| `ri-0014` (new) | Petru I | 2, ext. no. 164: "în cetatea Sucevei, Luni, în întăia săptămână a postului … 1388", 1388-02-10 | (one act) |
| `ri-0015` (new) | Roman I | 2, ext. no. 165: "în Suceava, Duminică în ajunul Bobotezei … 1393", 1393-01-05 | (one act) |
| `ri-0016` (new) | Ștefan I | 2, ext. no. 167: "în Suceava, în ziua sfântului botez al Domnului … 1395", 1395-01-06 | (one act) |
| `ri-0017` (new) | Alexandru cel Bun | 2, ext. no. 171: "în Suceava … una mie patru sute şi doi, luna Martie în 12", 1402-03-12 | 1, no. 97: "In Suceava, în anul 6939 Iunie 15", 1431-06-15 |
| `ri-0018` (new) | Iliaș | 1, no. 102: "în Suceava, în anul 6940 Ianuarie 4", 1432-01-04 | 2, ext. no. 208: "Scrisă, în Suceava, în anul 6950 Fevruarie 9", 1442-02-09 |
| `ri-0019` (new) | Ștefan II | 2, ext. no. 184: "Scrisă în Suceava, în anul 6942 Ianuarie 13", 1434-01-13 | 2, no. 76: "în Suceava, în anul 6955 Fevruarie în 11", 1447-02-11 |
| `ri-0021` (new) | Roman II | 2, no. 83: "Scrisă în Suceava, în anul 6956 Fevruarie în 18", 1448-02-18 | (one charter) |
| `ri-0020` (new) | Petru II | 2, no. 81: "în Suceava, în anul 6955 luna August în 22", 1447-08-22 | 2, no. 89: "în Suceava, în anul 6956 luna Iulie 27", 1448-07-27 |
| `ri-0004` (widened) | Alexandru II | 2, no. 98: "în Suceava, în anul 6957 Aprilie 8", 1449-04-08 | 2, no. 133: "în Suceava, în anul 6962 luna Ianuarie 1", 1454-01-01 |
| `ri-0005` (widened) | Petru Aron | Tocilescu no. 485, 1455-06-02 (unchanged) | 2, ext. no. 234: "S'a scris, în Suceava, în anul 6965 luna Aprilie 1", 1457-04-01 |

"1" and "2" are Costăchescu's volumes; "ext." marks his external documents (acts to the Polish and Hungarian crowns), numbered on from the internal ones. All are `probable`; fifteen archival Evidence records (`evidence-000059` to `000073`), seven new persons (`person-000015` to `000021`). Intervals of rival princes overlap (Iliaș and Ștefan II, Petru II and Roman II), as ADR 0029 expects. Costăchescu's page numbers in the external documents are partly misread in the text (716 reads 116); those locators say "page to confirm".

**How the year was checked.** Costăchescu's headings take the year as the Byzantine year minus 5508 in every month. A year that begins on 1 September, as the conversions here and in DRH do, gives the year before for September to December. Where his heading and a September year disagree, the charter is not cited, as with Tocilescu nos. 10 and 479. This is the same question as the Siret act (no. 225, 6961 September). Every bound above falls between January and August, so the two reckonings agree for all of them.

**Held back, or for you:**
- **Joint charters.** At least fifteen charters of 1436–1442 dated at Suceava are issued by "Ilie şi Ştefan Voevozi" together. Each attests both brothers at Suceava. ADR 0029 has one Evidence record per charter and interval. Do they count for both intervals (two records each), or for neither? Iliaș's and Ștefan II's intervals rest on charters in one name only; neither bound moves if the joint ones are added.
- **September to December charters.** Their year depends on the reckoning:
  - Ștefan II's charters of 6941 November (vol. 1, nos. 114, 116, 117) and 6942 October (nos. 128, 129). The November ones are 1432 by a September year, inside Iliaș's reign.
  - Alexandru cel Bun's no. 99 (6940 December 20: 1431, or Costăchescu's 1432).
  - Petru II's nos. 90–95 (6956 September and October).
  - Bogdan II's nos. 109, 110 and ext. no. 219.
  - Alexandru II's nos. 113, 115 and 116.
  - Petru Aron's ext. no. 139 and no. 151.

  Once you settle the reckoning, several bounds widen.
- **Feast dates.** Petru I's, Roman I's and Ștefan I's acts are dated by a feast and a year of the Nativity, and the day is Costăchescu's reckoning. Each was checked against the weekday it names (Julian calendar). Onciul counted the 1393 and 1395 years from March (1394, 1396); Costăchescu keeps 1393 and 1395.
- **Not cited:**
  - Ștefan I's act of 1397 (ext. no. 168): "Datum in Suczavia, feria III post circumcisionem" disagrees with Costăchescu's heading of 3 February.
  - Roman I's charter of 18 November (vol. 1, no. 4): its clause reads 6901, which is 1392 by a September year, while the heading says 1393.
- **Bogdan II.** Bogdan II (`ri-0003`) gains nothing: his charters at Suceava in Costăchescu fall in September to December, or survive only as a German regest (no. 106, 1451).

## Wallachia from DRH B, vol. I (1247–1500)

Read on 15 December 2026 through the Internet Archive's text of a dacoromanica.ro scan of *Documenta Romaniae Historica*, B. *Țara Românească*, vol. I (1247–1500), ed. P. P. Panaitescu and Damaschin Mioc (Bucharest, 1966). The scan is in a community upload, "Arhive. Documente privind istoria României" (`arhive_documente_privind_istoria_romaniei`), which also holds DRH B vols. 2–8 and 21–25, DRH A vols. 1–3 and several DIR volumes. It is not a library's copy; the bibliography entry says so, for a person to replace.

Each charter in DRH B has a heading with the editors' date and place, for example "1391 (6900) decembrie 27, Argeș", and a Romanian translation whose dating clause names the place. The headings convert the year of the world from 1 September, as ADR 0029 assumes. Of the volume's 303 charters, about 170 are dated at one of the three seats. Each interval below is bounded by the first and last of them for one prince at one seat, with three exclusions. A charter is not cited if the year in its heading is in angle brackets (the editors' inference), if the place is in angle brackets, or if it is dated only to a span of years.

| Interval | Seat | Prince | First (DRH B I no., date) | Last (no., date) |
|---|---|---|---|---|
| `ri-0022` (new) | Argeș | Vladislav I | 3, 1369-11-25 | 5, 1372-07-16 |
| `ri-0023` (new) | Argeș | Dan I | 7, 1385-10-03 | (one charter) |
| `ri-0024` (new) | Argeș | Mircea cel Bătrân | 8, 1387-06-27 | 38, 1415-06-10 |
| `ri-0025` (new) | Argeș | Dan II | 60, 1428-09-10 | 68, 1430-09-16 |
| `ri-0026` (new) | Argeș | Vlad II Dracul | 89, 1439-08-02 | (one charter) |
| `ri-0027` (new) | Argeș | Basarab II | 96, 1443-01-09 | (one charter) |
| `ri-0028` (new) | Argeș | Basarab IV cel Tânăr | 160, 1478-06-03 | (one charter) |
| `ri-0009` (widened) | Târgoviște | Dan II | 52, 1424-02-28 | Tocilescu no. 18, 1431-01-30 (unchanged) |
| `ri-0029` (new) | Târgoviște | Alexandru Aldea | 72, 1431-11-17 | 77, 1436-06-25 |
| `ri-0001` (widened) | Târgoviște | Vlad II Dracul | Tocilescu no. 54, 1437-04-08 (unchanged) | 99, 1445-08-07 |
| `ri-0030` (new) | Târgoviște | Vladislav II | 104, 1451-08-01 | 113, 1456-04-15 |
| `ri-0031` (new) | Târgoviște | Vlad III Țepeș | 115, 1457-04-16 | (one charter) |
| `ri-0010` (widened) | Târgoviște | Basarab III Laiotă (cel Bătrân) | Tocilescu no. 92, 1475-07-11 (unchanged) | 150, 1475-07-15 |
| `ri-0032` (new) | Târgoviște | Basarab IV cel Tânăr | 177, 1481-06 (the day is lost) | (one charter) |
| `ri-0033` (new) | Târgoviște | Vlad IV Călugărul | 181, 1482-07-13 | 257, 1495-09-08 |
| `ri-0034` (new) | Târgoviște | Radu IV cel Mare | 268, 1496-08-01 | 303, 1500-12-13 |
| `ri-0035` (new) | Bucharest | Vlad III Țepeș | 118, 1459-09-20 | 120, 1461-02-10 |
| `ri-0002` (widened) | Bucharest | Radu III cel Frumos | 122, 1463-11-12 | 145, 1473-09-16 |
| `ri-0036` (new) | Bucharest | Basarab III Laiotă (cel Bătrân) | 149, 1475-06-05 | 152, 1476-05-08 |
| `ri-0037` (new) | Bucharest | Basarab IV cel Tânăr | 157, 1478-01-09 | 175, 1480-11-07 |
| `ri-0038` (new) | Bucharest | Vlad IV Călugărul | 198, 1486-06-13 | 248, 1494-04-01 |
| `ri-0039` (new) | Bucharest | Radu IV cel Mare | 278, 1497-09-15 | 295, 1499-10-31 |

All are `probable` (charters alone): 35 archival Evidence records (`evidence-000087` to `000121`), one bibliography entry (`bibliography_entry-000088`) and Source (`source-000034`), and ten new persons (`person-000022` to `000031`). Each Evidence record quotes the dating clause as the OCR reads it, so a person can find it on the page. Eleven pages could not be read from the OCR's page footers and are marked "to confirm". Two charter numbers (nos. 175 and 248) are read from the sequence, because the OCR drops them.

**What it shows for H2.** Argeș is the seat in the charters of Vladislav I, Dan I and Mircea (1369–1415). Târgoviște first appears under Dan II in 1424. He still dates charters at Argeș in 1428–1430, inside his Târgoviște interval. Argeș reappears in single charters until 1478. Bucharest begins with Vlad Țepeș in 1459, two years after his one charter at Târgoviște. Radu cel Frumos dates only at Bucharest in this volume (1463–1473). From Basarab cel Bătrân (1475) on, every prince dates at both Târgoviște and Bucharest, and the two intervals overlap. This is the reading for the essay to test, not its conclusion.

**Tocilescu and DRH B.** Tocilescu's charters cited so far (nos. 7, 18, 54, 80, 92) are letters and privileges for Brașov, and they are not in DRH B I. They stay cited, and their DRH reading waits for the series that prints them (DRH D, or Bogdan's *Relațiile Țării Românești cu Brașovul*, 1905, which is on the Internet Archive). No. 10's year (1420 or 1422) is not settled by DRH B I for the same reason.

**Held back, or for you:**
- **Years or places in angle brackets.** Nos. 56 (<1424>, Dan II), 65 and 66 (<1429>, Dan II at Argeș), 80 (<1437>, Vlad Dracul), 93 (<1441>), 98 (<1445>), 107 (<1451>), 135 (<1469>), 195 (<1485>, Vlad Călugărul at Bucharest, which would move `ri-0038` back to 1485-09-07), and 161 and 163 (Basarab cel Tânăr, place <București>).
- **No. 101 (Vladislav II, Târgoviște, 2 January).** The heading gives 1450, but the clause's year is partly the editors' restoration ("6<958>"). If you accept it, `ri-0030` starts on 1450-01-02.
- **Charters dated only to a span:** no. 126 (Radu cel Frumos, Bucharest, 1464–1465), no. 151 (Basarab cel Bătrân, Bucharest, 1475–1476), no. 159 (Basarab cel Tânăr, Târgoviște, 1478–1481), no. 162 (Basarab cel Tânăr, Bucharest, 1479–1480), no. 207 (Vlad Călugărul, Bucharest, 1487–1494), the charter of 1495–1496 (Radu cel Mare, Bucharest, whose number the OCR drops) and no. 286 (Radu cel Mare, Târgoviște, 1498–1499). An EDTF span could carry them, but `RESIDENCE-BOUNDS` compares a charter's date to the bound exactly. Whether a span charter may bound an interval is yours to decide.
- **No. 233 (Târgoviște, 8 September 1492)** is signed "Io Radul cel Tânăr voievod" while his father Vlad Călugărul reigned. Does a co-ruler's charter open an interval for him? Radu's Târgoviște interval would then start in 1492.
- **No. 96 (Basarab II, Argeș, 1443)** survives only in a later Romanian translation in the Cozia cartulary. **No. 15** (Mircea, Argeș, 1391), a nineteenth-century Latin translation that DRH accepts against the old series' doubts, is inside `ri-0024`, so it is not cited.
- **Other places.** DRH B I also dates charters at Gherghița, the monasteries (Cozia, Glavacioc, Govora, Tismana), Râmnicu Vâlcea, Craiova and elsewhere. As with Vaslui and Roman, whether these get intervals is yours to decide.

## Wallachia from DRH B, vol. II (1501–1525)

Read on 16 December 2026 through the Internet Archive's text of *Documenta Romaniae Historica*, B. *Țara Românească*, vol. II (1501–1525), ed. Ștefan Ștefănescu and Olimpia Diaconescu (Bucharest, 1972), in the same community upload as vol. I. The volume has 250 charters, four doubtful ones and two addenda.

**How the numbers were checked.** The OCR drops many charter numbers from the summaries. Three witnesses were compared: the Romanian summaries, the French résumés and the index of names. Under each seat, the index lists the charters "scrise în" it by number. Târgoviște: 1, 3–8, 10–21, 24, 25, 27–30, 38, 42–44, 49–53, 69, 70, 78, 82, 86, 92, 93, 98, 99, 101, 103, 104, 106–110, 112–114, 119, 122, 123, 128, 134, 136, 141, 147, 148, 155, 188–199, 201, 202, 204, 206, 207, 210–212, 215, 226, 233–235, 240, 242, 246–250. Bucharest: 31–37, 39, 40, 45, 48, 55–59, 61–63, 71–77, 81, 83, 100, 130, 132, 133, 142–144, 168–172, 224, 231, 232, 236–239, 241, and more that the OCR scrambles across the column. Argeș (the town): 68, 124, 127, 138, 152, 161, 163, 174. Each bounding charter's number agrees with that list, and in the body the number printed before the next charter confirms it. No. 217 is lost from the scrambled Bucharest list, but it is confirmed by its own index entry (Crivina, 217) and by a count back from no. 227.

Each charter in the list below is cited for its dating clause. The same exclusions as vol. I apply: no year or place in angle brackets, and no span-dated charters.

| Interval | Seat | Prince | First (DRH B II no., date) | Last (no., date) |
|---|---|---|---|---|
| `ri-0034` (widened) | Târgoviște | Radu IV cel Mare | DRH B I 268, 1496-08-01 (unchanged) | 53, 1507-06-20 |
| `ri-0039` (widened) | Bucharest | Radu IV cel Mare | DRH B I 278, 1497-09-15 (unchanged) | 48, 1506-08-20 |
| `ri-0040` (new) | Bucharest | Mihnea I cel Rău | 55, 1508-06-16 | 63, 1509-07-19 |
| `ri-0041` (new) | Târgoviște | Vlad V cel Tânăr | 69, 1510-05-01 | 93, 1512-01-08 |
| `ri-0042` (new) | Bucharest | Vlad V cel Tânăr | 71, 1510-05-15 | 83, 1511-03-22 |
| `ri-0043` (new) | Târgoviște | Neagoe Basarab | 98, 1512-02-20 | 210, 1521-07-04 |
| `ri-0044` (new) | Bucharest | Neagoe Basarab | 100, 1512-05-26 | 172, 1518-05-04 |
| `ri-0045` (new) | Argeș | Neagoe Basarab | 127, 1514-08-03 | 174, 1518-08-16 |
| `ri-0046` (new) | Târgoviște | Radu V de la Afumați | 211, 1522-02-03 | 250, 1525-12-17 |
| `ri-0047` (new) | Bucharest | Vladislav III | 217, 1523-07-11 | 241, 1525-08-18 |

All are `probable` (charters alone). The slice has 18 archival Evidence records (`evidence-000122` to `000139`), one bibliography entry (`bibliography_entry-000091`) and Source (`source-000037`), and five new persons (`person-000032` to `000036`). Each Evidence record quotes the dating clause as the OCR reads it. Pages are counted from the scan's page breaks and checked against the printed page numbers. Three pages are not printed in the OCR and are marked "to confirm": nos. 48, 63 and 93. No. 63's heading reads "iulie 9" in the OCR. Its clause, the summary and the French résumé all read 19.

**What it shows for H2.** Radu cel Mare dates at Târgoviște until 1507 and at Bucharest in 1505–1506. Mihnea cel Rău dates at Bucharest only. Vlad cel Tânăr uses both seats in 1510–1512. Neagoe Basarab uses Târgoviște throughout his reign, Bucharest until 1518, and, from 1514, Argeș too. He also dates fifteen charters at Pitești in 1516–1519 (below). During the rivalry of 1523–1525, Radu de la Afumați dates at Târgoviște and Vladislav III at Bucharest, and their intervals overlap. This is the reading for the essay to test, not its conclusion.

**Held back, or for you:**
- **No. 124 (Neagoe Basarab, 14 July 1514).** The heading reads Curtea de Argeș, and the index lists it under the town. But the clause, in a translation from the Cozia cartulary, reads "A scris Badea ... în cetatea Târgoviște, în luna mai ...1 zi, anul ... 7022". It is not cited, and `ri-0045` starts at no. 127. If you accept the heading, the interval starts on 1514-07-14.
- **No. 174 (Neagoe Basarab, Argeș, 16 August 1518)** is cited, but it survives only as an entry in the Nucet cartulary (a translation). Without it, `ri-0045` would end at no. 163 (1518). Vol. I's no. 96 was handled the same way.
- **Pitești.** The index calls it "cetate, oraș, scaun". Charters dated there: Mihnea no. 54 (1508), Vlad cel Tânăr no. 67 (bracketed year), and Neagoe nos. 146, 149, 154, 159, 165–167, 173, 175–180 and 182–185 (1516–1519). Pitești has no Place record. Whether it gets intervals is yours to decide, like Vaslui, Roman and Gherghița.
- **No. 68 (Vlad cel Tânăr, Curtea de Argeș, 24 April 1510).** The year of the world is partly the editors' restoration ("70<1>8"), as in vol. I's no. 101. If you accept it, Vlad gets an Argeș interval of one charter.
- **Nos. 160, 162 and 164** are dated at the monastery of Argeș, which the index lists separately from the town. They fall inside `ri-0045` and are not cited.
- **Bracketed years or places** at the three seats: nos. 1 (Radu cel Mare, January 1501, no day), 25, 101, 104, 119, 141, 169, 212, 232 and 239. None of them would move a bound.
- **Other places:** Gherghița (nos. 90 and 219), Buzău (91), Dridih (89 and 218), Afumați (243, Radu de la Afumați), the monasteries, and single charters at Giurmeni, Merișeni, Oltenița and Ștefănești.
- **Princes with no charter dated at a seat** in this volume, so no person record: Mircea (Mihnea's son, 1509–1510), Teodosie (1521–1522) and Radu Bădica (1523–1524; no. 220 is undated by place).

## Wallachia from DRH B, vol. III (1526–1535)

Read on 16 December 2026 through the Internet Archive's text of *Documenta Romaniae Historica*, B. *Țara Românească*, vol. III (1526–1535), prepared in the Slavonic palaeography seminar led by Damaschin Mioc (Bucharest, 1975), in the same community upload as vols. I and II. The volume has 215 charters and two doubtful ones (A and B). Its preface counts 209 charters from the princely chancery: 65 of Radu de la Afumați, 22 of Moise, 44 of Vlad Înecatul, 64 of Vlad Vintilă and 14 of Radu Paisie.

**How the numbers and pages were checked.** As for vol. II, each bounding charter's number agrees with the index of names, which lists by number the charters "scrise în" each seat. Târgoviște: 2, 4–6, 8–15, 17–19, 21, 23–28, 30, 31, 34–45, 47, 49–51, 53, 55–58, 62–64, 66, 70, 71, 74–78, 80, 82, 85, 86, 90, 92, 95, 96, 98, 107, 108, 110, 112, 113, 117, 121, 123, 138, 140, 141, 143–149, 154, 156, 158, 159, 164, 166, 167, 169, 170, 175, 176, 184, 189, 190, 192–196, 198, 202, 204–210. Bucharest: 7, 46, 100–102, 104–106, 114, 115, 118–120, 134–136, 150, 160–162, 186, 187, 203, 211–213, 215 and the doubtful A and B. Argeș (the town): 171, 172, 179. Pitești: 61, 124, 126, 128–131, 165. The page is the one the dating clause is printed on, read from the Internet Archive's page-number map of the scan, so no page is "to confirm" this time.

The same exclusions as vols. I and II apply: no year, month or place in angle brackets, and no span-dated charters.

| Interval | Seat | Prince | First (DRH B III no., date) | Last (no., date) |
|---|---|---|---|---|
| `ri-0046` (widened) | Târgoviște | Radu V de la Afumați | DRH B II 211, 1522-02-03 (unchanged) | 64, 1528-10-28 |
| `ri-0048` (new) | Bucharest | Radu V de la Afumați | 7, 1526-04-01 | 46, 1528-02-02 |
| `ri-0049` (new) | Târgoviște | Moise | 70, 1529-05-12 | 90, 1529-11-24 |
| `ri-0050` (new) | Târgoviște | Vlad VI Înecatul | 92, 1530-06-15 | 123, 1532-04-23 |
| `ri-0051` (new) | Bucharest | Vlad VI Înecatul | 101, 1530-10-04 | 136, 1532-09-18 |
| `ri-0052` (new) | Târgoviște | Vlad VII Vintilă | 138, 1532-12-02 | 198, 1535-05-15 |
| `ri-0053` (new) | Bucharest | Vlad VII Vintilă | 150, 1533-03-18 | 187, 1534-12-27 |
| `ri-0054` (new) | Argeș | Vlad VII Vintilă | 171, 1533-11-15 | 179, 1534-05-10 |
| `ri-0055` (new) | Târgoviște | Radu VII Paisie | 202, 1535-07-12 | 210, 1535-09-09 |
| `ri-0056` (new) | Bucharest | Radu VII Paisie | 211, 1535-10-24 | 215, 1535-12-11 |

All are `probable` (charters alone). The slice has 19 archival Evidence records (`evidence-000148` to `000166`), one bibliography entry (`bibliography_entry-000093`) and Source (`source-000039`), and four new persons (`person-000037` to `000040`). Each Evidence record quotes the dating clause as the OCR reads it. No. 123's heading reads "6040" in the OCR; its clause gives 7040.

**What it shows for H2.** Radu de la Afumați dates almost every charter at Târgoviște (1526–1528) and two at Bucharest (1526 and 1528). Moise dates at Târgoviște only, apart from one summary-only charter at Bucharest (below). Vlad Înecatul and Vlad Vintilă use both seats, and their intervals overlap. Vlad Vintilă also dates at Argeș (1533–1534), at Slatina, which the index calls an "oraș de scaun", and at Buzău. Radu Paisie dates at Târgoviște until September 1535 and at Bucharest from October. This is the reading for the essay to test, not its conclusion.

**Held back, or for you:**
- **No. 66 (Radu de la Afumați, 10 November 1528).** The heading reads Târgoviște, and the index lists it there. But in the clause the place and the month are the editors' restoration ("<și s-au scris în oraș în Târgoviște de Vișan logofăt, în anul 7037 <1528>, luna> noiembrie 10 zile"). It is not cited, so `ri-0046` ends at no. 64. If you accept it, the interval ends on 1528-11-10.
- **No. 81 (Moise, Bucharest, 10 June 1529)** is printed only as a summary after Iorga, with no dating clause, and the index does not list it under Bucharest. It is not cited, so Moise has no Bucharest interval. If you accept it, he gets one of one charter.
- **No. 203 (Radu Paisie, Bucharest).** The heading's month is in angle brackets (<iulie> 13, 1535), and the clause reads "luna iunie a 13-a zi". It is not cited. If accepted, it would move `ri-0056` back to the summer of 1535 and make Radu Paisie's two intervals overlap.
- **No. 65 (28 October 1528)** is headed Târgoviște, but its clause reads "in sfinta Mitropolie", and the index leaves it out. It falls inside `ri-0046`.
- **Bracketed or span-dated charters** at the seats: nos. 35, 42, 53 (no place in the heading), 63, 98, 100 and 158. None of them would move a bound.
- **Pitești.** Radu de la Afumați no. 61 (1528), Vlad Înecatul nos. 124, 126 and 128–130 (May to July 1532), no. 131 (span-dated), and Vlad Vintilă no. 165 (1533). This adds to the Pitești question from vol. II.
- **Other places:** Slatina, an "oraș de scaun" in the index (nos. 180 and 199, Vlad Vintilă), Buzău (185 and 197, Vlad Vintilă), Furești (182 and 183, Vlad Vintilă), Craiova (201, Vlad Vintilă; 88 is a ban's), Greaca (132 and 133, Vlad Înecatul), Câmpul Glupavilor (91, Moise), Bălgăciani (20, Radu de la Afumați), Piatra (69, a ban's), and the monasteries.

## Wallachia from DRH B, vol. IV (1536–1550)

Read on 16 December 2026 through the Internet Archive's text of *Documenta Romaniae Historica*, B. *Țara Românească*, vol. IV (1536–1550), prepared in the Slavonic palaeography seminar led by Damaschin Mioc (Bucharest, 1981), in the same community upload as vols. I to III. Its preface counts 298 authentic charters, 291 of them from the princely chancery, and the volume adds one doubtful charter (A). Only two princes issue charters in it: Radu Paisie, to January 1545, and Mircea Ciobanul, from March 1545.

**How the numbers and pages were checked.** The index of names lists, under each seat, the acts "emise în" it, by number. Târgoviște: 5, 6, 13–15, 17, 19–22, 27, 29, 30, 36, 37, 39–45, 47–49, 60–62, 64, 65, 69–72, 77, 79, 84–86, 93–100, 102, 103, 107, 110, 114, 116, 125, 126, 129, 130, 133, 144, 146, 147, 150, 155–159, 162–164, 167–169, 200, 294. Bucharest: 1, 10–12, 23–26, then a gap, then 201–204, 206, 207, 209, 210, 212, 214–216, 219, 221–223, 226–238, 240, 242–247, 250–256, 260, 262, 264, 266, 270, 271, 273, 274, 276–281, 283–285, 287, 290, 291, 293, 296, 297 and A. The OCR has lost the Bucharest list between nos. 26 and 201, so nos. 154 and 170 are read from the number printed above each charter in the body, not from the index. Under the town of Argeș the index lists only no. 119; no. 117, whose clause names "orașul ce se cheamă Argeș", is read from the body too. The page is the one the dating clause is printed on, read from the Internet Archive's page-number map of the scan and checked against the printed page numbers.

The same exclusions as vols. I to III apply: no year, month or place in angle brackets, and no span-dated charters.

| Interval | Seat | Prince | First (DRH B IV no., date) | Last (no., date) |
|---|---|---|---|---|
| `ri-0055` (widened) | Târgoviște | Radu VII Paisie | DRH B III 202, 1535-07-12 (unchanged) | 169, 1545-01-19 |
| `ri-0056` (widened) | Bucharest | Radu VII Paisie | DRH B III 211, 1535-10-24 (unchanged) | 154, 1543-12-07 |
| `ri-0057` (new) | Argeș | Radu VII Paisie | 117, 1542-02-17 | (one charter) |
| `ri-0058` (new) | Bucharest | Mircea Ciobanul | 170, 1545-03-25 | 297, 1550-07-28 |
| `ri-0059` (new) | Târgoviște | Mircea Ciobanul | 294, 1550-06-20 | (one charter) |

All are `probable` (charters alone). The slice has six archival Evidence records (`evidence-000168` to `000173`), one bibliography entry (`bibliography_entry-000095`) and Source (`source-000041`), and one new person (`person-000041`, Mircea Ciobanul). The ids skip `evidence-000167`, `source-000040` and `bibliography_entry-000094`, which the open TCX-83 PR (#293) already uses. Each Evidence record quotes the dating clause as the OCR reads it. Mircea Ciobanul's reign runs to 1552, so DRH B V will widen `ri-0058`.

**What it shows for H2.** Radu Paisie dates most of his charters at Târgoviște, from 1536 to January 1545 (about 70 headings), and some at Bucharest until December 1543 (about 25). He also dates once at Argeș (1542), at Târgșor (nos. 32, 33, 50, 51, 66 and 91, 1537–1538) and at Slatina (no. 104, 1541). Mircea Ciobanul, from March 1545, dates nearly every charter at Bucharest (about 80 headings to July 1550). Only two of his charters are dated at Târgoviște: no. 200 (1546), whose place is restored, and no. 294 (1550), which survives only in translation (both below). The index's Târgoviște list stops at no. 169 (January 1545), apart from nos. 200 and 294. This is the first volume in which one seat clearly gives way to the other at a change of reign. It is the reading for the essay to test, not its conclusion.

**Held back, or for you:**
- **No. 200 (Mircea Ciobanul, Târgoviște, 23 May 1546).** The heading and the index give Târgoviște. But in the Slavonic clause the place is lost and restored by the editors, and the translation reads "a scris în cetatea de scaun... mai 23 zile". It is not cited, as with vol. III's no. 66. If you accept it, `ri-0059` starts on 1546-05-23.
- **No. 294 (Mircea Ciobanul, Târgoviște, 20 June 1550)** is cited, but it survives only in an eighteenth-century Romanian translation (Arh. St. Buc., S. I, nr. 568), whose clause reads "ot va nastolni grad Tragoviste". Vol. II's no. 174 was handled the same way. Without it, Mircea has no Târgoviște interval in this volume.
- **No. 169 (Radu Paisie, Târgoviște, 19 January 1545)** is cited. The original is torn, and the words "scris în cetatea de scaun" in its clause are restored, but the place, month, day and year are not. If you reject it, `ri-0055` ends at no. 168 (1545-01-16, Târgoviște).
- **No. 119 (Radu Paisie, Curtea de Argeș, 20 February 1542).** The index lists it under the town, but the original is torn and the clause has lost its month and year ("luna..."). A second original with the same text is dated 20 January 1542. It is not cited. No. 118, dated "<înainte de 1542 februarie 20>" at Curtea de Argeș, is not cited either.
- **Span-dated charters** that reach past a bound: no. 115 (Radu Paisie, Bucharest, 1542–1544), and nos. 273, 276 and 280 (Mircea Ciobanul, Bucharest, 1549–1552). Bracketed years at the seats (nos. 10, 19, 24, 45, 74, 79, 97, 102, 133, 157, 162, 178, 186, 195, 199, 201, 203, 204, 207, 209, 214–216, 223, 231, 234, 238, 250, 253, 284 and A) all fall inside an interval.
- **Târgșor and Slatina.** The index lists acts "emise în" Târgșor (nos. 32, 33, 50, 51, 66, 91), all Radu Paisie's. Slatina (no. 104) adds to the Slatina question from vol. III. Neither town has a Place record.
- **Other places:** Buzău (Mircea Ciobanul, 1546), Cornățeni (no. 38), Mislea and its monastery (nos. 58 and 138, and a charter of 30 June 1543 whose number the OCR misreads), Râmnic (nos. 141–143), Ocnele Mari (no. 140), Coiani (no. 121), no. 136 (7 March 1543, a place the OCR garbles), and Craiova (the bans' acts).

## Wallachia from DRH B, vol. V (1551–1565)

Read on 16 December 2026 through the Internet Archive's text of *Documenta Romaniae Historica*, B. *Țara Românească*, vol. V (1551–1565), ed. Damaschin Mioc and Marieta Adam-Chiper (Bucharest, 1983), in the same community upload as vols. I to IV. Its preface counts 337 documents, 335 authentic and 2 doubtful or false; the body numbers 331 charters, and four addenda (I–IV) follow. Five princes issue charters in it: Mircea Ciobanul (to 1552, 1553–1554 and 1558–1559), Radu Ilie (1552–1553), Pătrașcu cel Bun (1554–1557) and Petru cel Tânăr (from 1559).

**How the numbers and pages were checked.** The index of names lists, under each seat, the "acte domnești scrise în" it, by number. Târgoviște: 5, 20, 21, 37, 39, 41, 50, 53, 64, 68, 73, 74, 76, 81, 83, 84, 87, 88, 104 and III. Bucharest: 1–4, 6–9, 11, 12, 16, 22, 24, 25, 27, 30, 40, 45–47, 55, 59, 63, 65, 66, 79, 82, 103, 105, 106, 108–111, 115, 118–120, 122, 123, 125–130, 133, 134, 137, 138, 142, 144–147, 149–151, 153, 164, then most numbers to 330, and II and IV. Pitești: 51, 52, 70 and "76". Two of the index's numbers are OCR errors, read against the number printed above each charter in the body: Târgoviște's "83" is no. 89 (no. 83 has no place), and Pitești's "76" is no. 96 (no. 76 is dated at Târgoviște). The OCR drops the number of ten charters in the body; each was placed by its date between its neighbours. The page is the one the dating clause is printed on, counted from the printed page numbers at the foot of each page in the text, since the scan's page-number map could not be fetched this time.

The same exclusions as vols. I to IV apply: no year, month or place in angle brackets, and no span-dated charters.

| Interval | Seat | Prince | First (DRH B V no., date) | Last (no., date) |
|---|---|---|---|---|
| `ri-0058` (widened) | Bucharest | Mircea Ciobanul | DRH B IV 170, 1545-03-25 (unchanged) | 153, 1559-09-03 |
| `ri-0059` (widened) | Târgoviște | Mircea Ciobanul | DRH B IV 294, 1550-06-20 (unchanged) | 5, 1551-04-18 |
| `ri-0060` (new) | Târgoviște | Radu Ilie Haidăul | 20, 1553-01-25 | 21, 1553-03-20 |
| `ri-0061` (new) | Târgoviște | Pătrașcu cel Bun | 37, 1554-08-13 | 89, 1557-05-30 |
| `ri-0062` (new) | Bucharest | Pătrașcu cel Bun | 30, 1554-05-25 | 110, 1557-11-20 |
| `ri-0063` (new) | Bucharest | Petru cel Tânăr | 164, 1560-03-06 | 330, 1565-09-30 |

All are `probable` (charters alone). The slice has ten archival Evidence records (`evidence-000174` to `000183`), one bibliography entry (`bibliography_entry-000096`) and Source (`source-000042`), and three new persons (`person-000042` to `000044`). Each Evidence record quotes the dating clause as the OCR reads it. `ri-0058` now spans Mircea Ciobanul's three reigns, and the reigns of Radu Ilie and Pătrașcu cel Bun between them: it says when he is attested at Bucharest, not that he reigned without a break (ADR 0029, Consequences). Petru cel Tânăr reigns to 1568, so DRH B VI will widen `ri-0063`.

**What it shows for H2.** Mircea Ciobanul dates once more at Târgoviște (April 1551) and otherwise at Bucharest, in all three of his reigns (about 45 headings, 1551–1559). Radu Ilie dates his two charters at a seat at Târgoviște (1553). Pătrașcu cel Bun uses both seats: about seventeen headings at Târgoviște, from August 1554 to May 1557, and about twenty at Bucharest, from May 1554 to November 1557. He also dates at Pitești (1555–1557) and at Gherghița. After Pătrașcu, the index lists no charter at Târgoviște: Mircea Ciobanul's third reign and Petru cel Tânăr (about 95 headings, 1560–1565) date only at Bucharest. This is the reading for the essay to test, not its conclusion.

**Held back, or for you:**
- **No. 5 (Mircea Ciobanul, Târgoviște, 18 April 1551)** is cited, but it survives only as a copy of a Romanian translation in the cartulary of the monastery of Morunglavu (Bibl. Acad. CCCLXXI/100). Vol. IV's no. 294 was handled the same way. Without it, `ri-0059` stays at one charter (1550).
- **No. 110 (Pătrașcu cel Bun, Bucharest, 20 November 1557)** is cited, but it survives only in copies in the cartulary of Vieroș and a translation of 1859. Without it, the next candidates are nos. 108 and 109 (9 November 1557), whose clauses read 7065, which is 1556 by a September year, against the heading's 1557; then no. 105 (9 October 1557, clause 7066). Which bound you accept is yours to decide.
- **No. 89 (Pătrașcu cel Bun, Târgoviște, 30 May 1557)** is cited. The original is torn, and the scribe's name is partly restored ("Stoi<ca>"), but not the place or the date.
- **No. 104 (Pătrașcu cel Bun, Târgoviște, <1557> September 15).** The year is in angle brackets, and the clause reads 7064, which is 1555 by a September year. It is not cited. If you accept the editors' 1557, `ri-0061` ends on 1557-09-15.
- **No. 83 (<1557> February 9)** has no place in its heading or clause, and a clause year of 7064; it is not cited.
- **Span-dated or bracketed charters** at the seats: nos. 4, 25, 27 (1554–1557), 40, 45, 103, 115, 130, 149, 196, 260, 266 (place in brackets), 270, 278, 287, 291, 294 and 308. None of them would move a bound except no. 104 above.
- **Pitești.** Pătrașcu cel Bun nos. 51, 52, 70 and 96 (1555–1557). This adds to the Pitești question from vols. II and III.
- **Other places:** Gherghița (nos. 33, 35, 42, 60–62 and 75, Pătrașcu cel Bun), Rădulești (49), Râmnic (91), Drăgoești (93), Bancoveni (99) and Brăila (325, 1565). Neither Gherghița nor Brăila has a Place record.
- **Princes with no charter dated at a seat:** none besides those above. Petru cel Tânăr's charters from October 1559 to February 1560 (nos. 155–163) have no place in their headings, or are span-dated; his Bucharest interval starts in March 1560.

## Wallachia from DRH B, vol. VI (1566–1570)

Read on 16 December 2026 through the Internet Archive's text of *Documenta Romaniae Historica*, B. *Țara Românească*, vol. VI (1566–1570), ed. Ștefan Ștefănescu and Olimpia Diaconescu (Bucharest, 1985), in the same community upload as vols. I to V. The volume has 255 documents. Two princes issue charters in it: Petru cel Tânăr, to June 1568, and Alexandru II Mircea, from June 1568.

**How the numbers and pages were checked.** The index of names lists, under each seat, the "acte domnești scrise în" it, by number. Bucharest: 2, 5, 9, 11, 13–15, 17–22, 24, 26–28, 30, 31, 34–41, 45–47, 49–60, 64–66, 68, 82, 84, 86, 87, 89, 92–96, 98, 99, 102–104, 110–113, 116, 117, 123, 124, 128, 129 and onward to 254. Târgoviște: 107, 162–166, 221, 224–226 and "228–247". That last range overlaps the Bucharest list (234, 237, 239, 244–251) and is an OCR error, so each Târgoviște charter cited was read from its heading and its clause. The OCR drops the number of seven charters in the body (59, 67, 68, 89, 93, 110 and 132); none of them bounds an interval. The page is the one the dating clause is printed on, counted from the printed page numbers at the foot of each page in the text.

The same exclusions as vols. I to V apply: no year, month or place in angle brackets, and no span-dated charters.

| Interval | Seat | Prince | First (DRH B VI no., date) | Last (no., date) |
|---|---|---|---|---|
| `ri-0063` (widened) | Bucharest | Petru cel Tânăr | DRH B V 164, 1560-03-06 (unchanged) | 66, 1568-05-23 |
| `ri-0064` (new) | Bucharest | Alexandru II Mircea | 82, 1568-07-11 | 254, 1570-12-14 |
| `ri-0065` (new) | Târgoviște | Alexandru II Mircea | 162, 1569-09-04 | 230, 1570-09-19 |

All are `probable` (charters alone). The slice has five archival Evidence records (`evidence-000185` to `000189`), one bibliography entry (`bibliography_entry-000098`) and Source (`source-000044`), and one new person (`person-000045`, Alexandru II Mircea). The ids skip `evidence-000184`, `source-000043` and `bibliography_entry-000097`, which the open TCX-83 PR (#299) already uses. Alexandru II Mircea reigns to 1577, so DRH B VII will widen both of his intervals.

**What it shows for H2.** Petru cel Tânăr dates only at Bucharest, as in vol. V (about 45 headings, 1566 to May 1568). Alexandru II Mircea dates at Bucharest from July 1568. In September 1569, and again from late August to late September 1570, his charters are dated at Târgoviște: about a dozen headings, grouped in those two autumns. In between and afterwards they are dated at Bucharest. This is the first return to Târgoviște since Pătrașcu cel Bun in 1557. Read as residence, the two Târgoviște groups look like stays of a few weeks, not a move of the seat. That is the reading for the essay to test, not its conclusion.

**Held back, or for you:**
- **No. 230 (Alexandru II Mircea, Târgoviște, 19 September 1570)** is cited, but it survives only in Romanian translations, the printed one made in Bucharest in 1740–1741. Vol. IV's no. 294 and vol. V's no. 5 were handled the same way. Without it, `ri-0065` ends at no. 229 (17 September 1570), an original on parchment, torn, whose clause the editors completed from later copies ("<Scris>... n cetatea de scaun Tirgoviște"), or at no. 226 (10 September 1570), an original with its clause intact.
- **No. 232 (1570 <September 26, Târgoviște>).** The day and the place are in angle brackets. It is not cited. If you accept it, `ri-0065` ends on 1570-09-26.
- **No. 68 (Petru cel Tânăr, Bucharest, <1568> June 6).** The year is in angle brackets, and the clause reads 7073, which is 1565. It is not cited.
- **Span-dated or bracketed charters** at the seats: nos. 14, 39–41, 84, 107 (Alexandru II Mircea at Târgoviște, <1568–1569>), 164, 192, 197, 225, 237, 239 and 244. None of them would move a bound except no. 232 above.
- **Other places:** Stănești (no. 157, 1569). No charter in this volume is dated at Argeș, Pitești or Gherghița.

## Wallachia from DRH B, vol. VII (1571–1575)

Read on 16 December 2026 through the Internet Archive's text of *Documenta Romaniae Historica*, B. *Țara Românească*, vol. VII (1571–1575), ed. Ștefan Ștefănescu and Olimpia Diaconescu (Bucharest, 1988), in the same community upload as vols. I to VI. The volume has 257 documents, 241 of them issued by the prince, all in the reign of Alexandru II Mircea. It adds no person and no interval: it widens his two intervals from vol. VI.

**How the numbers and pages were checked.** The index of names lists, under each seat, the "acte domnești scrise în" it, by number. Târgoviște: 53, 56, 60, 61, 65–69, 72, 104, 105, 107–109, 111–113, 118, 119 and 121, from July 1571 to October 1572. Bucharest: from no. 1 (5 January 1571) to no. 257 (23 December 1575), with some line breaks in the OCR. No heading after no. 121 names Târgoviște, and no dating clause after it is written there; the later mentions are of villages near the town, its Metropolitan church and a road. The OCR drops the number of twelve charters in the body (19, 34, 60, 91, 93, 99, 109, 116, 156, 193, 195 and 235); none of them bounds an interval. The page is the one the dating clause is printed on, counted from the printed page numbers at the foot of each page in the text; the last page has none and is read as p. 352.

The same exclusions as vols. I to VI apply: no year, month or place in angle brackets, and no span-dated charters.

| Interval | Seat | Prince | First | Last (DRH B VII no., date) |
|---|---|---|---|---|
| `ri-0064` (widened) | Bucharest | Alexandru II Mircea | DRH B VI 82, 1568-07-11 (unchanged) | 257, 1575-12-23 |
| `ri-0065` (widened) | Târgoviște | Alexandru II Mircea | DRH B VI 162, 1569-09-04 (unchanged) | 121, 1572-10-09 |

Both stay `probable` (charters alone). The slice has two archival Evidence records (`evidence-000190`, `000191`), one bibliography entry (`bibliography_entry-000099`) and Source (`source-000045`). Both bounding charters are originals on paper (Arh. St. Buc., S. I, nr. 927, torn, and A. N., CXVI/8), their dates and places not restored. Alexandru II Mircea reigns to 1577, so DRH B VIII will widen `ri-0064` again.

**What it shows for H2.** The autumn stays at Târgoviște of 1569 and 1570 (vol. VI) go on into 1571 and 1572, and grow longer: charters are dated there from mid-July to late November 1571, and from June to October 1572, each time alternating with Bucharest within weeks (Bucharest on 9 July 1572, Târgoviște on 4 and 23 July). After 9 October 1572 no charter of the volume is dated at Târgoviște; for the three years to December 1575 every charter with a place is dated at Bucharest, apart from one campaign stop (no. 172, below). Read as residence, Alexandru II Mircea kept both seats in his first four years and Bucharest alone after them. That is the reading for the essay to test, not its conclusion; vol. VIII (1576–1580) can show whether Târgoviște returns before his death in 1577.

**Held back, or for you:**
- **No. 172 (12 April 1574)** is dated "în orașul Rîmnicu Sărat, cînd a fost domnul nostru, Io Alexandru voevod plecat în țara Moldovei" to put his brother on its throne: a campaign stop, not a seat. It is not cited, and Râmnicu Sărat has no Place.
- **Span-dated or bracketed charters at the seats:** no. 65 (Târgoviște, <1571–1572>), no. 100 (1572 May 6, <Bucharest>), no. 116 (Bucharest, <1572–1573>), no. 186 (<1574> September 4, Bucharest) and no. 248 (Bucharest, <1575–1576>). None of them would move a bound; only no. 248 could fall after 23 December 1575, and its year is the editors'.
- **Other places:** only Râmnicu Sărat (no. 172). No charter in this volume is dated at Argeș, Pitești, Târgșor or Gherghița.

## Wallachia from DRH B, vol. VIII (1576–1580)

Read on 16 December 2026 through the Internet Archive's text of *Documenta Romaniae Historica*, B. *Țara Românească*, vol. VIII (1576–1580), ed. Damaschin Mioc and Ioana Constantinescu (Bucharest, 1996), in the same community upload as vols. I to VII. The archive's download link for this volume redirects to a mirror this session's network does not allow, so the same file was read from the item's own server (`ia600805.us.archive.org`), byte for byte the size the item's metadata gives. The volume has 337 documents, 334 authentic and 3 doubtful, and three addenda (A to C). Two princes issue charters in it: Alexandru II Mircea, to 11 September 1577, and his son Mihnea Turcitul, from October 1577. Unlike vols. I to VII, the editors' additions are in round brackets, not angle brackets.

**How the numbers and pages were checked.** The index of names lists, under each seat, the acts written in it, by number. Bucharest: 1–4, 6–14, 16–23 and onward to 333 and addendum A, with a gap from 235 to 251. Târgoviște: 158, 160, 175, 238–243, 246, 249, 251 and addendum C (239 under its scribe, Cîrstian). The OCR drops the number of about sixty charters in the body; each charter cited was read from its heading and its clause, and its neighbours' numbers. The page is the one the dating clause is printed on, counted from the printed page numbers at the foot of each page in the text.

The same exclusions as vols. I to VII apply, with round brackets for angle brackets: no year, month or place supplied by the editors, and no span-dated charters. As before, a charter that survives only in a translation or a copy is cited and flagged.

| Interval | Seat | Prince | First (DRH B VIII no., date) | Last (no., date) |
|---|---|---|---|---|
| `ri-0064` (widened) | Bucharest | Alexandru II Mircea | DRH B VI 82, 1568-07-11 (unchanged) | 97, 1577-09-11 |
| `ri-0066` (new) | Bucharest | Mihnea Turcitul | 100, 1577-10-15 | 332, 1580-12-30 |
| `ri-0067` (new) | Târgoviște | Mihnea Turcitul | 159, 1578-09-16 | 251, 1579-09-24 |

All are `probable` (charters alone). The slice has five archival Evidence records (`evidence-000192` to `000196`), one bibliography entry (`bibliography_entry-000100`) and Source (`source-000046`), and one new person (`person-000046`, Mihnea Turcitul). Three of the five cited charters are not originals (nos. 100, 159 and 251, below). Mihnea Turcitul reigns to 1583, so DRH B IX will widen his intervals.

**What it shows for H2.** Alexandru II Mircea dates only at Bucharest in 1576 and 1577, as from late 1572 in vol. VII, apart from one charter in the village of Dobreni (no. 94, 30 August 1577). His last charters, nos. 96 and 97, are of 11 September 1577. His son Mihnea Turcitul dates at Bucharest from October 1577, and at Târgoviște in three groups: mid-September 1578 (nos. 158–160), December 1578 (no. 175), and late July to late September 1579 (nos. 236–251), when for two months no charter is dated at Bucharest. Read as residence, Mihnea's court keeps Bucharest as its usual seat and stays at Târgoviște for weeks, the pattern of his father's first years. That is the reading for the essay to test, not its conclusion.

**Held back, or for you:**
- **No. 100 (Bucharest, 15 October 1577)** is cited, but it survives only as a copy of a translation in the Buzău bishopric's register. Without it, `ri-0066` starts at no. 101 (22 October 1577), an original.
- **No. 159 (Târgoviște, 16 September 1578)** is cited, but it survives only in a translation. The originals of the same days, nos. 158 (14 September) and 160 (16 September), are torn or fragments whose dates the editors supplied from a translation of 1741. Without them, `ri-0067` starts at no. 236 (23 July 1579), the first original with its date intact.
- **No. 251 (Târgoviște, 24 September 1579)** is cited, but it survives only in copies. Without it, `ri-0067` ends at no. 248 (9 September 1579), an original.
- **No. 249 (Târgoviște, 11 September)** reads 7085 (1576) in its clause, a year the editors correct; it is not cited.
- **Addenda.** A (Bucharest, 6 June, clause 7096 = 1588) and C (Târgoviște, August 1580, no day) are both marked doubtful by the editors; neither is cited. If C were accepted, `ri-0067` would reach August 1580.
- **Other places:** Dobreni (no. 94, Alexandru II Mircea, an original), and Craiova (no. 5, 1576), which is a nun's sale written "în cea de scaun Craiova", the bans' seat, not a prince's charter. No charter in this volume is dated at Argeș, Pitești, Târgșor or Gherghița.

## Wallachia from DRH B, vol. XXI (1626–1627)

**The gap, 1581 to 1625.** The community upload that holds vols. I to VIII stops at vol. VIII (1576–1580) and starts again at vol. XXI (1626–1627); vols. IX to XX are not in it. The reigns of 1581 to 1625 (Mihnea Turcitul's later years, Petru Cercel, Mihai Viteazul, Radu Șerban, Radu Mihnea and Alexandru Coconul's first years among them) have no interval yet, and nothing here should be read as saying where those courts sat. Filling the gap needs another copy of vols. IX to XX (decided 16 December 2026: go on with the volumes in the upload, and record the gap).

Read on 16 December 2026 through the Internet Archive's text of *Documenta Romaniae Historica*, B. *Țara Românească*, vol. XXI (1626–1627), ed. Damaschin Mioc (Bucharest, 1965), the first volume of the new DRH series to appear, in the same upload. The introduction counts 286 documents, 146 from the prince's chancery. All of them fall in the reign of Alexandru Coconul (1623–1627); his successor Alexandru Iliaș issues none in the volume. The editors' additions are in angle brackets, as in vols. I to VII.

**How the numbers and pages were checked.** The index of names lists, under Bucharest, the "acte domnești scrise în cetate de scaun": 2, 5, 6, 8, 10 and onward to 281, and addenda I and II. It lists no princely act at Târgoviște: the four documents of the volume dated there are a grant by two boyars (no. 127), two letters of the town's judge and councillors (nos. 218 and 283, the second with its place in brackets) and a private sale (no. 253). No heading of Alexandru Coconul's names any other place. The page is the one the dating clause is printed on, counted from the printed page numbers at the foot of each page in the text.

| Interval | Seat | Prince | First (DRH B XXI no., date) | Last (no., date) |
|---|---|---|---|---|
| `ri-0068` (new) | Bucharest | Alexandru Coconul | 5, 1626-01-09 | 281, 1627-11-03 |

It is `probable` (charters alone). The slice has two archival Evidence records (`evidence-000197`, `000198`), one bibliography entry (`bibliography_entry-000101`) and Source (`source-000047`), and one new person (`person-000047`, Alexandru Coconul). Both bounding charters are originals. Alexandru Coconul reigned from 1623, so `ri-0068` will start earlier when vols. XIX and XX are read; vol. XXII (1628–1629) will draw Alexandru Iliaș.

**What it shows for H2.** For the two years the volume covers, every charter of Alexandru Coconul with a place is dated at Bucharest, 111 of them on the index's list, and Târgoviște appears only as a town with its own judge and councillors. Read as residence, the court sat at Bucharest throughout. That is the reading for the essay to test, not its conclusion.

**Held back, or for you:**
- **No. 2 (4 January 1626)** is on the index's Bucharest list, earlier than no. 5, but it survives only as a copy, and the editors note that it may be earlier than its date. It is not cited.
- **Dated without a place:** at least 28 of Alexandru Coconul's charters carry no place in their headings (no. 4 of 8 January 1626 among them). A place-less charter cannot bound an interval, so none of them is cited.

## Wallachia from DRH B, vol. XXII (1628–1629)

Read on 16 December 2026 through the Internet Archive's text of *Documenta Romaniae Historica*, B. *Țara Românească*, vol. XXII (1628–1629), ed. Damaschin Mioc (Bucharest, 1969), in the same upload. The preface counts 387 documents, 384 authentic and 3 doubtful. Two princes issue charters in it: Alexandru Iliaș, in his second Wallachian reign, to October 1629, and Leon Tomșa, from December 1629. The editors' additions are in angle brackets.

**How the numbers and pages were checked.** This volume's index of names gives the princely acts written at Bucharest only as "passim", with no list of numbers, and lists none at Târgoviște, which it names only as a town (and, in a mention in no. 331, as the princely seat of Gavril Movilă, prince of Wallachia in 1618–1620, in the gap; that later mention is not a charter dated there). So the bounds were read from the body: of about 156 headings of Alexandru Iliaș the parse finds, 125 carry a place, and every one of them is Bucharest. Each cited charter was read from its heading and its clause. The page is the one the dating clause is printed on, counted from the printed page numbers at the foot of each page in the text.

| Interval | Seat | Prince | First (DRH B XXII no., date) | Last (no., date) |
|---|---|---|---|---|
| `ri-0069` (new) | Bucharest | Alexandru Iliaș | 4, 1628-02-03 | 369, 1629-10-06 |

It is `probable` (charters alone). The slice has two archival Evidence records (`evidence-000199`, `000200`), one bibliography entry (`bibliography_entry-000102`) and Source (`source-000048`), and one new person (`person-000048`, Alexandru Iliaș). Both bounding charters are originals. His first Wallachian reign (1616–1618) falls in the gap of vols. IX to XX.

**What it shows for H2.** As under Alexandru Coconul in vol. XXI, every charter of Alexandru Iliaș with a place is dated at Bucharest, from February 1628 to October 1629. Read as residence, the court sat at Bucharest throughout. That is the reading for the essay to test, not its conclusion.

**Held back, or for you:**
- **Leon Tomșa** has one charter in the volume (14 December 1629), with no place. He gets no interval until vol. XXIII (1630–1632).
- **No. 369's dating clause** is in Slavonic, which the OCR garbles; the Evidence gives the OCR and a reading of it to check against the scan.
- **No. 1** (Alexandru Iliaș, <1628–1629>) is span-dated and has no place; no. 353 (Bucharest, <8 September – 8 October> 1629) has a bracketed day and month. Neither is cited, and neither would move a bound.

## Wallachia from DRH B, vol. XXIII (1630–1632)

Read on 17 December 2026 through the Internet Archive's text of *Documenta Romaniae Historica*, B. *Țara Românească*, vol. XXIII (1630–1632), ed. Damaschin Mioc (Bucharest, 1969), in the same upload. The preface counts 451 authentic documents and 5 doubtful ones, printed at the end. Two princes issue charters in it: Leon Tomșa, to July 1632, and Matei Basarab, from October 1632. The preface draws attention to Leon Tomșa's decrees against the Greek boyars, made under pressure from assemblies of the estates (nos. 255, 258 and 358), and to the fighting between his supporters and the boyars led by the aga Matei of Brâncoveni, later Matei Basarab (nos. 271 and 272). The editors' additions are in angle brackets.

**How the numbers and pages were checked.** The index of names lists the princely acts written at Târgoviște, nos. 246 and 316, and gives those written at Bucharest only as "passim". So the Bucharest bounds were read from the body and the volume's list of summaries: of about 170 summaries of Leon Tomșa's acts, some 130 carry a place, and all are Bucharest apart from the two at Târgoviște. Each cited charter was read from its heading and its clause. The page is the one the dating clause is printed on, counted from the printed page numbers at the foot of each page in the text; for nos. 246 and 451 that page's number is missing in the OCR and is counted from the pages before it.

| Interval | Seat | Prince | First (DRH B XXIII no., date) | Last (no., date) |
|---|---|---|---|---|
| `ri-0070` (new) | Bucharest | Leon Tomșa | 4, 1630-01-08 | 400, 1632-07-11 |
| `ri-0071` (new) | Târgoviște | Leon Tomșa | 246, 1631-06-11 | 316, 1632-01-16 |
| `ri-0072` (new) | Bucharest | Matei Basarab | 419, 1632-10-06 | 451, 1632-12-20 |

All three are `probable` (charters alone). The slice has six archival Evidence records (`evidence-000201` to `000206`), one bibliography entry (`bibliography_entry-000103`) and Source (`source-000049`), and two new people (`person-000049`, Leon Tomșa; `person-000050`, Matei Basarab). Five of the six bounding charters are originals; no. 316 survives only in a translation and is flagged below.

**What it shows for H2.** Leon Tomșa's court sat at Bucharest from January 1630 to July 1632. Two charters place him at Târgoviște, in June 1631 and January 1632, but the decrees of July 1631 and the acts of September 1631 that the preface cites for the fighting (nos. 255, 258, 271 and 272) are all dated at Bucharest. The two rows overlap, and two charters do not show the court moving there. Matei Basarab's first charters, from October 1632, are dated at Bucharest. The volume does not yet show the move to Târgoviște that his reign is known for. That is the reading for the essay to test, not its conclusion.

**Held back, or for you:**
- **No. 316** (Târgoviște, 16 January 1632), the second bound of `ri-0071`, survives only in a Romanian translation (Arh. St. Buc., A.N., IV/1), and no original places Leon Tomșa at Târgoviște after no. 246. If you will not bound on a translation, `ri-0071` narrows to the one day of no. 246.
- **Nos. 246 and 419** have their dating clauses in Slavonic, which the OCR garbles; the Evidence gives the OCR and a reading of it to check against the scan. For no. 246 the reading leaves the day to DRH's heading.
- **Radu Iliaș**, who held the throne briefly in the summer of 1632 by the conventional list, has no charter in the volume. No princely act falls between no. 400 (11 July) and Matei Basarab's no. 418, a note (*răvaș*) the editors date to <October 1632>, with no place; no. 418 is not cited.
- **No. 212** (5 March 1631) has its place, Bucharest, in angle brackets, and some charters have no place. None is cited, and none would move a bound.

## Wallachia from DRH B, vol. XXIV (1633–1634)

Read on 17 December 2026 through the Internet Archive's text of *Documenta Romaniae Historica*, B. *Țara Românească*, vol. XXIV (1633–1634), ed. Damaschin Mioc, Sașa Caracaș and Constantin Bălan (Bucharest, 1974), in the same upload. The preface counts 422 authentic documents, 232 of them from the prince's chancery, and one forgery printed at the end. Every princely act in it is Matei Basarab's. The editors' additions are in angle brackets.

**How the numbers and pages were checked.** The index of names lists no princely act written at Târgoviște (the town appears only in private deeds and mentions, and as the seat "under Radu Mihnea" in no. 253). It gives Galați and Vădeni each one princely act, nos. 149 and 148. So the Bucharest bound was read from the body: every princely act with a place is dated at Bucharest apart from those two. The cited charter was read from its heading and its clause. In this volume the even page numbers stand at the head of the page and the odd ones at its foot; the page is the one the dating clause is printed on.

| Interval | Seat | Prince | First (no., date) | Last (DRH B XXIV no., date) |
|---|---|---|---|---|
| `ri-0072` (widened) | Bucharest | Matei Basarab | XXIII 419, 1632-10-06 | 418, 1634-12-19 |

It stays `probable` (charters alone). The slice has one archival Evidence record (`evidence-000207`), one bibliography entry (`bibliography_entry-000104`) and Source (`source-000050`), and no new person. The bounding charter is an original on parchment. No. 422 (25 December 1634), the volume's last princely act, has no place.

**What it shows for H2.** Matei Basarab's court sat at Bucharest through 1633 and 1634, the first two full years of his reign. The only charters dated elsewhere are from the campaign of September 1633: no. 148, written "in the village of Vădeni, on the border, when we went to war", and no. 149, a copy dated at Galați, both of 10 September. Read as residence, the move to Târgoviște, which the essay must date, falls after 1634. That is the reading for the essay to test, not its conclusion.

**Held back, or for you:**
- **No. 40** (Bucharest, 26 April 1633) gives the metropolitan see at the Stelea monastery a history: the metropolitan Grigorie restored it "in the days of Alexandru voievod Iliaș" and made it the bishop's seat, "after the reign moved here to Bucharest". The index cites it for the moving of the princely and metropolitan seat. It is a statement about the seat, not a residence bound. It may become Evidence for the essay; that is your call.
- **Nos. 148 and 149** (Vădeni and Galați, 10 September 1633) are campaign stops. No interval is drawn at either place.
- **No. 253** (Bucharest, 5 May) is dated by the editors to <1634–1635> and is not cited.

## Wallachia from DRH B, vol. XXV (1635–1636)

Read on 17 December 2026 through the Internet Archive's text of *Documenta Romaniae Historica*, B. *Țara Românească*, vol. XXV (1635–1636), ed. Damaschin Mioc, Maria Bălan, Ruxandra Cămărășescu and Coralia Fotino (Bucharest, 1985), in the same upload. It is the last DRH B volume in the upload. The preface counts 435 documents. Every princely act in it is Matei Basarab's. In this volume the Romanian translation of a Slavonic charter is printed in the notes. The editors' additions are in angle brackets.

**How the numbers and pages were checked.** The index of names gives the princely acts written at Bucharest only as "passim". It lists Târgoviște only as a town, in private deeds and mentions. So the Bucharest bound was read from the body and from the volume's list of summaries. Of the summaries with a place (about 170), all are Bucharest apart from the Brâncoveni and Floci charters below and a few private deeds. The cited charter was read from its heading and its clause. The page is the one the dating clause is printed on, counted from the printed page numbers in the text.

| Interval | Seat | Prince | First (no., date) | Last (DRH B XXV no., date) |
|---|---|---|---|---|
| `ri-0072` (widened) | Bucharest | Matei Basarab | XXIII 419, 1632-10-06 | 427, 1636-12-21 |

It stays `probable` (charters alone). The slice has one archival Evidence record (`evidence-000208`), one bibliography entry (`bibliography_entry-000105`) and Source (`source-000051`), and no new person. The bounding charter is an original on paper.

**What it shows for H2.** Matei Basarab's charters stay at Bucharest through 1635 and 1636. Read as residence, the court has sat at Bucharest without a break from his accession in October 1632 to the end of 1636. Two stays away are documented. One is Brâncoveni, his family's estate and monastery in Romanați, in late May 1635. The other is Floci, a market town on the Danube, on 20 September 1635. On this evidence the move to Târgoviște falls after 1636, beyond the upload. That is the reading for the essay to test, not its conclusion.

**Held back, or for you:**
- **Brâncoveni**: Matei Basarab dates three charters there, nos. 82, 84 and 85, on 25, 28 and 29 May 1635; no. 80, a private deed of 23 May, is written there too. It was his family's seat, not a princely one, so no interval is drawn. If you want short stays like this on the layer, a row of 1635-05-25 to 1635-05-29 is ready to cite.
- **Floci**: no. 136 (20 September 1635), "written in the town of Floci", is a single stop and is not drawn.
- **Vols. XXVI onward (1637–1714) and IX to XX (1581–1625)** are not in the upload. The Wallachian sequence from DRH B stops here until a copy is found.

## Other seats: Pitești, Gherghița and Târgșor (DRH B I–V), and Siret

Drawn on 17 December 2026, at your request ("start on Pitești, Târgșor, Gherghița and Siret"), from the DRH B volumes already read: I (1966), II (1972), III (1975), IV (1981) and V (1983). The charters are those the volumes' indexes list as written at each town (see the volume sections above). Each one cited was read from its heading and its dating clause, in the same way as the volume slices. Its page is the page the clause is printed on. Where that page's own number is missing from the OCR, the page was counted from the numbers on either side, and the Evidence record says so. A town is a seat here because a prince dates charters there (the glossary's seat, ADR 0029). No claim is made that a court stood there.

**Places.** Pitești, Gherghița and Târgșor had no Place record. They are now `place-000018`, `place-000019` and `place-000020`, held. Each has a modern reference point to two decimals, like Siret (`place-000002`): the town centre of Pitești, the village of Gherghița, and Târgșoru Vechi for Târgșor. Claude proposed the coordinates from general knowledge and did not check them against a source (the Wikimedia Commons API refused every request this session). They are for you to confirm.

| Interval | Seat | Prince | First (DRH B vol., no., date) | Last (vol., no., date) |
|---|---|---|---|---|
| `ri-0073` | Pitești | Mihnea cel Rău | II 54, 1508-06-06 | same |
| `ri-0074` | Pitești | Neagoe Basarab | II 146, 1516-11-03 | II 185, 1519-07-11 |
| `ri-0075` | Pitești | Radu de la Afumați | III 61, 1528-09-02 | same |
| `ri-0076` | Pitești | Vlad Înecatul | III 124, 1532-05-02 | III 130, 1532-07-24 |
| `ri-0077` | Pitești | Vlad Vintilă | III 165, 1533-08-28 | same |
| `ri-0078` | Pitești | Pătrașcu cel Bun | V 51, 1555-07-05 | V 96, 1557-07-17 (copy) |
| `ri-0079` | Gherghița | Vladislav II | I 110, 1453-08-02 | same |
| `ri-0080` | Gherghița | Radu cel Frumos | I 138, 1471-01-25 | I 142, 1472-07-28 |
| `ri-0081` | Gherghița | Basarab Laiotă | I 153, 1476-07-04 (after Venelin) | same |
| `ri-0082` | Gherghița | Basarab cel Tânăr | I 179, 1482-03-23 | same |
| `ri-0083` | Gherghița | Vlad cel Tânăr | II 90, 1511-08-30 | same |
| `ri-0084` | Gherghița | Vladislav III | II 219, 1523-09-12 | same |
| `ri-0085` | Gherghița | Pătrașcu cel Bun | V 33, 1554-06-28 | V 75, 1556-06-22 |
| `ri-0086` | Târgșor | Radu Paisie | IV 32, 1537-04-22 (after Ionescu) | IV 91, 1540-03-04 (translation) |

Every row stays `probable` (charters alone). The slice adds 20 archival Evidence records (`evidence-000209` to `evidence-000228`) and three Places. It adds no new person, Source or bibliography entry. Seven rows rest on a single charter, so they are one-day intervals. All bounding charters are originals except the four flagged below.

**Flagged bounds, each with its fallback:**
- **`ri-0078` end.** No. 96 survives only as a copy in the Vieroș register. Without it the interval ends at no. 52 (1555-07-06), an original on parchment. No. 70 (1556-04-28) is known only from a translation and is not cited.
- **`ri-0081`.** DRH prints no. 153 after Venelin's edition. It is the prince's only charter at Gherghița, so there is no fallback.
- **`ri-0086` start.** DRH prints no. 32 after Ionescu. Without it the interval starts at no. 33 (1537-04-26), an original on parchment, p. 45.
- **`ri-0086` end.** No. 91 is printed from a photocopy of an eighteenth-century translation. Without it the interval ends at no. 66 (1538-08-28), an original on paper, p. 89.

Not cited, by the rules of the volume slices: span-dated charters (II 149, III 131, V 42), Vlad cel Tânăr's Pitești charter with a bracketed year (II 67), and Gherghița I 112 (<1454–1455>, a copy).

**What it shows for H2.** Pitești appears under six princes from 1508 to 1557. It is busiest under Neagoe Basarab, with eighteen charters between 1516 and 1519 by the index of vol. II, and once (V 51, 1555) the clause calls it a seat ("în scaunul Pitești"). Gherghița, on the Prahova, appears under seven princes from 1453 to 1556, usually for a single charter. Târgșor belongs to Radu Paisie alone (1537–1540). Read as residence, these are stops on the way between the main seats rather than rivals to Târgoviște and Bucharest. They are densest under Neagoe and Pătrașcu. That is the reading for the essay to test, not its conclusion.

**Siret.** The one act dated at Siret is Alexandru II's homage to Casimir IV, Costăchescu vol. 2, external documents, no. 225. It was read on 17 December 2026 from the Internet Archive's text: the heading is on p. 765, the dating clause ("S'a scris, în Târgul Siretiului, în anul 6961 luna Septemvrie 23 zile") on p. 768, and the notes run to p. 769. The OCR drops the leading 7 from these page numbers; the neighbouring pages (774, 775, 808) confirm it. The original is a parchment in the Moscow archive of foreign affairs, with the prince's small seal and eleven boyars' seals. The plan's rule is that a charter is not cited where Costăchescu's year and the September year disagree (see "How the year was checked"). Here Costăchescu gives 1453; the September year, and Hurmuzaki, give 1452. You settled the year as 1452 on 17 December 2026, so the act is cited as an exception to that rule. Siret gets its first interval: `ri-0087`, a one-day row at `place-000002` for Alexandru II (`person-000007`), 1452-09-23, `probable`, with one archival Evidence record (`evidence-000229`), "Costăchescu vol. 2, external documents, no. 225, pp. 765–769".

**Still open:** the other single-charter places are not drawn. Slatina and Brăila are treated in the next section.

## Slatina and Brăila (DRH B III–V)

Drawn on 17 December 2026, at your request ("draw Brăila and Slatina"), from the volumes already read, in the same way as the other seats above.

**Slatina.** The index of vol. III calls Slatina an "oraș de scaun", and two of its three clauses call it a seat ("orașul de scaun Slatina", "scaunul Slatinii"). It had no Place record and is now `place-000021`, held. Its point is the town centre, to two decimals; Claude proposed it from general knowledge without checking it against a source, so it is for you to confirm.

| Interval | Seat | Prince | First (DRH B vol., no., date) | Last (vol., no., date) |
|---|---|---|---|---|
| `ri-0088` | Slatina | Vlad Vintilă | III 180, 1534-05-23 | III 199, 1535-06-05 (after Nandriș) |
| `ri-0089` | Slatina | Radu Paisie | IV 104, 1541-01-26 (translation) | same |

Both rows are `probable`. The slice adds three archival Evidence records (`evidence-000230` to `evidence-000232`) and one Place. Two bounds are flagged:
- **`ri-0088` end.** DRH prints III 199 after Gr. Nandriș, "Doc. Athos", p. 70, though the original is on paper at the monastery of Cutlumuz. Without it the interval is the single day of III 180, an original on parchment.
- **`ri-0089`.** IV 104 survives only in a Romanian translation by Lupu, teacher of Slavonic at the princely school in Bucharest (Arh. St. Craiova, CCLXXV/1). It is Radu Paisie's only charter at Slatina, so there is no original to fall back on.

**Brăila, not drawn.** Its one dated act in the volumes read, V 325 (31 August 1565), is a private deed: Cristian and his wife Rada give the monastery of Snagov parts of estates. No prince dates a charter there, so by the glossary Brăila is not a seat on this evidence and gets no Place or interval.

**What it shows for H2.** Slatina, on the Olt, is used by two princes in the 1530s and 1540s, on the road to Oltenia. Like Pitești and Gherghița, it reads as a stop rather than a rival to Târgoviște and Bucharest, though its scribes call it a seat. That is the reading for the essay to test, not its conclusion.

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
- [x] Moldavian slice 2 (14 December 2026): Bogdan and Costăchescu entries and Sources, one person (Ștefan II), seven archival Evidence records, intervals `ri-0011` to `ri-0013`, `ri-0006` widened; all held, locators `pending`.
- [ ] You: assign the Bogdan and Costăchescu Sources their `evidence_tier`, and verify the seven new locators (Bogdan's Slavonic dating clauses above all).
- [x] Siret act's year settled as 1452 (17 December 2026): `ri-0087`, `evidence-000229`, held, locator `pending`.
- [ ] You: settle the day of Tocilescu no. 482 (16 or 17 February 1453).
- [x] Suceava before 1457 from Costăchescu (14 December 2026): seven persons, fifteen archival Evidence records, intervals `ri-0014` to `ri-0021`, `ri-0004` and `ri-0005` widened; all held, locators `pending`.
- [ ] You: verify the fifteen new locators; decide on joint charters and on the year reckoning for September to December (above).
- [x] Slice 2, DRH B vol. I (15 December 2026): the DRH B I entry and Source, ten persons, 35 archival Evidence records, intervals `ri-0022` to `ri-0039`, `ri-0001`, `ri-0002`, `ri-0009` and `ri-0010` widened; Argeș drawn; all held, locators `pending`.
- [ ] You: assign the DRH B I Source its `evidence_tier`; verify the 35 new locators against a library copy (eleven pages "to confirm").
- [ ] You: decide on charters with bracketed years, span-dated charters, no. 101, and co-rulers (no. 233).
- [x] Slice 2 continued, DRH B vol. II (16 December 2026): the DRH B II entry and Source, five persons, 18 archival Evidence records, intervals `ri-0040` to `ri-0047`, `ri-0034` and `ri-0039` widened; all held, locators `pending`.
- [ ] You: assign the DRH B II Source its `evidence_tier`; verify the 18 new locators (three pages "to confirm").
- [ ] You: decide on no. 124 (Argeș or Târgoviște), no. 68 (restored year), and whether Pitești gets a Place and intervals (drawn 17 December 2026, below).
- [x] Slice 2 continued, DRH B vol. III (16 December 2026): the DRH B III entry and Source, four persons, 19 archival Evidence records, intervals `ri-0048` to `ri-0056`, `ri-0046` widened; all held, locators `pending`.
- [ ] You: assign the DRH B III Source its `evidence_tier`; verify the 19 new locators.
- [ ] You: decide on no. 66 (restored place and month), no. 81 (summary only, Moise at Bucharest), no. 203 (bracketed month), and whether Slatina gets a Place and intervals (drawn 17 December 2026, below).
- [x] Slice 2 continued, DRH B vol. IV (16 December 2026): the DRH B IV entry and Source, one person, six archival Evidence records, intervals `ri-0057` to `ri-0059`, `ri-0055` and `ri-0056` widened; all held, locators `pending`.
- [ ] You: assign the DRH B IV Source its `evidence_tier`; verify the six new locators.
- [ ] You: decide on no. 200 (restored place, Mircea at Târgoviște 1546), no. 294 (translation only), no. 169 (partly restored clause), no. 119 (torn, Argeș), and whether Târgșor gets a Place (drawn 17 December 2026, below) and intervals.
- [x] Slice 2 continued, DRH B vol. V (16 December 2026): the DRH B V entry and Source, three persons, ten archival Evidence records, intervals `ri-0060` to `ri-0063`, `ri-0058` and `ri-0059` widened; all held, locators `pending`.
- [ ] You: assign the DRH B V Source its `evidence_tier`; verify the ten new locators (pages counted from the printed page numbers).
- [ ] You: decide on no. 5 (translation copy), no. 110 (copies only) against nos. 105, 108 and 109, and no. 104 (bracketed year, clause 7064); and whether Gherghița (drawn 17 December 2026, below) and Brăila (not a seat: V 325 is a private deed, below) get Places and intervals.
- [x] Slice 2 continued, DRH B vol. VI (16 December 2026): the DRH B VI entry and Source, one person, five archival Evidence records, intervals `ri-0064` and `ri-0065`, `ri-0063` widened; all held, locators `pending`.
- [ ] You: assign the DRH B VI Source its `evidence_tier`; verify the five new locators (pages counted from the printed page numbers).
- [ ] You: decide on no. 230 (translation only) against nos. 229 and 226, and no. 232 (bracketed day and place).
- [x] Slice 2 continued, DRH B vol. VII (16 December 2026): the DRH B VII entry and Source, two archival Evidence records, `ri-0064` and `ri-0065` widened; all held, locators `pending`.
- [ ] You: assign the DRH B VII Source its `evidence_tier`; verify the two new locators (p. 352 has no printed number).
- [ ] You: decide on no. 248 (Bucharest, <1575–1576>), and whether a campaign stop such as Râmnicu Sărat (no. 172) is ever drawn.
- [x] Slice 2 continued, DRH B vol. VIII (16 December 2026): the DRH B VIII entry and Source, one person, five archival Evidence records, intervals `ri-0066` and `ri-0067`, `ri-0064` widened; all held, locators `pending`.
- [ ] You: assign the DRH B VIII Source its `evidence_tier`, and its entry's ISBN; verify the five new locators.
- [ ] You: decide on nos. 100, 159 and 251 (translations and copies) against the originals 101, 236 and 248, and on addendum C (doubtful, Târgoviște 1580).
- [x] Slice 2 continued, DRH B vol. XXI (16 December 2026): the DRH B XXI entry and Source, one person, two archival Evidence records, interval `ri-0068`; all held, locators `pending`.
- [ ] You: assign the DRH B XXI Source its `evidence_tier`; verify the two new locators (no. 5's Slavonic clause above all).
- [ ] You: find a copy of DRH B vols. IX to XX (1581–1625), the gap in the upload.
- [x] Slice 2 continued, DRH B vol. XXII (16 December 2026): the DRH B XXII entry and Source, one person, two archival Evidence records, interval `ri-0069`; all held, locators `pending`.
- [ ] You: assign the DRH B XXII Source its `evidence_tier`; verify the two new locators (no. 369's Slavonic clause above all).
- [x] Slice 2 continued, DRH B vol. XXIII (17 December 2026): the DRH B XXIII entry and Source, two people, six archival Evidence records, intervals `ri-0070` to `ri-0072`.
- [ ] You: assign the DRH B XXIII Source its `evidence_tier`; verify the six new locators (the Slavonic clauses of nos. 246 and 419 above all); decide whether `ri-0071` may rest on no. 316, a translation.
- [x] Slice 2 continued, DRH B vol. XXIV (17 December 2026): the DRH B XXIV entry and Source, one archival Evidence record, `ri-0072` widened.
- [ ] You: assign the DRH B XXIV Source its `evidence_tier`; verify the new locator; decide whether no. 40's account of the move to Bucharest becomes Evidence for the essay.
- [x] Slice 2 continued, DRH B vol. XXV (17 December 2026): the DRH B XXV entry and Source, one archival Evidence record, `ri-0072` widened. The last DRH B volume in the upload.
- [ ] You: assign the DRH B XXV Source its `evidence_tier`; verify the new locator; decide whether Matei Basarab's stay at Brâncoveni in May 1635 is a residence to draw.
- [x] Other seats (17 December 2026): Pitești, Gherghița and Târgșor as `place-000018` to `place-000020`, 20 archival Evidence records, intervals `ri-0073` to `ri-0086`; all held, locators `pending`. Siret drawn separately as `ri-0087` once its year was settled.
- [ ] You: confirm the three Places' coordinates; verify the 20 new locators (five pages counted from the printed page numbers); decide on the four flagged bounds (V 96, I 153, IV 32, IV 91) against their fallbacks; decide on the single-charter places.
- [x] Slatina and Brăila (17 December 2026): Slatina as `place-000021`, three archival Evidence records, intervals `ri-0088` and `ri-0089`, held, locators `pending`; Brăila not drawn, its one act being a private deed.
- [ ] You: confirm Slatina's coordinates; verify the three new locators; decide on the two flagged bounds (III 199, IV 104).
- [ ] Slice 2 continued: vols. IX to XX and from XXVI (1637–1714) when a copy is found; Tocilescu's Brașov letters against DRH D or Bogdan (1905).

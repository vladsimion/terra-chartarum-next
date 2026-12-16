# Pre-1570 cartographic witnesses: what the registry holds, and what is missing

Stage III rank 2, TCX-83 (epic TCX-79). The Stage III grill (22 November 2026) decided this is **records and data under the existing map model** (spec 004, ADR 0011), with no new spec.

**The point** (programme, "Map witnesses"): the collection has no maps before c. 1570, but that is a gap in the collection, not in the cartography. These witnesses show what Europe knew of the Danube, the Black Sea coast and the Carpathians before then.

## What the registry already holds (audit of `content/map/`, 22 November 2026)

| Record | Title | Date | Scope / witness | Lifecycle, release | Image | Licence / cleared |
|---|---|---|---|---|---|---|
| `ptolemy` | Ptolemy, Geographia | 0150 | object, unlocated | published, released | static | Public domain / not recorded |
| `peutinger` | Tabula Peutingeriana | 0400 | object, institutional | published, released | static | Public domain / not recorded |
| `carta-pisana` | Carta Pisana | 1290 | object, institutional | researching, held | static | Public domain / not recorded |
| `trade-vesconte-1311` | Black Sea and eastern Mediterranean chart | 1311 | object, institutional | published, released | static | Public domain / not recorded |
| `trade-vesconte-1321` | Western Mediterranean from a portolan atlas | 1321 | object, institutional | researching, held | static | Public domain / not recorded |
| `trade-loc-portolan` | Portolan chart of the Mediterranean and Black Seas | 1335 | object, institutional | researching, held | static | Public domain / not recorded |
| `trade-bianco-1436` | Portolan leaves from the Andrea Bianco atlas | 1436 | object, **witness kind missing** | researching, held | **none** | **none** |
| `fra-mauro` | Fra Mauro world map | 1459 | object, institutional | researching, held | static | Public domain / not recorded |
| `trade-roselli-1466` | Portolan chart of the Mediterranean | 1466 | object, institutional | researching, held | static | Public domain / not recorded |
| `trade-agnese-1544` | Portolan atlas of nine charts and a world map | 1544 | object, **witness kind missing** | researching, held | **none** | **none** |

The places the programme names already exist: Chilia (`plc-chilia`) and Cetatea Albă (`plc-cetatea-alba`).

## Gaps, by kind

1. **No record says what it shows of the Romanian lands.** `coverage` is empty on all ten. Each must be read against the image, by a person, before any place is listed. Candidates:
   - the Danube mouths, Chilia and Cetatea Albă on the Black Sea charts (Vesconte 1311, the 1335 chart, Roselli, Agnese);
   - Dacia on Ptolemy;
   - the Danube road stations on the Peutinger table;
   - Fra Mauro's naming of the lower Danube.

   Coverage is a claim, so it needs an Attestation per place named, with form `name` or `depiction`.
2. **No record names its holding institution.** `repository` is empty on all ten, although eight are institutional witnesses. Each needs the institution and its shelfmark: for example, the Marciana for Fra Mauro and the Austrian National Library for the Peutinger table. These are known, but must be written from the institution's own catalogue, with the date checked.
3. **No reproduction clearance is recorded.** Every record says "Public domain" but none records `reproduction_cleared`. A public-domain map is not the same as a free reproduction: the institution's image terms decide that. `RIGHTS-CLEARED` will require it at `publishable`. The three records already published (`ptolemy`, `peutinger`, `trade-vesconte-1311`) should be checked first.
4. **No IIIF images.** All images are static. The ticket asks for IIIF checks for the portolans and Fra Mauro: where the institution publishes a IIIF manifest, the record should point at it. The weekly link check (spec 010) then watches it.
5. **Two records are incomplete:** `trade-bianco-1436` and `trade-agnese-1544` have no witness kind, image or rights.
6. **One date to check:** Fra Mauro is recorded as 1459. The ticket says c. 1450, the usual date for the Venice map. 1459 is the date of the copy sent to Portugal, which is lost. Settle it from the Marciana's record, and give the record the EDTF date it supports (for example `1450~` or `1448/1459`).
7. **No Ruscelli Tabula Europae IX.** It was on the acquisition list. **Decided by Vlad on 25 November 2026: not bought.** It is recorded as an institutional witness: a library's copy of Ruscelli's *La Geografia di Claudio Tolomeo* (Venice, 1561), with its holder, shelfmark and image terms read from that library's catalogue. The record waits for that reading. On 25 November 2026 the Library of Congress catalogue refused automated requests, so no holder was read.

## Out of scope for these records

- **Ortelius, *Romaniae… descriptio*.** It shows Thrace (Rumelia), not the Romanian lands, so it is not an anchor. The shifting meaning of "Romania" on early modern maps is a possible essay topic of its own.
- **Charters and chronicles as textual geography.** These are Sources and Attestations, not map records.

## Work list for TCX-83

- [x] Vlad decides: buy the Ruscelli Tabula IX or not (item 7). Decided 2026-11-25: not bought; recorded as an institutional witness.
- [ ] Ruscelli Tabula IX map record: holder, shelfmark and image terms from one library's catalogue (item 7). Holder and shelfmark done 14 December 2026 (`map-000003`, the BnF copy). On 16 December 2026 the author re-pointed it at the David Rumsey Map Collection's copy (list no. 11311.026), which has an image and stated terms (CC BY-NC-SA 3.0). Open: whether those terms let the site show it (`reproduction_cleared`, the author's call), and a person looking at the plate. On 16 December the BnF copy's plate was found in its Gallica scan (view 405), under Gallica's terms: which copy the record shows is the author's call.
- [ ] Holding institution and shelfmark for the eight institutional witnesses, from each institution's catalogue (item 2). Done so far: `trade-loc-portolan` (23 November), `carta-pisana` (14 December); `fra-mauro` and `trade-bianco-1436` have the holder without a shelfmark.
- [ ] Image terms and `reproduction_cleared` for all ten, starting with the three published ones (item 3). Gallica's terms read 16 December (they cover `carta-pisana` and the BnF Ruscelli); `reproduction_cleared` stays the author's to set.
- [ ] IIIF manifests where published: portolans and Fra Mauro first (item 4). Done so far: `trade-loc-portolan` (23 November), `carta-pisana` (16 December, Gallica).
- [ ] Complete `trade-bianco-1436` and `trade-agnese-1544` (item 5). `trade-bianco-1436` has its holder, witness kind and rights (14 December); its image and shelfmark wait. `trade-agnese-1544` waits for the author to say which copy it means.
- [x] Settle the Fra Mauro date (item 6). Settled 2026-11-23: `1450~`, from its holder (see below).
- [ ] Coverage and its Attestations, read from each image (item 1). This is last, because it needs the images and a person reading them.

None of these can be completed from this session. The institutions' catalogues and image terms are online pages that need checking one by one, and coverage needs a person to look at each map. This file is the audit and the plan, and it says where each fact will come from.

## Checked on 23 November 2026

The session's network was opened to the institutions' and Commons' hosts on 23 November 2026, and these were read.

**Fra Mauro (item 6, settled).** The Biblioteca Nazionale Marciana, which holds the map, dates it "databile all'anno 1450 ca." It describes it as a manuscript on parchment sheets glued to a wooden support, "cm 230 x 230 ca." ([Il Mappamondo di Fra' Mauro](https://bibliotecanazionalemarciana.cultura.gov.it/patrimonio/patrimonio-librario/il-mappamondo-di-fra-mauro/)).

What changed in the registry:
- The record `fra-mauro` now has `date_published: "1450~"` and `repository: Biblioteca Nazionale Marciana, Venice`.
- Evidence `evidence-000023` cites the page, through `bibliography_entry-000058` and Source `source-000005`. Its locator is `pending` and `proposed_by: ai` until a person verifies it.
- The page gives no shelfmark, and its dimensions are approximate, so `dimensions` stays `not_yet_verified`.

**Where each image comes from (item 2 and item 3, leads only).** The image each record shows is a Wikimedia Commons file. Commons names the institution the file came from and the licence it gives, as below (Commons API, `extmetadata`, read 2026-11-23). These are leads for the holding institution, not catalogue facts. A Commons "Public domain" licence is also not the institution's reproduction terms, so `reproduction_cleared` stays `false`.

| Record | Commons file credits | Commons licence |
|---|---|---|
| `ptolemy` | "Medieval book" (no institution named) | Public domain |
| `peutinger` | Austrian National Library | Public domain |
| `carta-pisana` | BnF | Public domain |
| `trade-vesconte-1311` | Archivio di Stato di Firenze | Public domain |
| `trade-vesconte-1321` | Bibliothèque municipale de Lyon | Public domain |
| `trade-loc-portolan` | Library of Congress, item 2003630429 | Public domain |
| `fra-mauro` | Biblioteca Nazionale Marciana (page above) | Public domain |
| `trade-roselli-1466` | University of Minnesota (cartographic-images.net) | Public domain |

## Checked again on 23 November 2026 (evening)

**`trade-loc-portolan` (items 2 to 4, settled).** The Library of Congress record ([item 2003630429](https://www.loc.gov/item/2003630429/)) now answers. It dates the chart "[between 1320 and 1350]", calls it "probably drawn in Genoa", gives call number G5672.M4P5 13-- .P6 and "1 ms. map : vellum ; 43 x 59 cm.", and records its purchase from Ludwig Rosenthal, Munich, in 1914. The Geography and Map Division's digitized collections are "free to use and reuse unless a Rights Advisory statement is present", and none is.

What changed in the registry:
- `trade-loc-portolan` now has `date_published: "1320/1350"` (was "1335", a midpoint), `repository` with the call number, and `dimensions` (430 × 590 mm, `recorded`).
- It gains a second image, the holder's IIIF image service, after the Commons file it already showed. `reproduction_cleared` stays `false` on both.
- Evidence `evidence-000024` cites the record through `bibliography_entry-000059` and Source `source-000006`, with a `pending` locator proposed by AI.

**A Wallachian map for Stage III (not a pre-1570 witness).** Searching the Library of Congress for maps of Wallachia found Mercator's *Walachia, Servia, Bulgaria, Romania* (Duisburg, 1589; [item 2021668532](https://www.loc.gov/item/2021668532/)). The original is in the National and University Library "St Kliment Ohridski", Skopje, digitised by the World Digital Library. The Library of Congress knows of no restriction on it. It is minted held as `map-000001`, with its IIIF image and Evidence `evidence-000025`. Whether it names Târgoviște is not yet read. It is offered to the Târgoviște essay as a corpus candidate (`docs/essays/targoviste.md`).

**Still blocked:**
- **IIIF (item 4)** is recorded for `trade-loc-portolan` only (below). The BnF's Gallica answered with a Cloudflare challenge, and Commons refused the request for rate, so the other records' sources stay unread.
- **Holding institution and shelfmark (item 2)** for the other seven need each institution's own catalogue. The Commons credits above say where to look.
- **`trade-bianco-1436` and `trade-agnese-1544` (item 5)** stay incomplete. The Agnese workshop made many atlases, so the record must first say which copy it means, and that is the author's call, made from the bibliography it cites.
- **Ruscelli (item 7)**: not bought (the author, 25 November 2026). Its institutional record needs a holder read from a catalogue.


## Checked on 1 December 2026: the three published maps' images (item 3)

**What item 3 means on the site.** `RIGHTS-CLEARED` exempts maps (`src/registry/rules/rights.ts`): a map page withholds an image whose `reproduction_cleared` is not `true`, and says why. So the three published maps, `ptolemy`, `peutinger` and `trade-vesconte-1311`, are live without their images. Item 3 is what puts them back. Setting `reproduction_cleared` is the author's decision; this section only gathers the evidence.

Each record's image is a Wikimedia Commons file. Read through the Commons API (file metadata and page source) on 1 December 2026:

| Record | Commons file | Licence tag | Source the file names | What it means for clearance |
|---|---|---|---|---|
| `peutinger` | `File:Tabula_Peutingeriana_(ÖNB)_13.jpg`, 8770 × 4096 | PD-Art (PD-old-auto-expired) | the Austrian National Library's own digital collection, `http://data.onb.ac.at/dtl/2764184`, credited to the library | A photograph made by the holder and published by it. Clearance turns on the ÖNB's reuse terms for its digitised public-domain works, which were not read (below). |
| `ptolemy` | `File:Ptolemy_Cosmographia_Dacia+Danube.jpg`, 1536 × 1213 | PD-Art (PD-old-auto-expired) | "Medieval book", linking `http://soltdm.com/sources/mss/ptol/imags/balc1.jpg`, a third-party site; no manuscript or holder named | The record's `witness_kind: unlocated` is right. With no holder, there are no institutional terms to read: clearance rests on PD-Art alone (a faithful photograph of a public-domain flat work), or on replacing the image with a located copy. |
| `trade-vesconte-1311` | `File:1311_portolan_of_Pietro_Vesconte.jpg`, 588 × 490 | PD-old-100 | "Archivio di Stato di Firenze" (a credit, not a link) | **The file is not a photograph of the chart.** Its own description calls it a "Sketch of the 1311 portolan chart". The record presents a drawing after the witness, by an unnamed hand and of unknown date, as the witness itself. Its PD-old-100 tag speaks for Vesconte, not for the sketch's maker. This needs fixing before any clearance: either a photograph of the chart itself, under the Archivio's reproduction terms, or the record saying it shows a later drawing. |

**Read on 1 December 2026: Article 108 of the Codice dei beni culturali** (D.Lgs. 42/2004, in force; read on Normattiva, `https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2004-01-22;42~art108`). This is the rule for Italian state holders such as the Archivio di Stato di Firenze. Paragraph 3-bis makes free, "svolte senza scopo di lucro, per finalità di studio, ricerca, libera manifestazione del pensiero o espressione creativa, promozione della conoscenza del patrimonio culturale":

1. reproduction of cultural property other than archival material under consultation restrictions, "nel rispetto delle disposizioni che tutelano il diritto di autore", without physical contact, light sources or, inside the institution, stands or tripods;
2. "la divulgazione con qualsiasi mezzo delle immagini di beni culturali, legittimamente acquisite, in modo da non poter essere ulteriormente riprodotte a scopo di lucro".

Paragraph 3 adds that no fee is due for reproductions for personal use or study, or by public or private bodies for valorisation, without profit, though costs are refunded. So a non-profit scholarly site may publish a lawfully acquired image of the Vesconte chart, provided it is published so that it cannot be reproduced further for profit. That last condition, and what it asks of the image's licence line, is for the author to judge. It does not help the current file, which is a sketch after the chart, not an image of it.

**Still not read** (tried on 1 December 2026 with the hosts allowed):
- the ÖNB item page (`data.onb.ac.at`) and the library's reuse terms: the connection was reset twice, and two guessed terms pages on `www.onb.ac.at` answered 404;
- the Archivio di Stato di Firenze's own page on reproductions (`www.archiviodistato.firenze.it`): the connection was reset;
- Article 14 of Directive (EU) 2019/790 (`eur-lex.europa.eu`): EUR-Lex answers with a JavaScript bot challenge, which was not worked around.

Nothing here is filled in from memory. The ÖNB's terms are what the Peutinger table's clearance needs; Article 14 bears on all three images.

**Correction to item 3:** it says `RIGHTS-CLEARED` "will require it at `publishable`". For maps it does not. The page withholds the image instead, as above.

## Checked on 14 December 2026

Reachable this time: the BnF catalogue (SRU and record pages) and the Marciana's site. Gallica answered 403. Lyon's Numelyo answered 503. The University of Minnesota's UMedia, the ÖNB's IIIF and viewer hosts, and the Archivio di Stato di Firenze sit behind a JavaScript challenge. So nothing new was read for `peutinger`, `trade-vesconte-1311`, `trade-vesconte-1321` or `trade-roselli-1466`.

**`carta-pisana` (item 2, done; item 4, lead).** BnF catalogue record [cb406673515](https://catalogue.bnf.fr/ark:/12148/cb406673515), cited by `evidence-000049` (entry `bibliography_entry-000075`, Source `source-000021`). It gives:
- the copy: Richelieu, Cartes et Plans, magasin de la Réserve, **GE B-1118 (RES)**, "Carte manuscrite";
- the size: "1 feuille ; 48 x 103 cm";
- the purchase: bought for the Département des Cartes et Plans in 1839, after its discovery at Pisa;
- the scan: Gallica `ark:/12148/btv1b52503226n`.

The record now has its `repository` and `dimensions` (480 × 1030 mm, `recorded`). Its IIIF manifest was not read, because Gallica refused, so no image was added. Two things are for the author:
- **The date.** The catalogue's imprint says "[Gênes?] [ca 1270]", and its dating note says "Datée en général de la fin du XIIIe s. (entre ca 1275 et ca 1300)". The record says "1290", which is neither. It is left as it was, with a comment.
- **A lead for coverage (item 1).** The holder describes the space shown as reaching "jusqu'aux bouches du Danube ; partie de la Crimée". It is recorded in the Evidence comment only: coverage still waits for a person reading the image.

**Ruscelli, Tabula Europae IX (item 7, holder done).** BnF holds the 1561 Valgrisi edition in three copies. The record uses the Cartes et plans copy, **GE FF-9159 (1-3 RES)**, which is also digitised (Gallica `ark:/12148/btv1b550134351`). Source: catalogue record [cb41615099z](https://catalogue.bnf.fr/ark:/12148/cb41615099z), whose ex-libris note names Louis-Charles-Joseph de Manne. The other two copies are G-3024 (Tolbiac) and 4-H-59 (Arsenal), on record cb31157112p.

It is minted held as `map-000003`, with `evidence-000050` (entry `bibliography_entry-000076`, Source `source-000022`). It has no image yet. Its two open questions wait for the Gallica scan: which leaf carries Tabula IX, and the image terms. `makers` lists Ptolemy only, because who drew the 1561 plates was not read from a source.

**`trade-bianco-1436` (items 2 and 5, partly done).** The Marciana's holdings page ([Patrimonio librario e archivistico](https://bibliotecanazionalemarciana.cultura.gov.it/patrimonio/patrimonio-librario/)) names "l'Atlante di Andrea Bianco (1436)" among its maps. It is cited by `evidence-000051` (entry `bibliography_entry-000077`, Source `source-000023`). The record now has `repository` (the library, no shelfmark), `witness_kind: institutional` and `rights`.

There is one lead for the shelfmark, and it is *not* recorded. Claude's recollection is that the atlas is It. Z. 76 (=4783). The Marciana's list of digitised manuscripts (16 September 2026, PDF linked from its *Biblioteca digitale* page) shows that It. Z. 76 (=4783) is digitised in full and online in Internet Culturale, with 46 files. The list gives no titles, so it neither confirms nor refutes the identification. Internet Culturale is outside this session's network.

**Fra Mauro (item 4, lead).** The Marciana's *Biblioteca digitale* page links a high-resolution viewer at Factum Arte (`highres.factum-arte.org/Fra_Mauro_Map/`), which is not a IIIF manifest. The host is outside this session's network. The map's shelfmark is still unread.

**Item 3 (image terms), for the Marciana.** Its *Riproduzioni digitali su richiesta* page says that reproductions for study carry a digital watermark, and that publication needs an authorisation request. Its rules for reproduction rights are in a regulation adopted on 24 August 2023 and updated on 10 April 2024 under DM 108/2024, with Article 108 of the Codice dei beni culturali behind them (read on 1 December). The regulation itself, an attachment, was not read.

## Checked on 16 December 2026

Still refused: Gallica (Cloudflare block, 403, for both IIIF manifests), Lyon's Numelyo (503), the University of Minnesota's UMedia (Azure firewall, 403), and the ÖNB's hosts and the Archivio di Stato di Firenze (connection reset). So nothing new was read for `peutinger`, `trade-vesconte-1311`, `trade-vesconte-1321`, `trade-roselli-1466`, or the Gallica scans of `carta-pisana` and the BnF Ruscelli. The BnF catalogue answers, but has no plate-level record for the 1561 Valgrisi edition.

**Ruscelli, Tabula Europae IX (item 7): the copy changes.** The Internet Archive mirrors the David Rumsey Map Collection's copy of the 1561 Valgrisi edition plate by plate. Its item for this plate ([`dr_tabvla-evropae-ix-…-11311026`](https://archive.org/details/dr_tabvla-evropae-ix-devropa-nona-tavola-antica-to-accompany-la-geografi-11311026)), read through the Internet Archive's metadata API, gives:
- the title "Tabvla Evropae IX. D'Evropa, Nona tavola Antica.", for La geografia, "In Venetia, Appresso Vincenzo Valgrisi, M.D.LXI.";
- the collection's list number 11311.026, in image group 11311.000, and the size "19x25cm";
- coverage "Balkan Peninsul[a]";
- the terms: "Images may be downloaded and used following Creative Commons CC BY-NC-SA 3.0 license", credited to "David Rumsey Map Collection, David Rumsey Map Center, Stanford Libraries", with commercial use by request.

The author chose this copy on 16 December 2026, because the BnF scan stays unreadable here. What changed in the registry:
- `map-000003` now names the Rumsey copy: its title, `title_original`, `repository` with the list number, `dimensions` (190 × 250 mm, as the collection gives them) and the collection's image, with `reproduction_cleared: false`.
- Evidence `evidence-000167` cites the record through `bibliography_entry-000094` and Source `source-000040`, with a `pending` locator proposed by AI.
- `evidence-000050` (the BnF catalogue) stays on the record, for the edition only. The BnF copy, GE FF-9159 (1-3 RES), stays a lead for a second witness.

What was not done:
- **The image was not looked at.** The Internet Archive serves the file from a storage host outside this session's network. That the plate shows Dacia rests on its title.
- **The collection's own page** (davidrumsey.com) is outside this session's network, so its copyright page was read only as the mirror quotes it.
- **Clearance is open.** CC BY-NC-SA asks for attribution, non-commercial use and the same licence on adaptations. Whether the site can show the image under its own licence is the author's call.


## Checked on 16 December 2026, in a browser

The earlier passes used the project's page-fetch tool, which Gallica refuses. This pass used the Claude desktop app's built-in browser, a real browser, and Gallica answered. Nothing was solved for the browser: where a host showed a bot check or a CAPTCHA, the pass stopped there.

**`carta-pisana` (item 4, done; item 3, terms read).** The BnF's IIIF manifest for its scan ([`btv1b52503226n`](https://gallica.bnf.fr/iiif/ark:/12148/btv1b52503226n/manifest.json)) is cited by `evidence-000174` (entry `bibliography_entry-000096`, Source `source-000042`).
- It has two canvases. f1 (16842 × 8069 px) is the chart. f2 is the blank back of the skin. Both were looked at.
- The image service is IIIF Image API 1.1.
- Its metadata repeats the catalogue's shelfmark GE B-1118 (RES) and "1 feuille ; 48 x 103 cm". It gives "Date: 1270", which is the imprint's "[ca 1270]" without the "ca". So the date stays for the author, as before.

The record now has a second image: the holder's IIIF service for f1, credited "Source gallica.bnf.fr / Bibliothèque nationale de France". Its `reproduction_cleared` is `false`.

**Gallica's terms of use (item 3), for every Gallica image.** The manifest's own `license` link answers 404. The terms were read on Gallica's [*Conditions d'utilisation*](https://gallica.bnf.fr/accueil/fr/html/conditions-dutilisation-de-gallica) page instead. In summary:
- Most Gallica content is a digital reproduction of a public-domain work from the BnF's collections. Under the French *code des relations entre le public et l'administration* (articles L. 321-1 to L. 327-1), it counts as public information.
- **Non-commercial reuse is free and without charge**, provided the source line is kept: "Source gallica.bnf.fr / Bibliothèque nationale de France" (or "/ BnF").
- Commercial reuse is paid and licensed, though researchers are exempt from the fee for scientific and academic publications.
- There is no share-alike condition.
- Documents of BnF partners carry the partner's name in the source line and follow the partner's terms. Neither `carta-pisana` nor the BnF Ruscelli is such a document.

Whether this clears the image for the site is still the author's call. It reads as a simpler fit than CC BY-NC-SA, since there is no share-alike.

**Ruscelli, Tabula Europae IX (item 7): the BnF copy has the plate.** The BnF scan's manifest ([`btv1b550134351`](https://gallica.bnf.fr/iiif/ark:/12148/btv1b550134351/manifest.json), GE FF-9159 (1-3 RES), 728 views) foliates the plates section 1r–93r.
- View 404 is leaf 11r, the text "D'EVROPA, NONA TAVOLA ANTICA". It says the table contains "gli Iazigi Metanasti, la Dacia, le due Misie, la Tracia".
- View 405, unfoliated, is the plate engraved "EVROPAE TABVLA IX". DACIA sits between Pannonia, the Moesias and the Pontus Euxinus.

Claude looked at both views; a person has not. This is recorded on `evidence-000050` and noted on `map-000003`.

`map-000003` still names the Rumsey copy, which is the author's choice of 16 December. The BnF copy is now the readable alternative under Gallica's terms. Which copy the record should show is for the author.

**`trade-vesconte-1321` (item 2): no holder record found.**
- Lyon's Numelyo is offline. Its page says a security flaw took it down, that no fix is possible on this version, and that a rebuilt Numelyo is due at the end of 2027. Meanwhile digitised documents are listed in the library's catalogue.
- The catalogue ([catalogue.bm-lyon.fr](https://catalogue.bm-lyon.fr/)) has no record under "Vesconte" for the atlas.
- A search for "portulan manuscrit" finds **Ms 179**, "Portulan d'Europe [Manuscrit]", [Venise?], [13..] ([ark:/75584/pf0001389348](https://catalogue.bm-lyon.fr/ark:/75584/pf0001389348)). It is 23.5 × 15.5 cm, with "Quatre cartes collées dos à dos sur des planchettes", one of them the Black Sea, in a painted binding with the Cornaro arms.
- The Commons file the record shows calls its image "the seventh sheet of the atlas signed by … Pietro Vesconte". A four-chart atlas with no maker named does not match that, so Ms 179 is **not** taken to be the record's atlas.

The record is unchanged.

**Still refused:**
- The ÖNB (`data.onb.ac.at`, `onb.digital`) did not connect.
- The University of Minnesota's UMedia showed a bot check (Azure WAF).
- Internet Culturale, which would show whether It. Z. 76 (=4783) is the Bianco atlas, showed a CAPTCHA.

So `peutinger`, `trade-roselli-1466` and the Bianco shelfmark are as they were. The Archivio di Stato di Firenze and Factum Arte were not tried this pass.

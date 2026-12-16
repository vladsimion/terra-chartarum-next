# Reading worksheet: the edition register

Stage II Phase 0 (TCX-67), story TRANS-0-US2 (TCX-75). This sheet is for the reader who closes [`edition-register.md`](edition-register.md). It lists, for each of the five rows the programme cites, where the copy is, which pages to open, and which fields to confirm. The register's rule applies: a row is complete when **Copy consulted** is filled and nothing in it is *unconfirmed* or †.

**Scope.** These are the five rows the [Phase 0 gate](phase-0-gate.md) names as the minimum: the four collation witnesses (ET1986, ERT1989, HT1994 and HT2001) and HT2018. Whether the gate needs the other five rows is still the author's decision. Those rows only place older citations.

**Prepared 16 December 2026 by Claude (AI).** The copies were downloaded, and the page numbers below were found from each copy's contents page, its running heads and, for HT2001, the MEK page markers. Nobody has read the passages. A page marked "located" is where the reader starts, not a confirmed value.

## How to fill it in

1. Open the copy at the link given. Read the title page, its verso and the colophon.
2. For each field in the row's checklist, tick it if the copy agrees, or write what the copy says. Do not settle a field from a catalogue.
3. Check the three collation passages against the located pages. Correct the start and end page if they differ.
4. Copy the results into `edition-register.md`. Fill **Copy consulted** as `URL or shelfmark; date read; reader`, and remove the † or *unconfirmed* mark from every field you checked. Paste the passage pages into section C.

One reading can serve two stories. ET1986 I, pp. 107–124 (the start of Bóna's chapter) is also the sample of the scored bias-audit sheet for TCX-77.

## The three collation passages, located

PDF page numbers are the page numbers of the file, which differ from the printed pages because the plates are unnumbered. "End" is the page before the next section starts.

| Passage | ET1986 I | ERT1989 | HT1994 | HT2001 I |
|---|---|---|---|---|
| 1. The Dacian population ("Lakosság: dákok és telepesek" / "The Population: Dacians and Settlers") | pp. 80–92 (PDF 100) | pp. 46–51 (PDF 50) | pp. 44–51 (PDF 64) | pp. 101–116 (MEK `18.html`) |
| 2. The provincial population after the evacuation ("A provinciális lakosság sorsa a kiürítés után" / "The Fate of the Provincial Population after Evacuation") | pp. 99–106 (PDF 119) | pp. 56–60 (PDF 68) | pp. 56–61 (PDF 84) | pp. 122–132 (MEK `20.html`, titled "The Fate of the Population after the Withdrawal") |
| 3. Bóna's Migration-period chapter ("Daciától Erdőelvéig" / "From Dacia to Transylvania") | pp. 107–234 (PDF 127); bibliography from p. 565 | pp. 61–98 (PDF 73) | pp. 62–106 (PDF 90) | pp. 135–328 (MEK `21.html` to `56.html`) |

All of these pages are **located** (from the contents pages and running heads), not read. The contents pages already show two differences for the collation to explain:

- The chapter's period ends in 896 in ET1986 and HT2001, and in 895 in ERT1989 and HT1994.
- HT1994 translates *Erdőelve* in the chapter title as "Transylvania". HT2001 keeps "Erdőelve", and retitles passage 2.

On these two points, HT2001 follows ET1986, not HT1994.

## Row by row

### ET1986: *Erdély története* I (1986)

- **Copy:** REAL-EOD record 16528, <https://real-eod.mtak.hu/16528/>, vol. I file `507_386_I.pdf` (743 PDF pages). Vols II and III are `507_386_II.pdf` and `507_386_III.pdf` in the same record.
- **Where to look:** the title pages are PDF 5–8, the authors' list is PDF 8, and the colophon is PDF 737 (repeated on the back cover, PDF 743).
- **Confirm:**
  - [ ] Vol. I ISBN 963 05 4204 8 and set ISBN 963 05 4203 X (colophon†). 963 05 4884 4 does not appear.
  - [ ] Vol. I edited by Makkai László and Mócsy András; authors Barta, Bóna, Makkai, Mócsy, Tóth, Vékony (title pages†).
  - [ ] Bóna's chapter is pp. 107–234 and its bibliography starts on p. 565.
  - [ ] "1945 pp. in all" (catalogue figure): open the last numbered page of vols II and III to check it.

### ERT1989: *Erdély rövid története* (1989)

- **Copy:** REAL-EOD record 12462, <https://real-eod.mtak.hu/12462/>, file `AkademiaiKiado_003708.pdf` (818 PDF pages, 539 MB).
- **Where to look:** the title verso is PDF 8, and the contents are PDF 807–812.
- **Confirm:**
  - [ ] ISBN 963 05 5543 3 and "Első kiadás: 1989" (title verso†).
  - [ ] The credits: főszerkesztő Köpeczi Béla; szerkesztő Barta Gábor; Bóna, Makkai and Szász as contributing editors (title verso†).
  - [ ] The support of the Kereskedelmi Bank Rt. (title verso†). This is C2 evidence for a future bias-audit sheet.
  - [ ] Numbered pages run to 672, followed by unnumbered contents pages (†). Record the count to cite.
  - [ ] The 1993 edition listed by Moly (*unconfirmed*): mark it "not seen" unless a copy turns up.

### HT1994: *History of Transylvania* (1994)

- **Copy:** REAL-EOD record 9581, <https://real-eod.mtak.hu/9581/>, file `696_594.pdf` (962 PDF pages). A borrowable copy is on the Internet Archive as `historyoftransyl0000unse_x4h2`.
- **Where to look:** the title verso is PDF 8, the contents are PDF 9–12, and the index ends at about PDF 958.
- **Confirm:**
  - [ ] ISBN 963 05 6703 2 (title verso†).
  - [ ] "The English version of the original Hungarian *Erdély rövid története*" (title verso†).
  - [ ] General editor Köpeczi; editors Barta, Bóna, Makkai and Szász; translated by Adrienne Chambers-Makkai et al.
  - [ ] The index ends on p. 805 (†).

### HT2001: *History of Transylvania* I–III (2001–02)

- **Copy:** MEK 03407, <https://mek.oszk.hu/03400/03407/html/index.htm>. Vol. I starts at `1.html`, vol. II at `164.html` and vol. III at `342.html`. MEK is an HTML edition with page markers (`page1-135` is vol. I, p. 135), not a scan, so cite it as "MEK 03407, HTML" in Copy consulted. Check the page numbers against HathiTrust 003707700 or a print copy if a page citation is ever disputed.
- **Where to look:** the front matter of each volume is at its first file.
- **Confirm:**
  - [ ] Vol. I: ISBN 0-88033-479-7; East European Monographs 581 (DLXXXI); Atlantic Studies on Society in Change 106; 2001; grants from the Soros Foundation (vol. I front matter, read again 16 Dec 2026 when this sheet was prepared; still †).
  - [ ] Vols II and III: ISBNs 0-88033-491-6 and 0-88033-497-5, series numbers 593 and 599 and 107 and 108, and the year 2002 (†).
  - [ ] Vol. II edited by Makkai László and Szász Zoltán (†).
  - [ ] Vol. I page count, given as xvi + 890 in a review record.

### HT2018: *The History of Transylvania*, 2nd English edition (2018)

- **Copy:** none online. Leads: Ulster University library, the ICR page "The History of Transylvania, vol. I–III", and Cărturești (listed, unavailable). No UK stockist is known, so order by the set ISBN or by inter-library loan.
- **Confirm, from the copy in hand:**
  - [ ] Set ISBN 978-606-8694-75-7, vol. I 978-606-8694-76-4 and vol. III 978-606-8694-78-8. One web listing gives …78-8 as the set: settle it.
  - [ ] Vol. II ISBN (not yet known).
  - [ ] Page counts: I 388, II 448, III 743 or 744.
  - [ ] Translators Bogdan Aldea and Richard Proctor; editors Pop, Nägler and Magyari.
- HT2018 is not a collation witness. It does not unblock the IT2003 test sheet for TCX-77, which needs a copy of IT2003 itself.

## Reading record

Fill one line per copy read. These lines become the **Copy consulted** cells.

| Siglum | Copy (URL or shelfmark) | Date read | Reader | Fields confirmed | Fields corrected |
|---|---|---|---|---|---|
| ET1986 | | | | | |
| ERT1989 | | | | | |
| HT1994 | | | | | |
| HT2001 | | | | | |
| HT2018 | | | | | |

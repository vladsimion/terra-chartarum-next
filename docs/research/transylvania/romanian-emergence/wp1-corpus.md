# WP1 corpus: the module's sources, recorded and tiered

TCX-111 (epic TCX-87). The work package is defined in the plan (`romanian-emergence-review-and-plan.md`, §6–7). **Started before the Phase 0 gate by the author's exception of 9 December 2026:** WP1 makes records only, and nothing is graded against Q1 until the Phase 1 thresholds are fixed.

**Rules.**
- Every bibliographic fact comes from a catalogue record or a title page that was read, never from memory.
- Every locator stays `pending` until a person reads it (Principle VI).
- `evidence_tier` (A–G) is the editor's to assign (ADR 0027 §3). This file proposes none, and the Sources minted here carry none.
- A tier-G Source needs a bias-audit sheet before a research essay that cites it reaches Draft (ADR 0027 §4).

## Status by source (9 December 2026)

| Plan §7 source | Registry record | Copy or lead | Still to do |
|---|---|---|---|
| **Primary sources** | | | |
| Ptolemy, *Geography* III.8 | `bibliography_entry-000035` (existing) | — | Source and tier |
| Tabula Peutingeriana | `bibliography_entry-000036` (existing) | — | Source and tier |
| Theophylact Simocatta (587 episode) | `bibliography_entry-000065`, `source-000012` | ed. de Boor, Teubner 1887; Internet Archive `bub_gb_vvg9FyTe_OgC` | tier; the passage's locator |
| Theophanes (587 episode) | `bibliography_entry-000066`, `source-000013` | ed. de Boor, Teubner; Internet Archive `bub_gb_QlPPAAAAMAAJ`, both volumes in one item (the record gives 1883 only) | the date of vol. 2, from its title page; tier; locator |
| Kekaumenos, *Strategikon* | `bibliography_entry-000067`, `source-000014` | the 1896 edition; Internet Archive item whose record names no editor, publisher or place | editor, publisher and place, from the title page; tier; locator |
| Anonymus, *Gesta Hungarorum* | none | Two Internet Archive leads, neither minted. `anonymibelaeregi00pous` (Endlicher's edition, Vienna 1827) has a record that gives Italian as the language of a Latin text. `rerumhungaricar00endlgoog` (Endlicher, *Rerum Hungaricarum monumenta Arpadiana*, 1849) has a record that does not say it holds the *Gesta*. | the author picks the edition (a modern critical edition may be preferable, read with Madgearu) |
| Neacșu's letter (1521) | none | not searched | an edition; whether it belongs to WP4 at all is the author's call (TCX-112) |
| **Historical maps** | | | |
| Ortelius, *Parergon*, Dacia / Moesia | `bibliography_entry-000040` (existing) | — | the Van den Broecke number; Source and tier |
| Honterus, *Chorographia Transylvaniae* (1532) | `bibliography_entry-000039` (existing) | — | Source and tier |
| Lazius | none | not searched | which map, and an edition |
| **Reference works** | | | |
| Maiden et al., *The Oxford History of Romanian Morphology* (2021) | none | catalogue not reachable (below) | record; read the introduction (backlog question 1) |
| Polomé, *CAH* III.1 (1982), ch. 20e | none | catalogue not reachable | record; read the chapter (backlog question 2) |
| Friedman & Joseph, *The Balkan Languages* (2025, open access) | none | `www.cambridge.org` not reachable | record and the open-access copy; ch. 1–2 |
| Rosetti, *Istoria limbii române* | none | catalogue not reachable | which edition |
| Sala, *De la latină la română* | none | catalogue not reachable | record |
| **Specialised studies** | | | |
| Ungureanu, *Analele Banatului* XXVII (2019) 349–362 | none | WP5 rater `R-UNG`; the author's copy (WP5 README) | record from the copy |
| Ungureanu, "Cuvinte de substrat? Da. Cuvinte dacice? Nu" | none | not searched | where it was published |
| Russu, *Etnogeneza românilor* (1981) | none | WP5 rater `R-RUS81`; the author's copy | record from the copy's title page |
| Brâncuș, *Vocabularul autohton al limbii române* (1983) | none | WP5 rater `R-BRA`; the author's copy | record from the copy's title page |
| Boerescu, *Elementele de substrat* | none | WP5 rater `R-BOE` | record |
| Rösler (1871) | `bibliography_entry-000063`, `source-000010` | *Romänische Studien*, Leipzig: Duncker & Humblot; Internet Archive `romnischestudie00roesgoog` | tier |
| Xenopol (1884) | none | Two Internet Archive leads. The Romanian *Teoria lui Rösler* item is a chapter upload whose record has no date or publisher. The French *Une énigme historique: les Roumains au moyen-âge* (Paris: E. Leroux, 1885; `unenigmehistor00xeno`) is well described. | the author picks: the 1884 Romanian original from a described copy, or the 1885 French |
| Köpeczi (ed.), *History of Transylvania* (1986) | none | the edition register: ET1986, HT1994, HT2001 (`../edition-register.md`) | entries cite the register's sigla; wait for TCX-75 |
| Pop & Nägler (eds.), *The History of Transylvania* | none | the edition register: IT2003, HT2018 | as above |
| Du Nay, *The Origins of the Rumanians* | none | catalogue not reachable | record |
| Madgearu on Anonymus | none | not searched | which work |
| Boia, *History and Myth in Romanian Consciousness* | none | catalogue not reachable | record |
| **Added from the WP6 sequence** | | | |
| Sulzer, *Geschichte des transalpinischen Daciens* (1781–1782) | `bibliography_entry-000064`, `source-000011` | Wien: Rudolph Gräffer, 3 vols; Internet Archive `geschichtedestr01sulzgoog` (vol. 1) and `10787119bsb` (vol. 3, BSB) | tier |
| **Digital resources** | | | |
| CEEOL; analelebanatului.ro; dexonline (etymology field only, tier D in the plan) | none | — | entries in the `digital_resources` section, if the essay cites them |

## Backlog questions (plan §7)

1. Does Maiden's introduction say that the cradle of Romanian cannot be recovered? Not yet read.
2. Where does Polomé stand on Dacian versus Thracian? Not yet read.

Both need a copy of the work. The acceptance on TCX-111 asks for verified locators.

## What blocked the catalogue reading (9 December 2026)

- The page-fetch tool could not reach `www.cambridge.org`, `openlibrary.org`, `www.worldcat.org` or `search.worldcat.org`: each failed to resolve.
- `www.loc.gov` timed out, then answered 503.
- The Internet Archive answered every request, so the public-domain works above were recorded from its metadata.

The modern works need one of the following: those catalogues becoming reachable, the author's copies (title page and verso), or a reference manager export through `registry import-bib`.

# Codebook — WP5 substrate consensus register

Canonical plan: `wp5-substrate-consensus-register.md` (Terra Chartarum project). This file is the working copy for coding. If the two differ, the project doc wins and this file is updated.

## What one row is

One row of `data/verdict.csv` is **one source's verdict on one word**. You code what the source says, not what you think is right.

## `primary`: the source's main verdict

| Code | Use when the source… |
|---|---|
| `SUB-DAC` | names Dacian, Thracian or Daco-Moesian as the origin |
| `SUB-PRE` | says autochthonous / pre-Roman / substrate **without** naming a language |
| `LAT` | gives a Latin etymon |
| `SLV` | gives a Slavic etymon |
| `ALB` | says Romanian **borrowed** it from Albanian |
| `GRK` | gives a Greek etymon |
| `HUN` | gives a Hungarian etymon |
| `OTH` | gives another named origin (Celtic, Alpine, Germanic, Turkic…); say which in `notes` |
| `UNK` | discusses the word but leaves the origin unknown or rejects every proposal |
| `NT` | **does not discuss the word at all.** Analysed as missing, never as "not substrate" |
| *(blank)* | not coded yet |

## `alternatives`

Other origins the source mentions as possible, as codes separated by `;` (e.g. `LAT;OTH`). Leave blank if none.

## `hedge`: how firmly the source commits to `primary`

| Value | Meaning | Typical wording |
|---|---|---|
| 3 | asserted | "este", "is", "element de substrat" with no qualifier |
| 2 | probable | "probabil", "probably", "likely" |
| 1 | possible / tentative | "poate", "perhaps", "?", "possibly" |
| 0 | mentioned without commitment | lists the word, takes no position |

Leave `hedge` blank when `primary` is `NT`.

## Rules

1. Code the **primary** verdict as stated. "Probably Dacian, perhaps Latin *x*" → `primary=SUB-DAC`, `alternatives=LAT`, `hedge=2`.
2. `SUB-DAC` needs the language **named**. "Autohton" alone is `SUB-PRE`.
3. If the source quotes others and then gives its own view, code its own view. If it only reports others' views, code `UNK` with `hedge=0` and say so in `notes`.
4. If the source repeats another author without argument, code the verdict **and** add a row to `genealogy.csv`.
5. Every coded verdict carries a `locator` (page, or "s.v." for dictionaries) and a `coder`.
6. A short excerpt (under 15 words) may go in `notes` for adjudication; keep it private.
7. **The `locator_hint` column was found by search, not by reading.** Treat it as a place to start. Write your own `locator` once you have read the page.
8. An LLM may help locate passages. It never assigns a code (Principle VI).

## Locator status

- `pending` until you have read the page yourself.
- `verified` needs `verified_by`, `verified_on` (YYYY-MM-DD), `consulted_copy` (edition + file or shelfmark) and the `locator`.

## Lemma attributes (`data/lemma.csv`)

- `alb_cognate`: `yes` / `no` / `disputed`, with `alb_ref` (Orel or Demiraj, s.v.).
- `semantic_field`: `pastoral` · `flora` · `fauna` · `body` · `household` · `landscape` · `other`.
- `first_attestation`: EDTF date (ADR 0006), with its source in `notes`.
- `variety_forms`: Aromanian / Megleno-Romanian / Istro-Romanian forms, with source.

## Second coder (`data/coder_check.csv`)

A stratified 20% sample, coded blind. Target α ≥ 0.80 between coders before any result is reported. Here `NT` counts as a value: whether a source treats the word is itself a coding decision. `Rscript R/agreement.R data` reports it.

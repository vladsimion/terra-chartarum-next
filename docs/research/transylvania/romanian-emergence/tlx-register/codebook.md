# Codebook — T-LX lexical test

Canonical plan: `../tlx-lexical-test.md`. This file is the working copy for classing. If the two differ, the plan wins and this file is updated.

## What one row is

One row of `data/item.csv` is **one Romanian root that Orel cites beside an Albanian word**. Derivatives go in `derivatives` (separated by `;`) and are not counted.

## Before you class anything

Write the threshold line into `../../hypotheses.md` (plan §5):

```
T-LX long-contact threshold: <share between 0 and 1> (fixed <YYYY-MM-DD> by <name>)
```

`Rscript R/validate.R data` fails every classed row while that line is missing, and every row whose `classed_on` is earlier than its date.

## `included`: is the root in the inventory?

| Value | Use when |
|---|---|
| `yes` | Orel connects the Romanian and Albanian words and derives neither from Latin nor from a language both borrowed from |
| `no` | otherwise; give `exclusion_reason` |
| *(blank)* | not decided yet |

`exclusion_reason`: `latin` (Orel derives both from Latin) · `third_language` (both from Slavic, Greek, Turkish, Hungarian or another shared donor; say which in `notes`) · `not_connected` (Orel cites the Romanian word but does not connect it with the Albanian one).

## `contact_class`: does the pair need contact?

| Code | Use when |
|---|---|
| `contact` | the form shows a sound change or a morphology of **one** language only, so the word passed from one language to the other. Name it in `basis` |
| `common` | parallel inheritance from a shared (Paleo-Balkan) substrate explains the pair as well as contact does |
| `undecided` | neither can be preferred |
| *(blank)* | not classed yet |

`basis` is required for `contact`: the change or the morphology that decides it, for example "Alb. *sh* < \**s*, a change Romanian inherited words do not show". It is optional for the other two.

Class what **you** judge. Orel's own view goes in `orel_view`, separately.

## `orel_view`: what Orel says

`alb_to_rom` (Romanian took it from Albanian) · `rom_to_alb` (Albanian took it from Romanian) · `common` (both inherited it) · `unstated` (he does not say).

## `semantic_field`

WP5's seven: `pastoral` · `flora` · `fauna` · `body` · `household` · `landscape` · `other`. For a root that is one of WP5's 40 words (`lemma_id` set), use the same field as WP5's `lemma.csv`. The pastoral / other split of T-LX is `pastoral` against the other six.

## `brancus`: the second check

`listed` (Brâncuș treats it as autochthonous with an Albanian parallel) · `other` (he gives another origin) · `not_treated`. `listed` and `other` need `brancus_page`.

## Every classed row carries

`semantic_field`, `orel_view`, `brancus`, `classed_by` and `classed_on` (YYYY-MM-DD).

## Locators

- `orel_locator`: "s.v. *Albanian headword*, p. *n*", written once you have read the entry.
- `locator_status`: `pending` until you have read it; `verified` needs `verified_by`, `verified_on` (YYYY-MM-DD) and `consulted_copy` (edition and file or shelfmark).
- `orel_hint` and `orel_pdf_page` were found by a script, not by reading. Treat them as places to start.

An LLM may help find passages. It never includes, excludes or classes a root (Principle VI).

## The re-class (`data/reclass.csv`)

`Rscript R/reclass.R draw data <seed>` writes 20% of the classed roots, without their classes. Re-class them no earlier than 14 days after `classed_on`, in `contact_class`, `reclassed_by` and `reclassed_on`, without looking at `item.csv`. Then `Rscript R/reclass.R report data`.

## The count

`Rscript R/validate.R data analysis` must pass first: every inclusion decided, every included root classed, the re-class done. `Rscript R/share.R data` then runs it and refuses otherwise.

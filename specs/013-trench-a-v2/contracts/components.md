# Contract: components touched by Trench A v2

| Component | Props | Renders | Accessibility | No-JS |
|---|---|---|---|---|
| `SilenceCause` (new, shared) | `state` (one of `SILENCE_STATE_VALUES`) | an inline label with the GLOSSARY wording (e.g. "not surveyed"), as `<span class="silence-cause">` with a `title`-free visible text | plain text; no colour-only meaning | static |
| `SectionRadar` (changed) | unchanged | value table on 0–5 (halves as `.5`), never `%`; radar geometry unchanged | table caption states "scored 0–5" | static |
| Scale anchors (MDX tables) | — | columns `0 · 2.5 · 5` for every Reading and Seal | table headers | static |
| Trench core sample (MDX/SVG) | — | 1916–1989 drawn as a band from 11.0 to 3.7 cm, labelled with its span | band label in text, not colour alone | static |

Invalid `state` fails the build (Zod enum at component level, plus `silence-cause.test.ts`).

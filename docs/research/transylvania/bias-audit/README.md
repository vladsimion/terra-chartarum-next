# Bias-audit score sheets

The rubric is in `FRAMEWORK.md` ("Bias audit"). Each sheet scores one unit, a chapter or a section on one period, of one edition from `../edition-register.md`. Sheets are paired by the comparative control rule: the same period, scored by the same rule, in the same week.

| Sheet | Text | Period | Status |
|---|---|---|---|
| [test-et1986-271-900.md](test-et1986-271-900.md) | ET1986 vol. I, Bóna's Migration-period chapter | 271 to the Hungarian conquest | **Scored by the author, 24 Nov 2026** (drafted by AI): C1 1, C2 0, C3 2; P1 1, P2 1, P3 2, P4 2. Not used until its pair is scored. |
| [test-it2003-271-900.md](test-it2003-271-900.md) | IT2003 vol. I, the chapter or chapters on the same period | 271 to the Hungarian conquest | **Not scored**: no full online copy found (the Mureș PDF is an excerpt from 900 on) |
| [wp6-roesler-1871-iii.md](wp6-roesler-1871-iii.md) | Rösler, *Romänische Studien* (1871), ch. III | 3rd–13th c. (sample to c. 1000) | **Drafted by AI, 15 Dec 2026; not scored.** Notes attached by their markers and 14 of 19 candidate citations followed online by AI, 16 Dec 2026. Proposed: C1 0–1, C2 0, C3 1–2; P1 1, P2 2–3, P3 2, P4 2. Pair: Xenopol 1885. |
| [wp6-xenopol-1885-ii.md](wp6-xenopol-1885-ii.md) | Xenopol, *Une énigme historique* (1885), ch. II | the evacuation of Dacia | **Drafted by AI, 15 Dec 2026; not scored.** Notes attached by their markers and 14 of 22 candidate citations followed online by AI, 16 Dec 2026. Proposed: C1 1, C2 0, C3 2; P1 1, P2 1–2, P3 2, P4 2. On the French edition, not the 1884 original the registry records. Pair: Rösler 1871. |
| [wp6-sulzer-1781-ii-1.md](wp6-sulzer-1781-ii-1.md) | Sulzer, *Geschichte des transalpinischen Daciens* II (1781), on the origin of the Vlachs | origin of the Vlachs | **Drafted by AI, 15 Dec 2026; not scored.** Proposed: C1 1, C2 0, C3 1; P3 2, P4 2. Pair: Maior 1812. |
| [wp6-maior-1812-x.md](wp6-maior-1812-x.md) | Maior, *Istoria pentru începutul românilor în Dachia* (1812), ch. X, the reply to Sulzer | origin of the Vlachs | **Drafted by AI, 15 Dec 2026; not scored.** Proposed: C1 1, C2 0, C3 2; P3 1–2, P4 0–1. Sample from an AI transcription (`texts/maior-1812-x.tsv`), not yet checked. Not in the registry. Pair: Sulzer 1781. |

These two are the rubric's test scorings (TCX-77). The period is the one the programme's first question turns on, and the one the four-witness collation also reads. Scoring both will show whether the rubric separates practice from provenance, before it is used on anything else.

The ET1986 draft found that P1 and P2 cannot score a text that cites by section bibliography rather than by claim. The author amended the rubric accordingly and approved it on 24 November 2026 (`FRAMEWORK.md`, "Bias audit").

The `wp6-*` sheets are WP6 (TCX-115), drafted before the Phase 0 gate by the author's exception of 15 December 2026 (plan §6, "Sequencing"). P1 and P2 are left unscored on each, because none of the candidate citations has been followed, except on the Rösler and Xenopol sheets, where 14 of 19 and 14 of 22 were followed on 16 December 2026. `tools/sample_claims.py` reproduces the Rösler, Xenopol and Sulzer samples from the Internet Archive OCR. Maior's chapter has no usable OCR, so its sample is drawn from a committed transcription, `texts/maior-1812-x.tsv`. On 15 December 2026 the author amended the sampling rule: a unit of fewer than 300 sentences takes every n-th sentence, where n is the sentence count divided by 30, rounded down (`FRAMEWORK.md`). Xenopol and Sulzer were redrawn at steps 6 and 9.

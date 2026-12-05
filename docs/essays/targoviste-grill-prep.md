# Grill prep: TCX-84, the Târgoviște essay

Prepared 5 December 2026 for the TCX-84 grill. It is a working note: once the grill's answers are in `docs/essays/targoviste.md` and `essay-000002`, this file can go.

## Where the essay stands

- **Record:** `content/essay/essay-000002.yaml`, *Târgoviște: seat, press and frontier*. It is at Corpus and held, with tier `research_essay` (confirmed 29 November 2026). Its corpus is `map-000001` (Mercator 1589), and its primary room is City.
- **One-page spec:** `docs/essays/targoviste.md`. It holds the question, the draft thesis and what would weaken it, the rooms, two planned interactions (`seats-timeline`, `dealu-walk`) and the scope rules.
- **Acceptance (TCX-84):** the essay reaches **Outline** on `main` with `gate` green. Stages are never skipped, so it passes **Research** first.

### What the next two stages check

| Stage | Rule | What `essay-000002` still needs |
|---|---|---|
| Research | `ESSAY-RESEARCH` | `evidence[]` (none yet), each with a locator; `open_questions` (present) |
| Research | `ESSAY-HYPOTHESES` | at least two `hypotheses`, each `{statement, weakened_by}` (a research essay reaching Research after 2026-11-29) |
| Research | `ESSAY-KEY-CLAIMS` | optional for a research essay; any key claim must be cited |
| Outline | `ESSAY-OUTLINE` | `thesis` (not on the record yet; a draft is in the spec) |
| Outline | `ESSAY-INTERACTION` | each declared interaction needs `question`, `interpretation` and at least one Evidence ID that resolves |
| From the claim's `ready_for_build` | `DIM-MISSING` | every claim a research essay cites carries `analytical_dimensions` (16–20 and 25 already do) |

### Evidence already in the registry

All of these records are held, and every locator is still `pending`.

| Evidence | Claim | Layer (see Q4) |
|---|---|---|
| 16 | The 1508 Liturghier is dated 10 Nov 1508 by its epilogue | evidence |
| 17 | It was printed at Dealu Monastery (`attributed`, `probable`) | evidence |
| 18 | Macarie is named as printer by the epilogue | evidence |
| 19, 20 | Ljubavić printed at Târgoviște in 1545 and 1547 (`probable`; colophons unread) | evidence |
| 25 | The Library of Congress describes Mercator's 1589 sheet | (about the map) |

Nothing yet supports the seat itself. The princely seats layer (`layer-000002`) holds Târgoviște only as an **envelope** (1400–1714, confidence `low`, "intervals pending (TCX-85)"), with no charter cited. The corridor layer (`layer-000001`) draws Brașov–Târgoviște–Brăila as an editorial line. Dealu (`place-000001`) has no location.

### New this session: Mercator's sheet names Târgoviște as the seat

Read from the IIIF image (region `2950,1780,700,450` at full size, 6968 × 5423 px), the label next to a town vignette with towers reads:

> **Targouisco vel Teruis sedes Vaiuode**

That is, "Târgoviște, or Tervis, seat of the voivode". Bucharest appears nearby as *Bucheresch* with a plain town circle, and Rebnick (Râmnic) has a vignette of its own. The reading is mine and needs checking by a person: the second form may be *Teruis* or *Ternis*, and *Vaiuode* is a Latinised *voievod*.

This answers one open question on both records (`map-000001` coverage, and the essay's "Does Mercator's 1589 sheet name Târgoviște?"). It also gives the essay its first **contemporary representation**: a western map of 1589 calls Târgoviște the voivode's *seat*, not a capital. This matches the thesis's wording. It is not yet written to any record: if the grill accepts it, it becomes an Evidence record on `map-000001` with that locator and `proposed_by: ai`.

## Questions for the grill

Each question comes with a recommendation; Vlad decides.

**Q1. Opening: the walk up to Dealu, the 1508 epilogue, or Mercator's label?**
Recommended: **Mercator's label**, or the epilogue if Vlad prefers a primary text. The Dealu walk is the weakest choice for now: Dealu has no located record, and the walk has no evidence gathered. The label states the essay's distinction (seat, not capital) in a source of 1589, and it is already in the corpus with a rights state. The walk could still close the essay once Dealu is located.

**Q2. The working title, "seat, press and frontier": keep it?**
Recommended: keep it until Draft. Each word maps to one section (Q6). The open question can stay on the record until then.

**Q3. Which two or more hypotheses go on the record?**
These are proposed from the spec's thesis and its "weakened if" conditions:
- **H1 (seat):** Târgoviște was the prince's seat by residence, not a capital with institutions independent of the court. *Weakened by:* permanent offices or archives at Târgoviște that kept working while the prince was resident elsewhere, before Bucharest's rise.
- **H2 (capital):** Târgoviște functioned as a fixed capital from the 15th century, and the later "old capital" image largely reflects that. *Weakened by:* residence intervals (TCX-85) showing the court regularly away from Târgoviște, and no institutions independent of the court.
- **H3 (frontier), optional:** Târgoviște's ties across the Carpathians (press, Brașov trade) were stronger than those of Argeș or Bucharest. *Weakened by:* comparable or stronger Brașov ties from the other seats in the same period.

H1 and H2 compete directly, which is what `ESSAY-HYPOTHESES` asks for.

**Q4. How are the three layers (evidence, contemporary representation, later myth) recorded?**
Recommended: **use the existing analytical dimensions, with no new field.** Evidence claims carry empirical dimensions (`historical`, `geographical`, `political`). Representation claims, such as Mercator's label, carry `historiographical` (or `geographical` plus `methodological` for the map). Myth claims, such as "the old capital" in 19th- and 20th-century usage, carry `mythological` and `historiographical`. The body then says which layer a claim is in. The alternative, an `essay_layer` field on Evidence, would need an ADR and would duplicate the dimensions. If Vlad wants the label to be checkable, that is the case for a field, and the grill should record the decision.

**Q5. What evidence enters at Research, and is Research blocked on TCX-85?**
Recommended: Research needs only Evidence with locators, and pending locators are allowed (only `LOC-SECURE-PENDING` stops a `secure` claim). The candidate set is:
- 16–20 from spec 012 (the press);
- the Mercator label (new, Q1);
- one claim for the seat. The 1459 Bucharest charter of Vlad III, already in the programme's corrected list, can be minted now as `pending`. A Târgoviște residence claim needs at least one charter from TCX-85.

So Research is **not blocked** if Vlad accepts one pending seat claim. Outline's `seats-timeline` interaction still needs TCX-85 (Q7).

**Q6. What structure goes into the Outline?**
A sketch for Vlad to cut:
1. *Opening:* the label on Mercator's sheet (Q1).
2. *Seat:* residence and the alternation with Argeș and Bucharest (`seats-timeline`; H1 against H2).
3. *Press:* Dealu 1508, Ljubavić 1545 and 1547, and Coresi's first Târgoviște work (spec 012). Production place against holding place, per ADR 0021.
4. *Frontier:* the Brașov corridor and the Danube road (`layer-000001`). Rulers get at most one comparative passage here (Vlad III and Stephen the Great), or none.
5. *After the seat:* how "the old capital" was made in the 19th and 20th centuries (the myth layer), stopping where the Stage II essay "Between Three Empires" (1700–1850) begins. See Q9.

**Q7. Which interactions are declared at Outline?**
`ESSAY-INTERACTION` applies from Outline, and each declaration needs Evidence that resolves. Recommended:
- **`seats-timeline`:** declare it only once TCX-85 gives Târgoviște at least one charter-backed interval. Until then, either leave it undeclared or let Outline wait for TCX-85's Wallachian slice, as the spec's dependency already says.
- **`dealu-walk`:** do not declare it at Outline. It has no evidence, and Dealu is not located. Revisit it at Draft or drop it.

The decision for Vlad is whether TCX-84's Outline waits for TCX-85, or reaches Outline with no interactions and adds `seats-timeline` later.

**Q8. Which map is the figure?**
Recommended: **Mercator 1589** (`map-000001`). It names the seat (above), is in the corpus, and its rights state is "no known restrictions". `reproduction_cleared` is still `false`, and it must be cleared before Publish (`RIGHTS-CLEARED`), not before Outline. The Cantacuzino map (1700) stays a candidate with no record: the Library of Congress has no copy, and Commons refused the request on 23 November 2026.

**Q9. Where does the essay stop in time?**
The seat envelope ends in 1714, and "Between Three Empires" covers 1700–1850, but the myth layer is 19th- and 20th-century material. Recommended: the essay's history stops at the loss of the seat. Its last section treats the later image only as reception, citing the later texts as `historiographical` sources. The comparative history of 1700–1850 stays in the Stage II essay.

**Q10. Is Rovine in scope?**
Recommended: at most a sentence, marked **disputed**, as the scope rules require. It is a battle of uncertain site and date, not a Târgoviște question. Leaving it out avoids an Evidence record whose only use is to be disputed.

**Q11. Is the tier still `research_essay`?**
This is only a check, since the tier was confirmed on 29 November 2026. The full apparatus applies, including `DIM-MISSING` on every cited claim and the bias audit at Draft for tier-G sources. If the essay proves thinner than planned, Vlad can lower it to `essay`, with key claims and lighter checks. No change is recommended.

## What follows the grill

These are mechanical once the answers are in:
1. Mint the Mercator-label Evidence record, and the seat claim from Q5 if accepted.
2. Write `evidence`, `hypotheses` and `open_questions` (resolved ones removed) to `essay-000002`, and update `docs/essays/targoviste.md`.
3. Run `npm run registry -- promote tc:tc:essay:essay-000002 Research --by "Vlad Simion" --check`. The promotion itself is Vlad's to run.
4. Then the thesis, structure and interactions, and the Outline check, timed against TCX-85 (Q7).
5. Add a TCX-84 comment and the Build Log row.

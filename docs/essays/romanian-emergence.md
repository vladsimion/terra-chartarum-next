# Essay: The emergence of Romanian and the Dacian question

**Essay record**: `content/essay/essay-000004.yaml` (at Concept, held; minted 15 December 2026)

**Jira**: TCX-116 (WP7 of the Romanian-emergence module, epic TCX-94)

**Kind**: article

**Legacy URL**: none

This is a one-page essay spec (CLAUDE.md, "Essays"). The module was grilled on 28 November 2026 (TCX-95; ADR 0024) and has no spec of its own. Its plan is `docs/research/transylvania/romanian-emergence/romanian-emergence-review-and-plan.md` (§4–6), and the essay is its work package WP7. It comes first in the Stage II reading order, before the Köpeczi critique (Vlad, 28 November 2026).

**Before the Phase 0 gate.** The record was minted before the gate passed, by the author's exception of 15 December 2026, on the same terms as WP1–WP5: it is held at Concept, and nothing is outlined, drafted or graded. The essay grades claims against Q1, so it can leave Research only once the Phase 1 thresholds are fixed.

The essay's parts come from other work packages, and none is built here:
- the cartographic spine, "Dacia" as a moving name (WP2, TCX-114, `layer-000006`);
- river-name forms (WP3, TCX-113, ADR 0031);
- Vlach mentions, 6th–13th centuries (WP4, TCX-112, ADR 0030);
- the substrate consensus register (WP5, TCX-96) and the T-LX lexical test (TCX-97);
- the historiography sequence with its bias audits (WP6, TCX-115).

## Question and thesis

- **Question** (Concept, on the record): How have maps, names and texts been used, from Ptolemy to Köpeczi, to place the emergence of Romanian in space, and what does the surviving evidence actually allow us to locate?
- **Thesis** (Outline): not yet written. It must be falsifiable against Q1 (`docs/research/transylvania/hypotheses.md`, H1.1–H1.5 and H1.0). It waits for WP2–WP6 and for the Phase 1 thresholds.
- **Hypotheses:** Q1's, and no set of the essay's own (TCX-95 grill; Principle V). From Research, a key claim rated `possible` or lower carries at least two hypotheses (ADR 0028).

## Structure (proposed for Outline)

The order follows `wp5-essay-integration-concept.md` §4: what the evidence shows comes first (sections 1–3, mappable), then what the words can tell us, then how historians have used it.

1. **"Dacia" as a moving name** (WP2): from Ptolemy III.8 to Lazius in the 1570 *Theatrum*, one stage per feature, and a stage with no named basis listed, not drawn.
2. **Place-names and river names** (WP3): the forms of the Mureș, Olt, Criș, Timiș and Someș, and each scholar's transmission path, cited and none adopted.
3. **Vlach mentions, 6th–13th centuries** (WP4): narrative sources from both banks, each with its reported and composition dates. The "dark millennium" (c. 271–c. 1000) is read here, as the typed absence the layer states.
4. **What the words can tell us** (WP5, T-LX): one of the three outcome versions (A, B or C), chosen after the pilot. This is the one body of evidence that cannot be mapped.
5. **How historians have used it** (WP6): Sulzer → Rösler → Xenopol → the Transylvanian School → Köpeczi 1986 → Pop–Nägler → Boia, each with its bias audit. The section ends at the threshold of the Köpeczi critique, which is its own essay.

## Scope rules (from the plan)

- **Arguments and evidence classes, not etymologies.** The essay proposes no etymology and settles no linguistic question (plan §4, risks). It relies on tier A–C linguistic sources.
- **Map only what is spatial:** names, mentions, provinces and the name "Dacia" over time. The lexicon stays a register, not a layer.
- **Symmetry:** one test is applied to both traditions, and the cautious middle position gets no default advantage. Presence, sovereignty and identity are kept apart.
- **No argument from silence:** an absence of documented migration is not evidence (TCX-95 grill).
- **Two kinds of citation** (ADR 0024): a computed result cites the released Dataset at its version; a statement about one word or one source cites an Evidence record with its page.
- **Every citation names its edition and page** (`edition-register.md`).

## Rooms

- **Primary**: Border (how names and maps have been used to place a people and legitimise a claim). Proposed; the author confirms it.
- **Secondary** (up to two): Map (the moving name, WP2); Earth (the rivers, WP3).

## Maps and rights

No map is in the corpus yet: choosing it is the author's step into Corpus (`ESSAY-CORPUS`). The candidates are the WP2 witnesses. Records exist for four of them:

| Map record | Shown or source-only | Rights state | Blocking? |
|---|---|---|---|
| `tc:tc:map:ptolemy` (Ptolemy, *Geographia*), released | candidate | Public domain (Wikimedia Commons) | No |
| `tc:tc:map:map-000003` (Ptolemy, *Tabula Europae IX*, Ruscelli 1561, David Rumsey Map Collection copy), held | candidate | Public domain; image CC BY-NC-SA 3.0, not cleared | No |
| `tc:tc:map:peutinger` (*Tabula Peutingeriana*), released | candidate | Public domain (ÖNB via Commons) | No |
| `tc:tc:map:ortelius` (*Theatrum*, 1595), released | candidate, for the Parergon's three Dacias | Public domain (BnF via Commons) | No |

Lazius's Hungary in the 1570 *Theatrum* (David Rumsey Map Collection, CC BY-NC-SA 3.0) has a Source (`source-000030`) but no map record. Whether these records show the same copies WP2 read is to be checked before Corpus.

## Interactions

None declared at Concept. Candidates, each declared only once its evidence exists, and before Draft:

| Interaction id | Component | Question it answers | Evidence |
|---|---|---|---|
| dacia-name-stages | Atlas layer view (`layer-000006`) | Where did each age put "Dacia"? | WP2 features and Evidence; only features with a named basis are drawn |
| substrate-word-card | (static card and a "look closer" heatmap, not colour-only) | What does each source say about one word? | WP5 Dataset, at its released version |

If either needs a component that does not exist yet, that part gets its own spec.

## Port or rewrite

- [ ] Faithful port of the legacy text
- [x] Rewrite: there is no legacy essay on this question. It is a new essay.

## Acceptance (what "Done" means for this essay)

From TCX-116: the essay spec is written; the essay reaches Review with both reviewers (Romanian and Hungarian) assigned; `ESSAY-*` rules pass at its tier.

- [ ] **Target stage**: Build (Review), with both reviewers assigned
- [ ] Every stage's entry conditions are met (`npm run registry -- promote tc:tc:essay:essay-000004 <stage> --by <person> --check`). *Concept: met on minting, 15 December 2026.*
- [ ] No held entity leaks (`registry scan` on the built site)
- [ ] At Publish, a `legacy_url` gives exactly one redirect rule: not applicable, as there is no legacy page

**Next step, checked 15 December 2026:** `promote … Corpus --check` fails on two checks:
- `ESSAY-CORPUS`: at least one map in the corpus;
- `ESSAY-TIER`: the editor's confirmation of the tier. The proposed tier is `research_essay`, which is mandatory for a contested origin or continuity question resting on a quantitative register (ADR 0025 §2).

Both are the author's to settle; a tool cannot confirm a tier.

## Open questions

These are on the record (`open_questions`). The author answers them.

- Is the primary room Border or Map?
- What is the thesis? It waits for WP2–WP6 and the Phase 1 thresholds.
- Which WP5 outcome version does section 4 take? It waits for the pilot go/no-go.
- Does the essay stop at the threshold of the Köpeczi critique, or include a first reading of Köpeczi 1986?
- Which maps are shown, and do the existing records match the copies WP2 read?

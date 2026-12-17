# ADR 0033 — Senses of continuity, and the project's guiding question

**Status**: Accepted · **Date**: 2026-12-17 · **Jira**: TCX-66 (epic, one analytical framework); TCX-117 (spec 013 uses it) · **Amends**: `FRAMEWORK.md` epistemic rule 6 and "Values and position"; constitution 1.3.0 → 1.4.0 (MINOR) · **Extends**: ADR 0003 (shared vocabularies), ADR 0020 (one analytical framework)

## Context
The second external review of Trench A (17 December 2026; `docs/review/anchor-essay-register.md` C9) observed that the essay moves between the persistence of a place, of its names and of its maps, and proposed a question: when a territory survives but its political identity, its inhabitants' names, its boundaries and its maps change, what is preserved? The grill of 17 December 2026 (`GRILL-AGENDA.md`, "Continuity") found that the framework already handles part of this. Rule 6, "Name the definition", requires every use of "continuity" to say which sense it means, but lists only linguistic, demographic, legal, confessional and self-identified. Rule 1 keeps presence, sovereignty and identity apart. The senses a map-based project needs most — the place, the name, the map, and who rules — were missing.

`FRAMEWORK.md` states that changing a methodological rule is a constitutional amendment, so this ADR carries a version bump.

## Decision
1. **Rule 6 lists nine senses of continuity:** territorial (the place), demographic (the people), linguistic (the speech), toponymic (the name), cartographic (the map), political (sovereignty and administration), legal (status and privilege), confessional and self-identified. Political is kept apart from legal, which in the framework means status and privilege.
2. **One sentence is added to rule 6:** evidence for one sense is never evidence for another without an independent link, in either direction. Example: a Roman name revived by decree (Cluj-Napoca, 1974) shows neither demographic nor political continuity; an unbroken population says nothing about a name. This is rule 1 applied to continuity; the symmetry rule (rule 2) makes it apply to every tradition.
3. **The senses are not analytical dimensions.** They are senses of a contested word. Each is studied through existing dimensions (territorial: geographical; demographic: social and demographic; toponymic: linguistic and geographical; cartographic: historical, historiographical and methodological; political: political). The 13 dimensions and `analytical_dimensions` are unchanged.
4. **The guiding question** is declared under "Values and position", as a *Wertbeziehung*: *When a territory survives but its political identity, the names given to it and to its people, its boundaries and its maps change, what is preserved?* It is optional: an essay, layer or programme may take it up; every essay still answers its own question (Principle I, unchanged). An answer names the senses its evidence bears on and those it leaves unjudged.
5. **In the data:** Evidence gains an optional field `continuity`, a list of values from a new shared vocabulary `continuity_sense` (ADR 0003 §1: unknown values fail `ENUM-INVALID`). No rule requires it, because which claims are "about continuity" cannot be detected mechanically. It is tagged on new claims, and on existing ones only when an essay that relies on them is revised (no back-tagging sweep). Delivered by TCX-125 (a story under TCX-66), with valid and invalid fixtures and a named mutation; the vocabulary table enters `GLOSSARY.md` with the code, since the glossary test requires every vocabulary section to match its constant.
6. **CND is unchanged.** An Attestation stays place × source × form. Continuity is an interpretation written as Evidence over a series of attestations, never a verdict stored on an attestation.
7. **Who answers first:** Trench A v2, in its synthesis, distinguishing five continuities — place, people, name, map and authority (the political sense, which its thesis argues does not persist); then the Romanian-emergence module; then the Transylvania flagship, *The Making of a Historical Territory*. Stage III takes the question up at its own grill.

## Considered options
- **A new framework section, or glossary terms only.** Rejected: rule 6 is where "continuity" is already defined; a second home would fork the framework (Principle XI).
- **New analytical dimensions.** Rejected: they would cut across the 13 and the tagging of every Evidence record.
- **The question in Principle I**, binding on every feature. Rejected: too strong for work that has another question.
- **Attaching the question to one room.** Rejected: it crosses all seven.
- **A required `continuity` field.** Rejected: not mechanically checkable.
- **A continuity field on CND attestations.** Rejected (decision 6).
- **Four continuities in Trench A.** Rejected in favour of five: authority is the continuity the thesis is about.
- **No constitution change.** Rejected: `FRAMEWORK.md` makes a methodological rule change a constitutional amendment.

## Consequences
- `FRAMEWORK.md`: rule 6 extended; the guiding question under "Values and position".
- Constitution 1.4.0 (MINOR): amendment history and version line only; no principle's text changes.
- `GLOSSARY.md`: **Continuity sense** and **Guiding question**; the `continuity_sense` vocabulary with its code.
- Spec 013: FR-011 and US6 scenario 5 use five continuities; register C9 updated.
- `/speckit-analyze` across the open specs, as the constitution requires for an amendment.
- Jira: TCX-125 (under TCX-66) for the vocabulary and the Evidence field.

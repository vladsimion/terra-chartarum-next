# Feature Specification: Revising a published essay — Trench A v2

**Feature Branch**: `013-trench-a-v2`

**Created**: 2026-12-16

**Status**: Draft

**Input**: User description: "Research revision of Terra Sigillata · Lapidarium Dacicum (Trench A) to v2 after an external review: correct and source the contested readings (Hereford, Honterus, Cantemir, Cantacuzino, the Charta, the present survey), redefine absence (VACAT/RASVRA) by cause, make the scores inspectable, add an abstract, glosses and a closing synthesis — while v1 stays citable. Triage: the Trench A revision register (Project doc `claude/trench-a-revision-register.md`); outline: `claude/spec-013-trench-a-v2-outline.md`."

## Why this is a spec and not an essay page

`CLAUDE.md` sends a single essay to the one-page essay template. This revision also needs a capability the framework does not have yet: **a way to revise an essay that is already published**. Today the published Trench A body is held to the spec 009 port-fidelity check from Draft on (every legacy paragraph present or on the port ledger), and the stage machine has no path from Publish back to a working draft. Versioned publication itself exists (ADR 0025 §5; superseded-version pages, status panel and `ESSAY-VERSION` shipped under TCX-104, PR #208). This spec covers the revision path (US1, US2) and applies it to Trench A (US3–US6). The essay-level content work follows the register, item by item.

## Clarifications

### Session 2026-12-16

- Q: The spec 009 port-fidelity check — freeze or retire? → A: **Freeze it to the v1 snapshot.** It keeps guarding v1 permanently; later versions are guarded by change entries (FR-002, FR-003).
- Q: Per-score records (evidence, confidence, second reader) in this spec? → A: **No — a separate spec**, shared by every essay that uses the Six Readings and Five Seals. This spec keeps only the 0–5 display and the mid-point anchors (FR-008).
- Q: Revision path general, or Trench A only? → A: **General**, for any published essay (inherited essays included); Trench A is its first use (FR-013).

### Session 2026-12-17 (second external review; register items B8, C8–C10, amended A4, B1)

- Q: The medieval gap — new stones or something else? → A: **Peripheral witnesses**: the 14th-century portolans and the Catalan Atlas join the existing medieval lens entries; the hiatus is restated as the absence of a surviving regional map tradition made inside the region (US3 scenario 4, FR-007).
- Q: New absence categories (selection, suppression, censorship, distortion, non-coverage)? → A: **No new list.** They map onto the ADR 0003 silence states and RASVRA: selection and non-coverage are VACAT causes (`outside_frame`, `non_request`); suppression, censorship, classification and distortion are RASVRA. Ortelius's RASVRA 4 for an antiquarian frame is re-scored (US4 scenario 3, FR-009).
- Q: Continuity? → A: The essay distinguishes **five continuities** (place, people, name, map, authority) in its opening and synthesis, and the synthesis answers for Dacia the project's guiding question. The essay's recorded question is unchanged (US6 scenario 5, FR-011). *Settled by the continuity grill (17 December 2026, ADR 0033): five, not four, since authority (the political sense) is the continuity the thesis argues does not persist; the question became Terra Chartarum's declared guiding question in `FRAMEWORK.md`.*
- Q: Bump the version metadata now? → A: **No.** The live page is v1 unchanged; the metadata changes when v1.1 or v2 publishes (register C10).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Revise a published essay with an audit trail (Priority: P1)

**Audience**: the editor and the author; 3 (researchers who test a correction) and 4 (digital-edition researchers, for the audit trail).

As the editor, I prepare v2 of a published essay while v1 stays live, and every change from v1 is recorded with its reason and source, so a reader can see what changed and why.

**Why this priority**: Without it no correction to Trench A can be made at all; the port check fails CI on the first reworded paragraph.

**Independent Test**: Reword one v1 paragraph of Trench A on a branch, record it as a change entry, and confirm the checks pass; reword a second paragraph without an entry and confirm they fail, naming the paragraph.

**Acceptance Scenarios**:

1. **Given** a published essay at v1, **When** a v1 paragraph is changed or removed with a change entry (v1 text, v2 text, reason, register item, source), **Then** the checks pass.
2. **Given** the same essay, **When** a v1 paragraph is changed or removed with no entry, **Then** the checks fail and name the paragraph.
3. **Given** a v2 in preparation, **When** the site is built, **Then** the public page still shows v1 until v2 is published.
4. **Given** v2 is published, **When** a reader opens the essay, **Then** the changelog lists v2 with its date and each change entry is reachable from it.

---

### User Story 2 - Keep v1 citable (Priority: P1)

**Audience**: 1 (general readers), 2 (historians of cartography) and 3 (students and researchers) who cited v1.

As a reader who cited v1, my link still opens v1 as it was published, marked as superseded, with a link to the current version.

**Why this priority**: Citations are the project's contract with readers (ADR 0025 §5).

**Independent Test**: Publish v2 of Trench A and open `/essays/dacia-lapidarium/v1/`: the v1 text appears unchanged, with a superseded notice and a link to v2.

**Acceptance Scenarios**:

1. **Given** v2 is published, **When** a reader opens the v1 URL, **Then** they see the v1 body as published, a superseded notice and a link to v2.
2. **Given** the v1 commit is missing from the history, **When** the site is built, **Then** the build fails rather than drop the page.

---

### User Story 3 - Corrected and sourced readings of the contested maps (Priority: P1)

**Audience**: 2 (historians of cartography) and 3 (students and researchers).

As a reader, the entries for Hereford, Honterus, Cantemir, Cantacuzino, the Charta României Meridionale, the secret century and the present survey state what is attested, what is inferred, and how confident the essay is, each with a source I can check.

**Why this priority**: These are the claims an informed reader will test first; Hereford carries a whole section (Aula II, Nomen Errans).

**Independent Test**: For each of the seven entries, every claim the revision touches is a key claim with a confidence label and a verified locator; the Hereford entry cites the position and transcription of its DACIA inscription(s).

**Acceptance Scenarios**:

1. **Given** a register item marked Accept or Verify (A2–A10), **When** v2 is published, **Then** it is closed: changed with a source, or rejected with a reason recorded in the register.
2. **Given** a revised key claim, **When** it is marked secure, **Then** it rests on two independent A–C sources and a verified locator (ADR 0020).
3. **Given** register item A1 (Drobeta, 1972), **When** v2 is drafted, **Then** the date is unchanged and the decree locator is added.
4. **Given** the 1325–1375 portolan witnesses (Dalorto/Dulcert, Pizigani, Catalan Atlas), **When** they are added, **Then** they appear within the medieval lens entries as peripheral witnesses, the stone and stratum counts stay at thirteen, and the trench describes the hiatus as the absence of a surviving regional map tradition made inside the region, not of all cartographic evidence.

---

### User Story 4 - Absence explained by its cause (Priority: P2)

**Audience**: 1 (general readers), 2 and 3.

As a reader, when a map leaves this country blank I can tell why: outside its coverage, unknown to its maker, not needed for its purpose, deliberately omitted, censored or classified, or lost from the surviving copy.

**Why this priority**: It is the review's strongest methodological point and the essay already argues it in the Hereford–Vesconte comparison; the current definition ("deliberate blank") contradicts the essay's own use.

**Independent Test**: Read the Six Readings table and every VACAT verdict: VACAT is defined as unrepresented space, each VACAT verdict of 1 or more names one cause, and RASVRA is used only where an erasure is demonstrated.

**Acceptance Scenarios**:

1. **Given** a VACAT verdict of 1 or more, **When** the essay is checked, **Then** it names one cause from the project's typed-silence vocabulary (ADR 0003).
2. **Given** a RASVRA verdict above 0, **When** the essay is checked, **Then** the suppression, censorship, classification or distortion it reads is cited.
3. **Given** a map whose blank comes from its chosen subject or period (an antiquarian atlas such as Ortelius's *Parergon*), **When** it is scored, **Then** the blank is read as VACAT with cause `outside_frame` or `non_request`, not as RASVRA.

---

### User Story 5 - Inspectable scores (Priority: P2)

**Audience**: 3 (students and researchers, and reviewers) and 2.

As a reader or reviewer, I can read every score on one scale and know what the middle of each scale means.

**Why this priority**: The scores are provisional verdicts; percentages suggest a measurement the method does not make, and an undefined mid-point makes them hard to argue with.

**Independent Test**: Every Reading and Seal has an anchor at 0, 2.5 and 5, and every score, including the section comparisons, is shown on the 0–5 scale.

**Acceptance Scenarios**:

1. **Given** any score display, including the section comparisons, **When** it is rendered, **Then** values appear on the 0–5 half-point scale, never as percentages.
2. **Given** the scale anchors, **When** a reader opens them, **Then** each Reading and Seal defines 0, 2.5 and 5.

Per-score evidence, confidence and second-reader agreement are out of scope here (see Clarifications); they follow in a separate spec for every essay that uses the instruments.

---

### User Story 6 - A clearer reading path (Priority: P3)

**Audience**: 1 (general readers new to the essay) and 3 (students).

As a reader new to the essay, I get a short abstract, plain-English glosses for the Latin terms, the difference between Roman Dacia, the medieval Dacia (Denmark), the three principalities and modern Romania up front, the two time scales explained, and a closing synthesis.

**Why this priority**: The review's readability findings are cheap to fix but matter less than getting the claims right.

**Independent Test**: A reader can answer, from the opening screen alone, what territory and period the essay covers; every Latin term is glossed at first use; the essay ends with a synthesis before the site notes.

**Acceptance Scenarios**:

1. **Given** the essay page, **When** a reader starts, **Then** an abstract of 100–150 words precedes the opening.
2. **Given** a Latin term of the two instruments, **When** it first appears, **Then** an English gloss accompanies it.
3. **Given** the trench, **When** the 1916–1989 layer is shown, **Then** it is drawn as a band over its whole span, and both time scales are explained.
4. **Given** the end of the essay, **When** a reader reaches it, **Then** a synthesis precedes the site notes.
5. **Given** the opening and the synthesis, **When** a reader reads them, **Then** the five continuities (place, people, name, map, authority; `FRAMEWORK.md` rule 6, ADR 0033) are named and kept apart, and the synthesis states which of them the essay's evidence bears on (name, map and authority), which it touches (place) and which it does not judge (people).
6. **Given** the comparison of Stelae III and IV, **When** a reader reaches it, **Then** its question asks why two maps made within a decade of each other leave the same territory empty for different reasons.

---

### Edge Cases

- A register item cannot be verified before Review (e.g. the Hereford inscription): the claim is reworded to the confidence the evidence supports and listed as an open item, not left as stated.
- Verification overturns a v1 reading entirely (Hereford's DACIA over the Carpathian–Danube area): the Find and its lens change, and the change entry is marked as an argument change.
- A v1.1 correction ships while v2 is in preparation: v2 starts from v1.1, and v1.1 keeps its own versioned page once v2 publishes.
- A source cited in v2 has no licence for its image: it is cited, and its map stays source-only.
- A review finding turns out to be wrong (as with the Drobeta date): it is rejected in the register with its evidence and produces no change.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST provide a revision path for a published essay: a new version can be drafted and checked while the published version stays public, and only publishing replaces it.
- **FR-002**: The spec 009 port-fidelity check MUST be frozen to the v1 snapshot of Trench A: it keeps verifying that v1, as published, holds every legacy paragraph or a port-ledger row, and it no longer applies to later versions.
- **FR-003**: Every change or removal of a paragraph of the published version MUST be recorded as a change entry (old text, new text, reason, register item, source) and approved by the author before the new version publishes; the check fails on any unrecorded change.
- **FR-004**: Publishing v2 MUST add a v2 changelog entry and keep v1 at its stable versioned URL with a superseded notice (ADR 0025 §5; existing superseded-version pages).
- **FR-005**: Every register item marked Accept or Verify MUST be closed before the revision publishes: changed with a source and locator, or rejected with a reason.
- **FR-006**: Each revised claim in US3 MUST be a key claim (ADR 0028) with a confidence label; none may be marked secure without two independent A–C sources and a verified locator (ADR 0020).
- **FR-007**: The essay MUST keep thirteen stones, four pits of thirteen cells, its six sections and exactly five interactions; medieval witnesses are added within the existing lens entries, and the synthesis within the final section.
- **FR-008**: Scores MUST be shown on the 0–5 half-point scale everywhere, never as percentages, with anchors at 0, 2.5 and 5 for each Reading and Seal. Per-score records (evidence, confidence, second reader) are out of scope and follow in a separate spec.
- **FR-009**: VACAT MUST be defined as unrepresented space, each VACAT verdict of 1 or more MUST name its cause from the typed-silence vocabulary, and RASVRA MUST be reserved for demonstrated suppression, censorship, classification or distortion. A blank that follows from a map's chosen subject or period is VACAT, never RASVRA; every RASVRA verdict above 0 is re-checked against this rule (Ortelius first).
- **FR-010**: Every source newly cited in v2 MUST have a bibliography entry, a source tier and a bias-audit sheet before Publish (ADR 0027); the released source and evidence lists grow to match.
- **FR-011**: The essay MUST gain an abstract, first-use glosses of the Latin terms, an opening statement of the Dacia/Romania distinction and of the five continuities (place, people, name, map, authority; `FRAMEWORK.md` rule 6, ADR 0033), an explanation of both time scales, the 1916–1989 layer as a band, a Collatio III/IV question about the same emptiness for different reasons, and a closing synthesis that answers, for Dacia, the guiding question (`FRAMEWORK.md`, Values and position: when a territory survives but its political identity, the names given to it and to its people, its boundaries and its maps change, what is preserved?). Evidence for one sense of continuity MUST NOT be offered as evidence for another without an independent link, in either direction (rule 6); claims the synthesis relies on carry the Evidence field `continuity` once it exists (ADR 0033 §5).
- **FR-012**: v2 MUST pass through the stages for the research-essay tier, including the cooling-off and the bias-audit gate (ADR 0025, ADR 0027), and ship no JavaScript, as v1.
- **FR-013**: The revision path (FR-001, FR-003, FR-004) MUST apply to any published essay of any tier, including inherited essays (ADR 0026); Trench A is its first use. An essay ported under a fidelity check keeps that check frozen to its first published version, as in FR-002.

### Key Entities

- **Essay version**: a published state of an essay — version label, date, commit, changelog note, superseded or current.
- **Change entry**: one difference between the published and the next version — old text, new text, reason, register item, source, author approval, argument change or correction.
- **Revision register item**: one review finding — id (A1–A10, B1–B8, C1–C10), verdict (accept, reject, verify, partial), release (v1.1 or v2), status, closing source or reason.
- **Absence cause**: the reason a map is blank, given at each VACAT verdict as an ADR 0003 silence state — outside its coverage (`outside_frame`), unknown to its maker (`non_survey`), not needed for its purpose (`non_request`), deliberately omitted (`meaningful_silence`), lost from the copy (`non_survival`) (research R6). Censorship and classification are not causes of a blank: they are RASVRA (FR-009).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of register items marked Accept or Verify are closed, with a source or a reason, before v2 publishes.
- **SC-002**: 100% of v1 paragraphs changed or removed in v2 have an approved change entry; zero unrecorded changes reach Publish.
- **SC-003**: The v1 page remains reachable and unchanged after v2 publishes, with a superseded notice, on every build.
- **SC-004**: Every revised key claim carries a confidence label; none is marked secure without two independent sources and a verified locator.
- **SC-005**: No score anywhere in the essay is shown as a percentage; 100% of Readings and Seals have three anchors.
- **SC-006**: 100% of VACAT verdicts of 1 or more name a cause.
- **SC-007**: A first-time reader can state the essay's territory, period and central claim after reading the abstract alone (checked with two readers before Publish).
- **SC-008**: The page keeps accessibility 100 and the ADR 0004 budgets.

## Assumptions

- Code fixes that need no spec (score percentages in the section-comparison tables, the stray headings on the Vesconte and Hereford strata) ship first as v1.1; v2 starts from v1.1.
- Pure additions that change no v1 paragraph (gloss notes, the Leiden note) may also ship as v1.1, since the port check only fails on changed or removed paragraphs.
- The external review's own factual claims are leads, not findings; each is verified before use (the Drobeta "correction" is already rejected).
- Medieval portolan witnesses join the lens entries, not new strata, so counts, the cell file and tests keep their shape.
- The thesis sentence is qualified, not replaced; the review's rewritten thesis is not adopted.
- CND stays deferred (ADR 0002); the test pits stay local, not corpus-backed.
- Per-score records and inter-reader agreement for the Six Readings and Five Seals are a separate, cross-essay spec.
- Out of scope: Ottoman sources, the economics of map-making, map-makers' information networks, the social life of names, platform power (register section D).

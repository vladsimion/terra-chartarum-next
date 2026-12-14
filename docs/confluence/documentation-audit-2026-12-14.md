# Documentation audit — 2026-12-14

Published 2026-12-14 from `main` at fd5fab4 (#278) under Administration — Logs, Decisions & Maintenance (page 12648489). Its source is `docs/confluence/documentation-audit-2026-12-14.md` in terra-chartarum-next; the two are kept identical.

This is the quarterly cross-link, status and specification audit. It was due on 2026-11-09 under the control on page 13074511 (KAN-383). Unlike the 2026-08-09 baseline, it first sorts every page into one of two kinds. A **mirrored** page is a copy of a file in this repository, listed in `docs/confluence/README.md`. It changes only through a pull request, and where it differs from its file at `main`, the page is wrong. A **native** page exists only in Confluence. The audit checks native pages for drift against the repository's canonical sources: `.specify/memory/constitution.md`, `FRAMEWORK.md`, `GLOSSARY.md` and `docs/adr/`. Mirrored pages are checked only for placement and links, because CI and the publishing procedure already hold their text to their files.

Inventory read on 2026-12-14 from space `~7012186ee7d7085f34fff9bc2bf8fbe8de309`, with the repository at `main` c74dd2f. The space holds 87 pages. Every native page under the master index was read, whole or by outline. A page read by outline is marked as such below, and its body was not checked line by line.

## 1. Classification

| Kind | Pages | Where |
|---|---|---|
| Mirrored, whole page | 11 spec dossiers (001–010, 012); the Stage II and Stage III notes | Dossiers at the space root; Stage notes under Projects |
| Mirrored, generated | 12 `[SDD]` pages (the index and 11 specs) | Under the master index (2457601) |
| Mirrored, by section or entry | Build Log sections U–AF; Decision Log entries TC-D028 onward | Under Administration; the rest of both pages is native |
| Native, first edition | The master index; Volumes I–IX and their 6 children; Projects and its 30 programme pages; Administration's 7 records; Archive | Under the master index |
| Native, successor | Stage III research log (48496641) | Under the Stage III note |
| Outside the tree | Overview (163933, the space's personal home page) | Space root |

The native handbook describes the **first edition**: `terra-chartarum`, the KAN board, terra-chartarum.pages.dev. The successor's canon is this repository. No page says so.

## 2. Findings

Severity: **A** means a reader gets a wrong answer; **B** means the page is stale or hard to find; **C** means housekeeping.

| ID | Sev. | Page | Finding | Evidence |
|---|---|---|---|---|
| DOC-01 | A | Master index (2457601) | The front door does not mention the successor. It names nine volumes, Projects, Administration and Archive as the whole documentation, and says "Volume VIII" owns software and data contracts and "the KAN board" owns status. For the successor, the repository owns both (CLAUDE.md workflow step 4; TC-D040). Last reconciled 2026-08-26, with `terra-chartarum` at #154. | Page v14 |
| DOC-02 | B | 11 spec dossiers | They sit at the space root, outside every shelf. The 2026-08-09 baseline counted 0 such pages; there are now 11. No native page links to them except one sentence in the Projects 2026-11-22 checkpoint. Placing them at the root was deliberate (the opening lines of the spec 002 and 003 dossiers; the README's note on spec 008's version 2), so this is a navigation gap, not an error. | Descendant listing of 2457601 |
| DOC-03 | A | Volume I (12615681), Volume VIII (12714006) §5 | Both call Measure, Witness, Use, Cosmos, Power and Silence "dimensions". ADR 0020 §5 renamed them **portal facets**, so that "dimension" means only the 13 of `FRAMEWORK.md`. Volume I §2 also stands as the project's principles, while the successor's principles are the constitution (Principle XI and the rest). | ADR 0020; `GLOSSARY.md` "Portal facet" |
| DOC-04 | A | Volume VIII §2, Volume IV §7 | "Legacy essays remain isolated under `/embed/<slug>/`". ADR 0001 §2 rejects any legacy-embed isolation layer for the successor; essays are rebuilt or inherited (ADR 0026). | ADR 0001, ADR 0026 |
| DOC-05 | B | Volume VIII §1, §3, §9 | Tailwind and `src/styles/tokens.css` describe the first edition. The successor has no Tailwind; its tokens are `src/shell/styles/tokens.css` (ADR 0008). The section says the numeric budgets "should live here once frozen"; for the successor they live in ADR 0004 §1. | `package.json`; ADR 0004, ADR 0008 |
| DOC-06 | A | Volume V (12615701), Volume IX (12746753), "18 October 2026" sections | The Taste of a Place is still registered there as Earth-room, Sicily plus a Venice comparison, KAN-531. The programme page and its two children have carried a superseded banner since 2026-11-28, and the Projects index records it. These two volumes were not updated. | `docs/essays/taste-of-a-place-concept.md`; Projects v13 |
| DOC-07 | B | Volume V, Trench A | "Status: existing / complete" and "do not append additional stones". The anchor essay was rebuilt and published in the successor (spec 009, ADR 0017, TC-D041); the volume does not mention the rebuild. | Spec 009 dossier |
| DOC-08 | B | Volume IX | It sets "Current priorities" and "Active cross-programme epics" from the KAN board only. TCX epics, Stage II and Stage III appear nowhere. The next quarterly audit was due 2026-11-09 and was not run until this one. | Page v8; page 13074511 |
| DOC-09 | B | Master index, "Projects" paragraph | It lists eight programmes; Ada Kaleh, The Taste of a Place, Stage II and Stage III are missing. The Projects page itself lists them. | Master v14; Projects v13 |
| DOC-10 | B | Decision Log (12648509) | Four successor ADRs each have two entries that do not point at each other: TC-D030 and TC-D034 (ADR 0013), TC-D031 and TC-D037 (ADR 0014), TC-D033 and TC-D038 (ADR 0015), TC-D032 and TC-D039 (ADR 0016). The first of each pair was recorded at the decision, the second at the build; TC-D034 says "reconciled", but none says it restates the earlier one. A reader can take two decisions for one. | `decision-log-tc-d030` to `-d039.md` |
| DOC-11 | C | Programme Dossier Contract (18481169) | §3 reconciles ten first-edition programmes, but none of the 11 successor dossiers or the Stage notes, although each successor dossier says it follows the contract. | Page v6 |
| DOC-12 | C | Archive (12877825) | It is still empty. Three pages are marked superseded but remain under Projects and Volume V: The Taste of a Place programme (37519365), its manuscript (37584917) and its register (37650488). The Archive's own rule says superseded material moves there with a reason and a replacement link. KAN-531–539 are still open, and the concept brief recommends closing or relabelling them. | Archive v1; the three page banners |
| DOC-13 | C | Volume IV children, Volume VIII children | "Editorial Pipeline Specification" (3604481) and "Technical Specification" (3571713) date from July 2026 and the first edition. Their stage list and lifecycle values agree with `GLOSSARY.md`, but neither says which edition it governs. Read by summary only. | Page summaries |

No contradiction was found in Volumes II, III, VI or VII. Those were read by outline only. Volumes II and III are scholarship that does not depend on the edition; VI and VII are first-edition records tied to KAN tickets.

### What agrees

- The editorial stages in Volume I §4 match `GLOSSARY.md` "Editorial stage". The lifecycle in Volume VIII §4.3 matches `GLOSSARY.md` "Lifecycle". The seven-item header in the master index matches spec 002.
- Every Decision Log entry from TC-D028 to TC-D048 has its file in `docs/confluence/`, and the two pending drafts carry no number.
- The `[SDD]` pages and the dossiers record the commit they were published from (`docs/confluence/README.md`).

## 3. Actions taken with this audit

On native pages only. Actions 1–3 appended or inserted. Action 4 also replaced paragraphs where the editions disagree, labelling them rather than deleting first-edition text. No page was moved.

1. **Master index, v15:** a "Two editions" note under the reconciliation note, and a section "The successor build" that names where its canon lives and links the dossiers, the `[SDD]` index and the Stage notes (DOC-01; DOC-02 and DOC-09 for navigation only).
2. **Volume V, v6; Volume IX, v9:** a superseded note on each "18 October 2026" Taste of a Place registration, pointing at the concept brief (DOC-06). Volume IX was edited from its published version, because its saved draft dated from 26 August and lacked that section.
3. **Quarterly audit page (13074511), v4:** the header now shows the last run and the next due date, and a "2026-12-14 run" section summarises this report.
4. **Rewrite for both editions (Q1 decided as option (b), 2026-12-14).** Each volume now opens with a "Both editions" panel. Where the two editions disagree, the text is labelled "first edition" or "successor" in place. Volumes I and IV–IX gained a successor section, which names the ADR, spec or file that owns each fact and copies no count or status. The page versions are:
   - **Master index, v17.** The "Two editions" note now says that the volumes cover both editions. The ownership rule gains a successor paragraph, and the baseline points at Jira TCX.
   - **Volume I, v2.** "Successor canon"; portal facets replace "dimensions" (DOC-03).
   - **Volumes II, v2, and III, v3.** A panel only: these are background scholarship, and a successor claim rests on a record.
   - **Volume IV, v2.** "Successor workflow"; the `/embed/` isolation rule is labelled first edition only (DOC-04).
   - **Volume V, v7.** "Successor essay canon"; Trench A's status is split by edition (DOC-07).
   - **Volume VI, v7.** "Successor data canon".
   - **Volume VII, v5.** "Successor catalogue canon"; one map record per witness (ADR 0011).
   - **Volume VIII, v4.** "Successor technical canon"; §§2–5 and §9 are labelled by edition (DOC-03, DOC-04, DOC-05).
   - **Volume IX, v10.** "Successor delivery" names TCX-1, the TCX epics, the dossiers, the Stage notes and the Build and Decision Log ranges; the audit dates are corrected (DOC-08).
   - **Editorial Pipeline Specification (3604481), v3, and Technical Specification (3571713), v3.** A "First edition" note on each (DOC-13).
   - **Quarterly audit page (13074511), v5.** Its 2026-12-14 section records this decision. The decision was published to the Decision Log as TC-D049 (page version 23, `decision-log-tc-d049.md`).

5. **Spec dossiers under one parent (Q2 decided, 2026-12-14).** A native page, "Terra Chartarum Next — Spec Dossiers" (52723812), was created under the master index, and the 11 dossiers were moved under it in spec order. Page IDs are unchanged. The master index (v18) links the parent. The dossier files' "Canonical parent" rows, and the opening sentences of the spec 002 and 003 dossiers, now name it. The parent was not Projects, because spec 001 was moved out of Projects at the author's request on 2026-10-16. The 11 dossier pages were republished from `main` at fd5fab4 on 2026-12-14 (`README.md`).
6. **Paired Decision Log entries cross-referenced (Q3 decided, 2026-12-14).** Each of the four pairs in DOC-10 now points both ways in its status line: TC-D030 to TC-D033 say "Restated at build as" TC-D034, TC-D037, TC-D039 and TC-D038, and those four say "Restates" the earlier one. Nothing else in the eight entries changed. These are mirrored entries, so the files changed first; the eight status lines were published in Decision Log page version 24, at the author's request before the change merged.

Each page was read back after the edit. The baseline's open findings REC-003 to REC-006 and REC-008 were not re-checked in this run.

In the repository: `docs/confluence/README.md` now states the classification rule, so the mirrored list is the README table and every other page is native.

## 4. Decisions left to the author

| # | Question | Options | Affects |
|---|---|---|---|
| Q1 | What is the nine-volume handbook now? **Decided 2026-12-14: (b)**, carried out as action 4. | (a) **The first edition's record:** give each volume a one-line scope banner ("first edition; for the successor see …") and stop maintaining it as the successor's canon. (b) **The living handbook for both:** rewrite Volumes IV, VI, VII, VIII and IX to point at the repository's canon. (a) is cheaper, and matches ADR 0001: the first edition is frozen. | DOC-03, DOC-04, DOC-05, DOC-07, DOC-08, DOC-13 |
| Q2 | Where do the 11 spec dossiers live? **Decided 2026-12-14: under one parent**, carried out as action 5. | Keep them at the root and rely on the master index's links, or move them under one parent (Projects, or a new "Terra Chartarum Next" page). Moving them changes no page ID, but the dossier files' "standalone page at the root" sentences and the README's parent notes must change in the same PR. | DOC-02 |
| Q3 | Do the paired Decision Log entries get cross-references? **Decided 2026-12-14: yes**, carried out as action 6. | Add "Restated at build as TC-D0NN" to TC-D030 to TC-D033, and "restates TC-D0NN" to TC-D034 and TC-D037 to TC-D039, in their files first, then on the page. This edits published entries, which no one has done so far. | DOC-10 |
| Q4 | Does The Taste of a Place move to the Archive now, or after KAN-531–539 are closed or relabelled? | Now, with the banners it already has, or once the tickets are settled. | DOC-12 |

## 5. Next review

Due 2027-03-14. Start from section 1: list `docs/confluence/README.md`'s mirrored pages, treat every other page as native, and compare native pages with the repository's canon.

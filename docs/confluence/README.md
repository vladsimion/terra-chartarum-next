# Confluence sources

The files here are the repository copies of Confluence pages and entries. A file that is published states so in its first lines, with the page and version; the text below that line is what was published.

| File | Confluence |
|---|---|
| `spec-001-registry.md` | Spec 001 programme dossier, page 36569092 (whole page; keep identical) |
| `spec-002-shell.md` | Spec 002 programme dossier, page 37617686 (whole page; keep identical) |
| `spec-003-essays.md` | Spec 003 programme dossier, page 37617734 (whole page; keep identical) |
| `spec-004-collection.md` | Spec 004 programme dossier, page 37617788 (whole page; keep identical) |
| `spec-005-atlas.md` | Spec 005 programme dossier, page 38469633 (whole page; keep identical; version 2 carries the #63 correction) |
| `spec-006-bibliography.md` | Spec 006 programme dossier, page 38633475 (whole page; keep identical) |
| `spec-007-rooms.md` | Spec 007 programme dossier, page 38928393 (whole page; keep identical) |
| `spec-008-migration.md` | Spec 008 programme dossier, page 39321601 (whole page; keep identical; version 2 has the same body as version 1, left over from a first attempt to move the page to the root; version 3 is the refresh after T042 and the stories reaching Done; version 4, published 2026-11-17 from `main` at 73affea, carries the map-review refresh (#102) and TCX-44's closure (#112); version 5, published 2026-11-22 from `main` at 0ea65b2, carries §14 as it stands, the custom-domain re-ordering and the closed epic) |
| `spec-009-anchor-essay.md` | Spec 009 programme dossier, page 47120430 (whole page; keep identical; published 2026-11-22) |
| `spec-010-authoring-tooling.md` | Spec 010 programme dossier, page 47120410 (whole page; keep identical; published 2026-11-22; version 6, published 2026-11-30 from `main` at 1f28df0, carries the polish, #215; version 12, published 2026-12-04 from `main` at d80b17f, carries T041 and T066, #232) |
| `spec-012-printing-network.md` | Spec 012 programme dossier, page 47972364 (whole page; keep identical; published 2026-11-25 from `main` at f573965; version 2, published 2026-11-30 from `main` at 99edadb, carries T033, #216; version 3, published 2026-12-01 from `main` at aad118b, carries §11's SC-006, #217) |
| `stage-2-transylvania.md` | Stage II (Transylvania) programme note, page 49086474 under Projects (whole page; keep identical; Jira epic TCX-67) |
| `stage-3-wallachia-moldavia.md` | Stage III (Wallachia and Moldavia) programme note, page 47120387 under Projects (whole page; keep identical; published 2026-11-22; Jira epic TCX-79) |
| `build-log-*.md` | One section of the Build Log, page 2490370 (sections AC and AD, `build-log-spec-009.md` and `build-log-spec-010.md`, published 2026-11-22 in page version 136; AD's #138 and #141 rows and section AE, `build-log-spec-012.md`, published 2026-11-25 in page versions 138 and 139; section AF, `build-log-editorial-tiers.md`, epic TCX-98, published 2026-11-30 in page version 140; AD's #215 row published 2026-11-30 in page version 141, which also moved AD's #141 row back from the Status at a glance table, where version 138 had put it; AE's #216 row published 2026-11-30 in page version 142; AD's #227 row in page version 145; AD's and AE's #232 rows published 2026-12-04 in page version 146) |
| `decision-log-tc-dNNN.md` | One published Decision Log entry, page 12648509 |
| `decision-log-pending-<slug>.md` | A Decision Log entry not yet published |
| (generated, not stored) `npm run sdd:pages` → `sdd-confluence/` | The `[SDD]` pages: an index page under page 2457601 and one child page per spec, holding the Spec Kit artefacts of `specs/` at a commit. Regenerate and publish after the specs change (see below); never edit them in Confluence by hand. The index is page 46333953; spec 012's page is 48103436. Last regenerated from `main` at d80b17f on 2026-12-04 for the index and specs 010 and 012; the pages of specs 001 to 009 are at the commit their banner names, their specs unchanged since |

**Republished 2026-12-01 from `main` at 6f8dfed.** The generated counts on all eleven dossier pages: spec 001 v15, 002 v5, 003 v5, 004 v4, 005 v5, 006 v4, 007 v4, 008 v7, 009 v4, 010 v7 and 012 v4. With them, spec 001's §10.3 notes on edtf 5 (#214) and on T110 and T111 (#218), spec 010's #219 ledger row, and Build Log section AD's #219 row in page version 143. Only the blocks that differed were changed. On spec 001 the whole page was compared with its file; on the others, the generated block and the visible text near it.

**Republished 2026-12-01 from `main` at c396cea (#222, spec 001 T109).** The generated counts on the ten other dossier pages (named mutations 148 to 150): spec 002 v6, 003 v7, 004 v5, 005 v6, 006 v5, 007 v5, 008 v8, 009 v5, 010 v9 and 012 v6, each by replacing the one changed line. Spec 001 carries the same count, the structured consulted copy in §5.2 and the rule table, and §10.3's T109 note (v16, and v17 naming TC-D046 in that note); the page was compared with its file at those nodes and read back. The Decision Log draft was published as TC-D046 in page version 20 and renamed `decision-log-tc-d046.md`.

**Republished 2026-12-01 from `main` at efd1f91 (#224, spec 001 T124).** The generated counts on all eleven dossier pages (named mutations 150 to 152, warnings 113 to 150): spec 001 v18, 002 v7, 003 v8, 004 v6, 005 v7, 006 v6, 007 v6, 008 v9, 009 v6, 010 v10 and 012 v7, each by replacing the two changed lines. Spec 001 also carries the `FAM-REQUIRED` row and §10.3's T124 note, naming TC-D047; its whole text was compared with the version before and differs only there. The Decision Log draft was published as TC-D047 in page version 21 and renamed `decision-log-tc-d047.md`.

**Republished 2026-12-04 from `main` at 4549a70 (#227, spec 010 T033).** The spec 010 dossier, v11, by replacing §14's one paragraph; Build Log section AD's #227 row in page version 145, inserted after #221. The row went out with its Jira column (TCX-61), which the file at 4549a70 lacked; the file is corrected to match in the same change as this note. Both pages read back.

**Republished 2026-12-04 from `main` at d80b17f (#232, spec 010 T041 and T066; the build lock).** The spec 010 dossier, v12, by replacing the status row and §14's paragraph; Build Log page version 146, with AD's #232 row after #227 and AE's #232 row after #216. Both pages read back: the dossier's two blocks match the file, and on the Build Log every row of AD and AE matches its file, the two rows are the only ones added, and the other 223 rows are unchanged and in order. The `[SDD]` pages of specs 010 and 012 now lag `main` (their `tasks.md` changed in #232) and are not republished here.

**Republished 2026-12-05 from `main` at 33c2e62 (#234, the Jira rows of dossiers 002 to 007).** Each page's Jira row and the status lines that repeated it, by replacing those blocks only: spec 002 v8 (Jira row, §14's paragraph), 003 v9 (Jira row, §10's paragraph), 004 v7, 005 v8, 006 v7 and 007 v7 (status row and Jira row each). Spec 003 v10 also adds the editorial-tiers paragraph at the end of §14, which the file has carried since 2026-11-30 (`62def67`) and no publish had copied. The spec 003 page was read back and matches its file; the other five pages took their edits as sent.

**`[SDD]` pages regenerated 2026-12-04 from `main` at d80b17f (#232).** Changed blocks only, from the published versions (the drafts are stale): the index (46333953) v6, its banner, spec 010's task count (63 done, 3 open) and the repository links; spec 010 (47186057) v12, its banner, task count, T041 and T066 ticked with their notes, and every link to a file at the commit (24 blocks); spec 012 (48103436) v12, its banner, task count line, the links (15 blocks) and the new T046 paragraph on the cause of the `accents.test.ts` failure. Each page was read back: the index matches the generated page, and on 010 and 012 the text changed against the version before only in those blocks and matches the generated page, bar line breaks inside a paragraph that compared the same way before. No page now links to 4549a70. Specs 001 to 009 are unchanged since their pages' commits.

**`[SDD]` pages regenerated 2026-12-04 from `main` at 4549a70.** Changed blocks only, each page read back and compared block by block with `sdd-confluence/`: the index (page 46333953) v5, banner, task counts and repository links; spec 001 (46006291) v6; 002 (46006299) v2; 003 (46104585) v4; 005 (46497799) v3; 008 (46596115) v2; 010 (47186057) v11; 012 (48103436) v11. Specs 004, 006, 007 and 009 had not changed since their pages' commits. A caution for the next republish: the pages' draft copy is stale (it holds only the first chunk of the spec), so read and edit the published version, not the draft. The generator then passed an angle-bracket placeholder outside a code span through as a raw tag (spec 010's link-check contract, `reachable again on <date>`; spec 004's `Institutional copy: <repository>`), which the live pages already showed as text; since #230 it writes them escaped (`src/sdd/render.ts`), so the generated pages and the live ones agree.

## Pending Decision Log entries have no number

Two sessions that draft at the same time both take "the next number", and the second one to publish collides with the first (TC-D029 was drafted twice on 17 October 2026). So a draft is named for its subject, not its number:

1. Write `decision-log-pending-<slug>.md` (for example `decision-log-pending-atlas-contracts.md`), with the entry headed `### TC-D??? — <decision title>`. Say which decisions it extends by their published numbers only.
2. When it is published, read the live Decision Log, take the next free number, publish, and read the page back.
3. In the same change, rename the file to `decision-log-tc-dNNN.md`, replace `TC-D???` with the number, and change its first lines to say it is published, with the page version.

If two drafts are published together, number them in the order they are appended.

## Publishing with the Atlassian connector

Since 22 November 2026 the Atlassian connector writes Confluence. A page is published from its file at a merged commit: a new page is created whole; an existing page is changed by targeted edits to the nodes that differ (the page's own node ids, read from its current version), so that nothing else on the page moves; and the page is read back. The generated `[SDD]` pages go the same way: run `npm run sdd:pages`, then edit only the blocks that differ from the live page (a new spec's page is created in chunks, appended in order), and read the page back to compare it block by block with the generated HTML. Confluence rejects the `contains-task-list` class the generator puts on task lists, so strip it before sending. Pasting a generated file by hand still works as a fallback.

## Publishing without a Confluence write tool

Before 22 November 2026 the Atlassian connector read Confluence but did not write it. The pages have been published from a signed-in browser through Confluence's REST API (`/wiki/api/v2/pages/<id>`), with the page body generated from the file at a pushed commit and its SHA-256 checked before saving. For a section or entry, only that part of the page changes, and the page is read back to confirm everything else is identical.

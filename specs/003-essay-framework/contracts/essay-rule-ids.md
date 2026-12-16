# Contract: essay rule IDs

New rules added to `specs/001-scholarly-registry/contracts/rule-ids.md` when they are implemented. "From" is the lowest essay stage at which the finding is an error; before that stage the same finding does not apply (these are stage checks, not lifecycle severities). Each has a named mutation.

| Rule ID | Checks | Spec | From stage |
|---|---|---|---|
| `ESSAY-QUESTION` | `question` present | FR-001 | Concept |
| `ESSAY-ROOMS` | `rooms.primary` present and a room; at most two secondary rooms, each a room, none equal to the primary | FR-014 | Concept |
| `ESSAY-HISTORY` | `stage_history` is contiguous from Concept, each stage once, in order, with `on` and `by`; the last entry equals `stage` | FR-003 | Concept |
| `ESSAY-ACCENT` | `accent`, when present, is a name in `accent-slots.ts` | FR-008 | Concept |
| `ESSAY-TIER` | `tier`, when present, is an `essay_tier` value; from Corpus, `tier`, `tier_reason` and `tier_confirmed` (`by`, valid `on`) are present: the editor confirms the tier on leaving Concept | ADR 0025 §2 | Concept |
| `ESSAY-INHERITED` | tier `inherited` requires `legacy_url` and a valid `first_published_on`; no other tier carries `first_published_on` | ADR 0026 §2 | Concept |
| `ESSAY-CORPUS` | every ID in `maps[]` resolves and its record carries rights | FR-002 | Corpus |
| `ESSAY-FIELD-NOTE` | tier `field_note`: at most 3 maps, no interaction declarations, body at most 2,500 words | ADR 0025 §1 | Corpus |
| `ESSAY-RESEARCH` | `evidence[]` present with locators; `open_questions` key present. A warning for `field_note` and `inherited` (ADR 0025 §6, ADR 0026 §2) | FR-002 | Research |
| `ESSAY-KEY-CLAIMS` | no `key_claims` on `field_note` or `inherited`; from Research each key claim is cited; `essay` reaching Research from 2026-11-30: at least one, each rated and tagged; more than 15 warns | ADR 0028 | Concept |
| `ESSAY-HYPOTHESES` | a `research_essay` reaching Research on or after 2026-11-29 lists at least two `hypotheses`, each `{statement, weakened_by}`; an `essay` reaching Research from 2026-11-30: two or more naming (`claims[]`) each key claim rated `possible` or lower (ADR 0028 §3) | ADR 0003 §5 | Research |
| `ESSAY-OUTLINE` | `thesis` present. A warning for `field_note` and `inherited` | FR-001 | Outline |
| `ESSAY-INTERACTION` | each declaration has an `id` and, except in an `inherited` essay (ADR 0026 §2), `question`, `interpretation` and at least one resolving evidence ID; every `<Interaction id>` in the body is declared; from Build, every declaration is used | FR-007 | Outline |
| `ESSAY-DRAFT` | the `.mdx` body exists; every `<Cite evidence>` resolves to an Evidence record whose source is not a finding aid | FR-004, FR-010 | Draft |
| `ESSAY-BIAS-AUDIT` | `research_essay` reaching Draft on or after 2026-11-29: each tier-`G` source cited through its evidence points at a scored, dated sheet under `docs/research/` that exists; a cited source with no `evidence_tier` is reported; also an `essay` reaching Research from 2026-11-30, for the tier-G sources behind its key claims (ADR 0028 §6) | ADR 0027, ADR 0028 | Draft |
| `ESSAY-BODY-DYNAMIC` | every prop of a framework tag in the body is a string literal | FR-004 | Draft |
| `ESSAY-BUILD` | `layers[]` and `bibliography[]` resolve; every entity the body names exists | FR-004 | Build |
| `ESSAY-SIGNOFF` | `signoffs.historical`, `.cartographic` and `.data` each have `by` and a valid `on`; `design_qa_passed` is true ; for tier `inherited`, only `signoffs.inheritance` (ADR 0026 §2) | FR-011 | Publish |
| `ESSAY-COOLING-OFF` | tiers `field_note`, `essay`, `research_essay` reaching Publish on or after 2026-11-29: `review_frozen_on` is a day; every sign-off at least 2 / 7 / 14 days after it. Not for `inherited` | ADR 0025 §4 | Publish |
| `ESSAY-VERSION` | `version` (`v1`, `v1.1`) and a `changelog` of `{version, on, note}` ending with the current version; every tier | ADR 0025 §5 | Publish |
| `ESSAY-REVISION` | no `revision` block: an unpublished revision never reaches `main`; added by spec 013; every tier | ADR 0032 | Publish |
| `ESSAY-PUBLISH` | `release` is `released`; `published_on` is a valid EDTF date | FR-012 | Publish |
| `ESSAY-BODY-PUBLIC` | everything the body embeds or cites (map figures, layers, claim citations, evidence panels) is published and released | FR-017 | Publish |
| `ESSAY-CROSSLINK` | when `legacy_url` is set, `redirect_switched` has `by` and a valid `on` | FR-013 | Cross-link |

Related existing rules still apply: `LIFE-ESSAY-DERIVED`, `REF-UNKNOWN`, `REF-FAMILY`, `REF-FINDING-AID`, `RIGHTS-CLEARED`, `FAM-UNKNOWN` (which exempts the computed `body`).

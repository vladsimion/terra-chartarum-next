# Confluence entry: Decision Log (page 12648509)

Not yet published. When it is, take the next free number on the live page, rename this file `decision-log-tc-dNNN.md` and say here which page version carries it (`docs/confluence/README.md`).

### TC-D??? — a locator's consulted copy is structured: `{ edition, url | shelfmark }`

**Date:** 1 December 2026    
**Status:** Accepted (decided by the author) · **Amends:** ADR 0003 §4 · **Extends:** TC-D018 · **Spec:** 001 T109 (epic TCX-2)

**Decision:** an evidence locator's `consulted_copy` is no longer free text. It is `{ edition, url | shelfmark }`: `edition` is required, and at least one of `url` (an `https` URL of the scan that was read) or `shelfmark` is required; both may be given. `LOC-VERIFIED-FIELDS` requires this of every `verified` locator, at every lifecycle, in place of the earlier check that the text was not blank. The schema refuses a free-text value on any locator.

**Context:** ADR 0003 §4 and the constitution (Principle VI) already said what a consulted copy is: "exact edition + scan URL or shelfmark". The gate could check only that something had been typed, so a verified locator could name a library without an edition, or an edition without saying which copy was read. Spec 001 deferred the choice between structured fields and free text as T109.

**Alternatives considered:** keeping free text and searching it for a URL or a shelfmark-like string. Rejected: a shelfmark has no fixed form, and a URL in a sentence about the edition is not the copy's address, so the check would guess. Requiring both a URL and a shelfmark. Rejected: a manuscript read in the reading room has no scan, and a scan seen online may have no shelfmark recorded.

**Consequences:**

- readers see the consulted copy as one line, the edition, then the scan URL, then the shelfmark; the public projection carries only those three parts;
- the link checker reads `consulted_copy.url` directly, and archives only that URL; a URL typed in the edition or the shelfmark is not checked;
- no record under `content/` carried a consulted copy when this was decided (all 25 locators were `pending`), so nothing was migrated; test fixtures and the synthetic registry were converted.

**Evidence:** `tests/registry/unit/locators.test.ts` (a valid copy; a missing or blank edition; neither a URL nor a shelfmark; an `http` or malformed URL; free text on a verified locator), `tests/registry/unit/consulted-copy-schema.test.ts`, `tests/registry/unit/consulted-copy-project.test.ts`, `tests/essays/unit/citations.test.ts`, `tests/linkcheck/collect.test.ts` and `archive.test.ts`; two named mutations in `tests/registry/support/mutations.ts`, both caught.

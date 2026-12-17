# Confluence entry: Decision Log (page 12648509)

Not yet published. To be appended after the last entry on the live page, with the next free number (`README.md`, "Pending Decision Log entries have no number").

### TC-D??? — nine senses of continuity, kept apart; the project's guiding question

**Date:** 17 December 2026    
**Status:** Accepted (decided by the author) · **ADR:** 0033 · **Amends:** `FRAMEWORK.md` rule 6 and "Values and position"; constitution 1.3.0 → 1.4.0 · **Jira:** TCX-66 (epic)

**Decision:** the framework's rule 6 ("Name the definition") now lists nine senses of "continuity": territorial, demographic, linguistic, toponymic, cartographic, political, legal, confessional and self-identified. Evidence for one sense is never evidence for another without an independent link, in either direction: a Roman name revived by decree (Cluj-Napoca, 1974) shows neither demographic nor political continuity. Terra Chartarum declares a guiding question under "Values and position": *When a territory survives but its political identity, the names given to it and to its people, its boundaries and its maps change, what is preserved?* It is optional for any essay, and never replaces an essay's own question.

- **Not dimensions:** the 13 analytical dimensions are unchanged.
- **Data:** an optional Evidence field `continuity` (vocabulary `continuity_sense`), enum-checked, not required; CND unchanged.
- **First answers:** Trench A v2 (five continuities: place, people, name, map, authority), then the Romanian-emergence module, then the Transylvania flagship.

**Context:** the second external review of Trench A asked what is preserved when a territory survives but everything said about it changes. The framework already defined the senses of continuity, but without the place, the name, the map or who rules.

**Alternatives considered:** a new framework section; new dimensions; the question in Principle I; one room; a required field; a field on CND attestations; four continuities in Trench A; no constitution change (rejected: `FRAMEWORK.md` makes a rule change a constitutional amendment).

**Consequences:** constitution 1.4.0; `GLOSSARY.md` gains **Continuity sense** and **Guiding question**; spec 013 uses five continuities; one TCX-66 story for the field; `/speckit-analyze` across the open specs.

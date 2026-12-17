import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { GLOSSARY_VOCABULARIES } from '../../../src/registry/glossary.js';
import { ANALYTICAL_DIMENSION_VALUES, CONTINUITY_SENSE_VALUES } from '../../../src/registry/schemas/shared.js';

/** The senses of "continuity" (FRAMEWORK.md epistemic rule 6, ADR 0033). */
describe('continuity_sense vocabulary', () => {
  it('has the nine senses of rule 6, each once', () => {
    expect([...CONTINUITY_SENSE_VALUES]).toEqual([
      'territorial',
      'demographic',
      'linguistic',
      'toponymic',
      'cartographic',
      'political',
      'legal',
      'confessional',
      'self_identified',
    ]);
    expect(new Set(CONTINUITY_SENSE_VALUES).size).toBe(9);
  });

  it('is a glossary vocabulary, so GLOSSARY.md must define every value', () => {
    expect(GLOSSARY_VOCABULARIES.continuity_sense).toBe(CONTINUITY_SENSE_VALUES);
  });

  it('names each sense in FRAMEWORK.md rule 6', () => {
    const rule = readFileSync('FRAMEWORK.md', 'utf8').split('\n').find((l) => l.startsWith('6. **Name the definition.**')) ?? '';
    for (const sense of CONTINUITY_SENSE_VALUES) expect(rule.toLowerCase(), sense).toContain(sense.replace('_', '-'));
  });

  it('is not the analytical dimensions under another name (ADR 0033 §3)', () => {
    expect(CONTINUITY_SENSE_VALUES).not.toEqual(ANALYTICAL_DIMENSION_VALUES);
    expect(CONTINUITY_SENSE_VALUES as readonly string[]).not.toContain('social_demographic');
  });
});

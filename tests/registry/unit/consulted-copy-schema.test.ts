import { describe, expect, it } from 'vitest';
import { schemaFor } from '../../../src/registry/schemas/index.js';
import { evidence } from '../support/builders.js';

/*
 * T109 (decided by the author on 2026-12-01, ADR 0003 §4 amendment): a locator's consulted copy is
 * `{ edition, url | shelfmark }`, no longer free text. The schema takes types only, as for every
 * family; LOC-VERIFIED-FIELDS judges what a verified locator must carry.
 */
const parse = (consulted_copy: unknown) => {
  const { file: _file, ...data } = evidence(1, { locator: { value: 'p. 1', state: 'pending', proposed_by: 'person', consulted_copy } });
  return schemaFor('evidence').safeParse(data);
};

describe('the consulted copy in the evidence schema (T109)', () => {
  it('loads an edition with a scan URL or a shelfmark', () => {
    expect(parse({ edition: 'Venice 1548', url: 'https://example.org/scan/1' }).success).toBe(true);
    expect(parse({ edition: 'Venice 1548', shelfmark: 'BCU Cluj Ms 1234' }).success).toBe(true);
  });

  it('still loads a partial copy, so the rule (not the loader) says what is missing', () => {
    expect(parse({ url: 'https://example.org/scan/1' }).success).toBe(true);
  });

  it('refuses the old free-text form', () => {
    expect(parse('Venice 1548, scan https://example.org/scan/1').success).toBe(false);
  });

  it('takes edition, url and shelfmark as text', () => {
    expect(parse({ edition: 1548 }).success).toBe(false);
    expect(parse({ edition: 'Venice 1548', url: 3 }).success).toBe(false);
    expect(parse({ edition: 'Venice 1548', shelfmark: ['a'] }).success).toBe(false);
  });
});

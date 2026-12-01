import { describe, expect, it } from 'vitest';
import { projectPublic } from '../../../src/registry/project.js';
import { evidence, record } from '../support/builders.js';

/*
 * T109: the consulted copy is `{ edition, url | shelfmark }`. The public projection is an allow-list,
 * so only those three parts reach readers; anything else written beside them stays in the registry.
 */
describe('the public projection of a consulted copy (T109)', () => {
  const copy = { edition: 'Venice 1548', url: 'https://example.org/scan/1', shelfmark: 'BCU Cluj Ms 1234', note: 'borrowed from a colleague' };
  const place = record('place', 1, { lifecycle: 'published', release: 'released' });
  const ev = evidence(1, {
    target: { entity: place.id },
    lifecycle: 'published',
    release: 'released',
    locator: { value: 'p. 1', state: 'verified', proposed_by: 'person', verified_by: 'V. Simion', verified_on: '2026-10-01', consulted_copy: copy },
  });
  const projected = projectPublic([place, ev]).find((r) => r.id === ev.id) as { locator?: { consulted_copy?: unknown } } | undefined;

  it('carries the edition, the scan URL and the shelfmark, and nothing else', () => {
    expect(projected?.locator?.consulted_copy).toEqual({ edition: 'Venice 1548', url: 'https://example.org/scan/1', shelfmark: 'BCU Cluj Ms 1234' });
  });
});

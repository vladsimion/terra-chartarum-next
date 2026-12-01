import { describe, expect, it } from 'vitest';
import { projectPublic } from '../../../src/registry/project.js';
import type { RegistryRecord } from '../../../src/registry/types.js';
import { evidence } from '../support/builders.js';
import { EV, OTHER_EV, registryWith } from '../support/essays.js';

/*
 * TCX-104 (ADR 0025 §5, ADR 0026 §2, ADR 0028 §4): what an essay's status panel may show reaches the
 * public projection, derived and with nothing private: the tier, the version and changelog, the
 * day it was last reviewed (no reviewer's name), the first-edition date of an inherited essay, and
 * counts of its open items.
 */
const ESSAY = 'tc:tc:essay:essay-000001';
const projected = (records: RegistryRecord[]) => projectPublic(records).find((r) => r.id === ESSAY)!;

describe('the public projection of an essay’s status', () => {
  it('carries the tier, version and changelog, without commits', () => {
    const log = [
      { version: 'v1', on: '2026-10-17', note: 'First edition.', commit: 'abc1234' },
      { version: 'v1.1', on: '2026-11-01', note: 'Corrections.' },
    ];
    const essay = projected(registryWith('Publish', { tier: 'essay', version: 'v1.1', changelog: log }));
    expect(essay.tier).toBe('essay');
    expect(essay.version).toBe('v1.1');
    expect(essay.changelog).toEqual([
      { version: 'v1', on: '2026-10-17', note: 'First edition.' },
      { version: 'v1.1', on: '2026-11-01', note: 'Corrections.' },
    ]);
  });

  it('gives the day of the latest sign-off as last_reviewed, and no reviewer', () => {
    const signoffs = { historical: { by: 'Hist Reviewer', on: '2026-10-10' }, cartographic: { by: 'Carto Reviewer', on: '2026-10-11' }, data: { by: 'Data Reviewer', on: '2026-10-12' } };
    const essay = projected(registryWith('Publish', { signoffs }));
    expect(essay.last_reviewed).toBe('2026-10-12');
    expect(essay.signoffs).toBeUndefined();
    expect(JSON.stringify(essay)).not.toMatch(/Reviewer/);
  });

  it('gives an inherited essay its first-edition date, and keeps its old address private', () => {
    const inherited = { tier: 'inherited', legacy_url: '/essays/x/', first_published_on: '2025-03-01', signoffs: { inheritance: { by: 'Vlad Simion', on: '2026-12-01' } } };
    const essay = projected(registryWith('Publish', inherited));
    expect(essay.first_published_on).toBe('2025-03-01');
    expect(essay.legacy_url).toBeUndefined();
    expect(essay.last_reviewed).toBe('2026-12-01');
  });

  it('counts open items: pending locators, untagged registered claims, open questions, undeclared figures', () => {
    // EV is cited with a pending locator (the builder's default); OTHER_EV is cited, verified, untagged, keyed
    const other = evidence(2, {
      lifecycle: 'published',
      release: 'released',
      analytical_dimensions: undefined,
      locator: { value: 'p. 3', state: 'verified', verified_by: 'A', verified_on: '2026-10-01', consulted_copy: { edition: 'ed. 1', shelfmark: 'BCU Cluj Ms 1' } },
    });
    const records = registryWith('Publish', { evidence: [EV, OTHER_EV], key_claims: [EV, OTHER_EV], open_questions: ['Who engraved the plate?', 'When was it recut?'] });
    expect(projected([...records, other]).open_items).toEqual({ pending_locators: 1, untagged_claims: 1, open_questions: 2, undeclared_figures: 0 });
  });

  it('counts an inherited essay’s figures that still lack their declaration', () => {
    const inherited = {
      tier: 'inherited',
      legacy_url: '/essays/x/',
      first_published_on: '2025-03-01',
      interactions: [{ id: 'legacy-compare-slider-1', component: 'compare-slider' }, { id: 'i1', question: 'q', evidence: [EV], interpretation: 'i' }],
    };
    expect(projected(registryWith('Publish', inherited)).open_items).toMatchObject({ undeclared_figures: 1 });
  });
});

import { describe, expect, it } from 'vitest';
import { statusPanel } from '../../../src/essays/status.js';

/*
 * TCX-104 (ADR 0025 §5–§6, ADR 0026 §2, ADR 0028 §4): the reader's status panel. It names the tier,
 * the version and its date, the last review and the open items; an inherited essay carries its
 * banner; superseded versions link to their own pages. It never shows a claim's rating.
 */
const base = { id: 'tc:tc:essay:essay-000001', family: 'essay', slug: 'frontier', title: 'Frontier', published_on: '2026-10-17' };

describe('statusPanel', () => {
  it('names each tier for readers', () => {
    expect(statusPanel({ ...base, tier: 'field_note' }).tierLabel).toBe('Field note');
    expect(statusPanel({ ...base, tier: 'essay' }).tierLabel).toBe('Essay');
    expect(statusPanel({ ...base, tier: 'research_essay' }).tierLabel).toBe('Research essay');
    expect(statusPanel({ ...base, tier: 'inherited' }).tierLabel).toBe('Inherited from the first edition');
  });

  it('shows the version, its date and the last review', () => {
    const panel = statusPanel({ ...base, tier: 'essay', version: 'v1.1', changelog: [{ version: 'v1', on: '2026-10-17', note: 'First.' }, { version: 'v1.1', on: '2026-11-02', note: 'Corrections.' }], last_reviewed: '2026-10-12' });
    expect(panel.version).toEqual({ label: 'v1.1', on: '2026-11-02' });
    expect(panel.lastReviewed).toBe('2026-10-12');
  });

  it('carries the inherited banner, with the first-edition date', () => {
    const panel = statusPanel({ ...base, tier: 'inherited', first_published_on: '2025-03-01' });
    expect(panel.banner).toBe('Inherited from the first edition (first published 2025-03-01). Not yet reviewed under the current editorial standards.');
    expect(statusPanel({ ...base, tier: 'essay' }).banner).toBeNull();
  });

  it('lists only the open items there are, in words', () => {
    const panel = statusPanel({ ...base, tier: 'essay', open_items: { pending_locators: 2, untagged_claims: 0, open_questions: 1, undeclared_figures: 0 } });
    expect(panel.openItems).toEqual(['2 locators not yet verified against the page', '1 open research question']);
    expect(statusPanel({ ...base, tier: 'essay', open_items: { pending_locators: 0, untagged_claims: 0, open_questions: 0, undeclared_figures: 0 } }).openItems).toEqual([]);
  });

  it('words the other open items, singular and plural', () => {
    const panel = statusPanel({ ...base, tier: 'inherited', open_items: { pending_locators: 1, untagged_claims: 3, open_questions: 2, undeclared_figures: 1 } });
    expect(panel.openItems).toEqual([
      '1 locator not yet verified against the page',
      '3 claims not yet tagged with their analytical dimensions',
      '2 open research questions',
      '1 interactive figure from the first edition not yet rebuilt',
    ]);
  });

  it('links each superseded version to its own page, newest first, and not the current one', () => {
    const changelog = [
      { version: 'v1', on: '2026-10-17', note: 'First.' },
      { version: 'v2', on: '2026-11-20', note: 'Argument revised.' },
      { version: 'v2.1', on: '2026-11-25', note: 'Corrections.' },
    ];
    const panel = statusPanel({ ...base, tier: 'essay', version: 'v2.1', changelog });
    expect(panel.history).toEqual([
      { version: 'v2.1', on: '2026-11-25', note: 'Corrections.', href: null },
      { version: 'v2', on: '2026-11-20', note: 'Argument revised.', href: '/essays/frontier/v2/' },
      { version: 'v1', on: '2026-10-17', note: 'First.', href: '/essays/frontier/v1/' },
    ]);
  });

  it('never carries a rating, whatever the tier', () => {
    for (const tier of ['field_note', 'essay', 'research_essay', 'inherited']) {
      const text = JSON.stringify(statusPanel({ ...base, tier, confidence: 'secure' }));
      for (const word of ['secure', 'probable', 'possible', 'conjectural', 'confidence']) expect(text).not.toContain(word);
    }
  });
});

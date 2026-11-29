import { describe, expect, it } from 'vitest';
import { previewPatches, selectUsedRecords, stripMapFigures } from '../../../src/essays/preview.js';
import { record } from '../../registry/support/builders.js';

/*
 * Spec 009 T004 (contracts/review-tooling.md, `essay:preview`): the preview of a held essay is built from
 * a temporary registry copy in which the essay and the records it uses are marked released. These tests
 * drive the pure part, over records in memory; the script only copies files and runs the build.
 */
const id = (family: string, n: number) => record(family, n).id;

describe('selectUsedRecords', () => {
  const essay = record('essay', 1, {
    slug: 'a-held-essay',
    maps: [id('map', 1), id('map', 2)],
    evidence: [id('evidence', 1)],
    sources: [id('source', 1)],
    bibliography: [id('bibliography_entry', 1)],
  });
  const records = [
    essay,
    // a shown map's maker and its own bibliography entries must be released with it, or the public
    // map record links to a held one (research R10, spec 009 A1)
    record('map', 1, { makers: [id('cartographer', 1)], bibliography: [id('bibliography_entry', 4)] }),
    record('map', 2),
    record('map', 3, { makers: [id('cartographer', 2)], bibliography: [id('bibliography_entry', 5)] }),
    record('cartographer', 1),
    record('cartographer', 2),
    record('bibliography_entry', 4),
    record('bibliography_entry', 5),
    // the evidence's source is not among the essay's own `sources`, and that source has its own entry
    record('evidence', 1, { source: id('source', 2) }),
    record('source', 1),
    record('source', 2, { entry: id('bibliography_entry', 2) }),
    record('bibliography_entry', 1),
    record('bibliography_entry', 2),
    record('bibliography_entry', 3),
  ];

  it('is the essay, its maps, evidence, sources and entries, and each evidence record\'s source and that source\'s entry', () => {
    const used = selectUsedRecords(records, 'a-held-essay');
    expect([...used].sort()).toEqual(
      [
        essay.id,
        id('map', 1),
        id('map', 2),
        id('evidence', 1),
        id('source', 1),
        id('source', 2),
        id('bibliography_entry', 1),
        id('bibliography_entry', 2),
        id('cartographer', 1),
        id('bibliography_entry', 4),
      ].sort(),
    );
  });

  it('releases a shown map\u2019s makers and its own bibliography entries, and nothing from a map it does not show', () => {
    const used = selectUsedRecords(records, 'a-held-essay');
    expect(used.has(id('cartographer', 1)), 'the maker of a shown map').toBe(true);
    expect(used.has(id('bibliography_entry', 4)), 'a shown map\u2019s own entry').toBe(true);
    expect(used.has(id('cartographer', 2)), 'the maker of a map the essay does not show').toBe(false);
    expect(used.has(id('bibliography_entry', 5)), 'an unshown map\u2019s entry').toBe(false);
  });

  it('leaves out the maker and entries of a map omitted with --without', () => {
    const used = selectUsedRecords(records, 'a-held-essay', [id('map', 1)]);
    expect(used.has(id('map', 1))).toBe(false);
    expect(used.has(id('cartographer', 1)), 'the omitted map\u2019s maker').toBe(false);
    expect(used.has(id('bibliography_entry', 4)), 'the omitted map\u2019s entry').toBe(false);
  });
});

describe('previewPatches', () => {
  const essay = record('essay', 1, { slug: 'a-held-essay', stage: 'Draft', lifecycle: 'verified', maps: [id('map', 1)] });
  const records = [essay, record('map', 1), record('map', 2)];
  const today = '2026-01-01';
  const patches = previewPatches(records, 'a-held-essay', today);

  it('marks the essay as published at the Publish stage, with every placeholder stamped as a preview', () => {
    expect(patches[essay.id]).toMatchObject({
      stage: 'Publish',
      lifecycle: 'published',
      release: 'released',
      design_qa_passed: true,
      published_on: today,
      signoffs: {
        historical: { by: 'preview', on: today },
        cartographic: { by: 'preview', on: today },
        data: { by: 'preview', on: today },
      },
    });
    const history = patches[essay.id]!.stage_history as { stage: string; on: string; by: string }[];
    expect(history.map((h) => h.stage)).toEqual(['Concept', 'Corpus', 'Research', 'Outline', 'Draft', 'Build', 'Design QA', 'Publish']);
    expect(history.every((h) => h.by === 'preview' && h.on === today)).toBe(true);
  });

  it('stamps the review freeze fourteen days back, so no tier’s cooling-off applies to a preview (ADR 0025 §4)', () => {
    expect(patches[essay.id]!.review_frozen_on).toBe('2025-12-18');
  });

  it('keeps the stages the essay really reached, and stamps only the rest as a preview', () => {
    const reached = [
      { stage: 'Concept', on: '2025-05-01', by: 'A. Editor' },
      { stage: 'Corpus', on: '2025-05-02', by: 'A. Editor' },
      { stage: 'Research', on: '2025-05-03', by: 'A. Editor' },
    ];
    const patch = previewPatches([{ ...essay, stage: 'Research', stage_history: reached }, ...records.slice(1)], 'a-held-essay', today)[essay.id]!;
    const history = patch.stage_history as { stage: string; on: string; by: string }[];
    expect(history.slice(0, 3)).toEqual(reached);
    expect(history.slice(3).every((h) => h.by === 'preview' && h.on === today)).toBe(true);
    expect(history.map((h) => h.stage).at(-1)).toBe('Publish');
  });

  it('stamps an inherited essay with the inheritance sign-off it needs, not the three QA ones (ADR 0026 §2)', () => {
    const inherited = { ...essay, tier: 'inherited', legacy_url: '/essays/a/', first_published_on: '2025-01-01' };
    const patch = previewPatches([inherited, ...records.slice(1)], 'a-held-essay', today)[essay.id]!;
    expect(patch.signoffs).toEqual({ inheritance: { by: 'preview', on: today } });
  });

  it('stamps a tier confirmation as a preview only when the editor has not confirmed one', () => {
    expect(patches[essay.id]!.tier_confirmed).toEqual({ by: 'preview', on: today });
    const confirmed = { ...essay, tier: 'essay', tier_confirmed: { by: 'Vlad Simion', on: '2026-11-29' } };
    expect(previewPatches([confirmed, ...records.slice(1)], 'a-held-essay', today)[essay.id]).not.toHaveProperty('tier_confirmed');
  });

  it('keeps a version the essay already has, and otherwise stamps a preview v1 (ADR 0025 §5)', () => {
    expect(patches[essay.id]).toMatchObject({ version: 'v1', changelog: [{ version: 'v1', on: today, note: 'Preview build; not a publication.' }] });
    const versioned = { ...essay, version: 'v2', changelog: [{ version: 'v2', on: '2025-06-01', note: 'Real.' }] };
    expect(previewPatches([versioned, ...records.slice(1)], 'a-held-essay', today)[essay.id]).not.toHaveProperty('version');
  });

  it('publishes and releases each used record, and says nothing about any other', () => {
    expect(patches[id('map', 1)]).toEqual({ lifecycle: 'published', release: 'released' });
    expect(Object.keys(patches).sort()).toEqual([essay.id, id('map', 1)].sort());
  });
});

describe('previewPatches with a map left out (a stone that drops to source-only)', () => {
  const essay = record('essay', 1, { slug: 'a-held-essay', maps: [id('map', 1), id('map', 2)] });
  const records = [essay, record('map', 1), record('map', 2)];
  const patches = previewPatches(records, 'a-held-essay', '2026-01-01', { without: ['map-2'] });

  it('removes the map from the essay\'s maps and does not release it', () => {
    expect(patches[essay.id]!.maps).toEqual([id('map', 1)]);
    expect(Object.keys(patches)).not.toContain(id('map', 2));
    expect(patches[id('map', 1)]).toEqual({ lifecycle: 'published', release: 'released' });
  });

  it('is an error to leave out a map the essay does not use', () => {
    expect(() => previewPatches(records, 'a-held-essay', '2026-01-01', { without: ['map-9'] })).toThrow(/map-9/);
  });
});

describe('stripMapFigures', () => {
  const gone = 'tc:tc:map:map-000002';
  const kept = 'tc:tc:map:map-000001';

  it('removes the figure of each named map, in either self-closing spelling, and nothing else', () => {
    const body = [
      'First paragraph.',
      '',
      `<MapFigure map="${kept}" />`,
      '',
      `<MapFigure map="${gone}"/>`,
      'Text that follows a figure.',
      `<MapFigure   map="${gone}"   />`,
      `A claim.<Cite evidence="tc:tc:evidence:evidence-000001" />`,
    ].join('\n');
    const out = stripMapFigures(body, [gone]);
    expect(out).toContain(`<MapFigure map="${kept}" />`);
    expect(out).not.toContain(gone);
    expect(out).toContain('Text that follows a figure.');
    expect(out).toContain('<Cite evidence="tc:tc:evidence:evidence-000001" />');
    expect(out.match(/<MapFigure/g)).toHaveLength(1);
  });
});

describe('an essay that does not exist', () => {
  const records = [record('essay', 1, { slug: 'a-held-essay' })];

  it('is a clear error naming the slug, for the selection and for the patches alike', () => {
    expect(() => selectUsedRecords(records, 'no-such-essay')).toThrow(/no essay with the slug no-such-essay/);
    expect(() => previewPatches(records, 'no-such-essay', '2026-01-01')).toThrow(/no essay with the slug no-such-essay/);
  });
});


import { describe, expect, it } from 'vitest';
import { convertLegacyBody } from '../../../src/migration/inherit-body.js';

/*
 * Spec 008 T047 (US5 scenario 3; ADR 0026 §2): an inherited essay keeps its prose word for word.
 * Only the first edition's own components change: sections become headings, essay links become
 * links, and each interactive island becomes an <Interaction> with a static equivalent, declared
 * by id and component only (exempt from Principle IV while inherited).
 */
const LEGACY = `---
title: A Test
releaseAt: '2025-01-01'
---

import Section from '../../components/Section.astro';
import CompareSlider from '../../components/islands/CompareSlider.astro';
import PlateStateExplorer from '../../components/islands/PlateStateExplorer.astro';

Read beside <EssayLink slug="speculum">Speculum Chartarum</EssayLink> first.

<Section id="plate-not-file" title="A plate is not a file" rooms={['archive', 'map']}>

The plate cracked, and the crack was mended.

<CompareSlider
  beforeLabel="First plate · 1579"
  afterLabel="Second plate · 1587"
  caption="A visual comparison, not a measurement."
>
  <img src="/images/a.jpg" alt="The world map from the first plate" />
  <img src="/images/b.jpg" alt="The world map from the second plate" />
</CompareSlider>

</Section>

<Section
  id="wear-writes"
  title="Wear writes itself"
  rooms={['archive']}
>

<PlateStateExplorer />

Wear is legible.

</Section>
`;

describe('convertLegacyBody', () => {
  const { body, interactions } = convertLegacyBody(LEGACY);

  it('drops the frontmatter and the imports', () => {
    expect(body).not.toContain('releaseAt');
    expect(body).not.toMatch(/^import /m);
  });

  it('turns each Section into a second-level heading, opening tags on one line or several, and drops the closing tags', () => {
    expect(body).toContain('## A plate is not a file');
    expect(body).toContain('## Wear writes itself');
    expect(body).not.toContain('<Section');
    expect(body).not.toContain('</Section>');
  });

  it('turns an EssayLink into a plain link to the essay', () => {
    expect(body).toContain('[Speculum Chartarum](/essays/speculum/)');
    expect(body).not.toContain('EssayLink');
  });

  it('keeps the prose word for word', () => {
    for (const line of ['The plate cracked, and the crack was mended.', 'Wear is legible.', 'Read beside', 'first.']) expect(body).toContain(line);
  });

  it('replaces each island, with or without children, by a declared Interaction with stable ids', () => {
    expect(interactions).toEqual([
      { id: 'legacy-compare-slider-1', component: 'compare-slider' },
      { id: 'legacy-plate-state-explorer-1', component: 'plate-state-explorer' },
    ]);
    expect(body).toContain('<Interaction id="legacy-compare-slider-1">');
    expect(body).toContain('<Interaction id="legacy-plate-state-explorer-1">');
    expect(body).not.toContain('CompareSlider');
    expect(body).not.toContain('<img');
  });

  it('gives each island a static equivalent from its caption, labels and image descriptions', () => {
    const slider = body.slice(body.indexOf('legacy-compare-slider-1'), body.indexOf('</Interaction>'));
    expect(slider).toContain('not yet rebuilt');
    expect(slider).toContain('A visual comparison, not a measurement.');
    expect(slider).toContain('First plate · 1579');
    expect(slider).toContain('Second plate · 1587');
    expect(slider).toContain('The world map from the first plate');
    expect(slider).toContain('The world map from the second plate');
  });

  it('numbers repeated islands of one component in order', () => {
    const twice = convertLegacyBody('<CartometryChart />\n\nText.\n\n<CartometryChart caption="Again" />\n');
    expect(twice.interactions.map((i) => i.id)).toEqual(['legacy-cartometry-chart-1', 'legacy-cartometry-chart-2']);
  });

  it('is deterministic', () => {
    expect(convertLegacyBody(LEGACY)).toEqual(convertLegacyBody(LEGACY));
  });

  it('leaves the successor body tags it does not own alone', () => {
    const kept = convertLegacyBody('<MapFigure map="tc:tc:map:age-ort1-1570" />\n');
    expect(kept.body).toContain('<MapFigure map="tc:tc:map:age-ort1-1570" />');
    expect(kept.interactions).toEqual([]);
  });
});

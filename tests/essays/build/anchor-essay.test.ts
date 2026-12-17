import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { parse, type HTMLElement } from 'node-html-parser';
import { beforeAll, describe, expect, it } from 'vitest';
import { loadRegistry } from '../../../src/registry/load.js';
import { stageAtLeast } from '../../../src/registry/stages.js';

/*
 * Spec 009 T036 (US1): what the anchor essay's own page must show, read from the preview build, which
 * is the only way to see a held essay as a reader will (contracts/review-tooling.md). The body is
 * ported section by section from T038 on, so these run from the Draft stage, where the body is
 * complete; before that the essay has no body to build and the whole file waits.
 *
 * The preview build is a real `npm run essay:preview`: it copies the registry, marks the essay and
 * what it uses released, builds into dist-anchor and throws the copy away. It takes a minute, so it
 * runs once for the file.
 */
const PAGE = 'dist-anchor/essays/dacia-lapidarium/index.html';
const STONES = 13;
const PITS = ['sarmizegetusa', 'apulum', 'napoca', 'drobeta'];
/** The six sections of the legacy essay, in its order, by the heading each carries. */
const SECTIONS = [
  /the church that is both/i,
  /the lapidarium, stone by stone/i,
  /the comparison desk/i,
  /below the wall, the trench/i,
  /section comparison/i,
  /the test pits/i,
];

const registry = await loadRegistry('.');
const essay = registry.records.find((r) => r.family === 'essay' && r.slug === 'dacia-lapidarium');
const ready = stageAtLeast(essay?.stage, 'Draft');

let html = '';
let root: HTMLElement;

describe.runIf(ready)('the anchor essay, built through essay:preview', () => {
  beforeAll(() => {
    /*
     * The preview must read the real registry, so `REGISTRY_ROOT` is cleared for the subprocess: a
     * global setup points it at a fixture registry for the suite, and the subprocess would inherit
     * it and look for this essay where it does not exist.
     */
    execFileSync('npm', ['run', 'essay:preview', '--', 'dacia-lapidarium'], {
      encoding: 'utf8',
      maxBuffer: 32 * 1024 * 1024,
      env: { ...process.env, REGISTRY_ROOT: '.' },
    });
    expect(existsSync(PAGE), `${PAGE} was not written by the preview build`).toBe(true);
    html = readFileSync(PAGE, 'utf8');
    root = parse(html);
  }, 600_000);

  it('shows the introduction and the six sections, in the legacy order', () => {
    const headings = root.querySelectorAll('h1, h2, h3').map((h) => h.textContent.replace(/\s+/g, ' ').trim());
    const found = SECTIONS.map((section) => headings.findIndex((h) => section.test(h)));
    for (const [i, at] of found.entries()) expect(at, `section ${i + 1} is missing`).toBeGreaterThanOrEqual(0);
    expect([...found].sort((a, b) => a - b), 'the sections are out of order').toEqual(found);
  });

  it('shows the thirteen stones, each as a plate', () => {
    expect(root.querySelectorAll('.stela-plate')).toHaveLength(STONES);
  });

  it('shows the four pits, thirteen cells each, every cell saying the corpus does not hold it yet', () => {
    const tables = root.querySelectorAll('table.pit');
    expect(tables.map((t) => t.getAttribute('data-pit'))).toEqual(PITS);
    for (const table of tables) {
      const rows = table.querySelectorAll('tbody tr');
      expect(rows).toHaveLength(13);
      for (const row of rows) expect(row.textContent).toContain('not yet corpus-backed');
    }
  });

  it('gives every map it shows one figure that links to its catalogue record', () => {
    const shown = (Array.isArray(essay?.maps) ? essay.maps : []).filter((m): m is string => typeof m === 'string');
    const figures = root.querySelectorAll('figure.map-figure, .map-figure');
    expect(figures.length, 'one figure per map the essay shows').toBe(shown.length);
    for (const figure of figures) {
      const href = figure.querySelector('a')?.getAttribute('href') ?? '';
      expect(href, 'a figure that does not link to the collection').toMatch(/^\/collection\/[a-z0-9-]+\/$/);
    }
  });

  it('gives each cited stone a source line with its note', () => {
    const notes = root.querySelectorAll('.note, .notes li');
    expect(notes.length, 'the cited stones print no notes').toBeGreaterThan(0);
    for (const note of notes) expect(note.textContent.trim().length).toBeGreaterThan(10);
  });

  it('never sends the reader to the Atlas or to a corpus layer', () => {
    /*
     * The essay's own article, not the whole document: the shell's navigation links to the Atlas and
     * to the Handbook on every page, which spec 002 owns and tests. What this rule is about is the
     * essay never sending a reader to a held layer (ADR 0002), so it is the article that must be clean.
     */
    const article = root.querySelector('article.essay');
    expect(article, 'no essay article on the page').not.toBeNull();
    expect(article!.innerHTML).not.toMatch(/href="\/atlas\//);
    expect(article!.innerHTML).not.toMatch(/tc:tc:layer:/);
    expect(article!.innerHTML).not.toMatch(/tc:tc:attestation:/);
  });

  it('leaves the satellite stone uncited, as the essay says it must', () => {
    const satellite = root.querySelectorAll('.stela-plate').find((p) => (p.getAttribute('data-stone') ?? '').includes('satell'));
    expect(satellite, 'no satellite stone on the page').not.toBeUndefined();
    expect(satellite!.innerHTML).not.toMatch(/class="[^"]*\bcite\b/);
  });

  it('ships no script of any kind, and no colour written into its drawings', () => {
    expect(root.querySelectorAll('script')).toHaveLength(0);
    expect(html).not.toMatch(/\sclient:[a-z]+/);
    expect(html).not.toMatch(/\son[a-z]+\s*=/i);
    expect(html).not.toMatch(/\.m?js\b/);
    for (const svg of root.querySelectorAll('svg')) expect(svg.outerHTML).not.toMatch(/#[0-9a-f]{3,8}\b/i);
  });

  // spec 013 US5-1 (register B2): the three section comparisons print their scores on 0–5, never percentages
  it('prints every section comparison on the 0–5 half-point scale, never as a percentage', () => {
    const tables = root.querySelectorAll('table.radar-values');
    expect(tables).toHaveLength(3);
    for (const table of tables) {
      expect(table.textContent).not.toContain('%');
      expect(table.querySelector('caption')?.textContent).toMatch(/scored 0–5/);
      for (const cell of table.querySelectorAll('tbody td')) {
        const value = cell.textContent.trim();
        expect(value, 'a score from 0 to 5, a half written .5').toMatch(/^(?:[0-4](?:\.5)?|5)$/);
      }
    }
  });

  /*
   * spec 013 US6 (T057): a clearer reading path. The essay's text is read in document order, headings,
   * paragraphs, list items, table cells and tables together, so "before" and "after" mean what a reader meets.
   */
  const SENSES = ['place', 'people', 'name', 'map', 'authority'] as const;
  const flow = () => root.querySelector('article.essay')!.querySelectorAll('h2, h3, h4, p, li, td, table');
  const text = (el: HTMLElement) => el.textContent.replace(/\s+/g, ' ').trim();
  const at = (pattern: RegExp) => flow().findIndex((el) => /^H[234]$/.test(el.tagName) && pattern.test(text(el)));
  const between = (from: number, to: number) => flow().slice(from + 1, to).filter((el) => el.tagName === 'P').map(text);

  // US6-1 (register C3)
  it('opens with an abstract of 100–150 words, before the opening section', () => {
    const brief = at(/^the church that is both$/i);
    const abstract = between(-1, brief).find((p) => /^Abstract\./.test(p));
    expect(abstract, 'no paragraph headed "Abstract." before "The church that is both"').toBeDefined();
    const words = abstract!.replace(/^Abstract\.\s*/, '').split(/\s+/).filter(Boolean).length;
    expect(words, `the abstract has ${words} words`).toBeGreaterThanOrEqual(100);
    expect(words, `the abstract has ${words} words`).toBeLessThanOrEqual(150);
  });

  // US6-2 (register C2): each Latin term of the two instruments carries an English gloss where it first appears
  it('glosses every Latin term of the two instruments in English where it first appears', () => {
    const terms = ['SEX·LECTIONES', 'ORDINATIO', 'LITTERAE', 'RESTITVTIO', 'CORRECTIO', 'RASVRA', 'VACAT',
      'QVINQVE·SIGILLA', 'MENSVRA', 'AVCTORITAS', 'NOMINA', 'LIMES', 'SILENTIVM'];
    const elements = flow().filter((el) => el.tagName !== 'TABLE' && el.tagName !== 'LI');
    for (const term of terms) {
      const first = elements.map(text).find((t) => new RegExp(`(^|[^A-Z·])${term}([^A-Z·]|$)`).test(t));
      expect(first, `${term} never appears`).toBeDefined();
      const gloss = new RegExp(`${term}\\s*(\\((?:the |it )[a-z ]+\\)| - the [A-Z][a-z]+ [A-Z][a-z]+)`);
      expect(first, `${term} first appears with no English gloss beside it`).toMatch(gloss);
    }
  });

  // US6-4 and FR-007 (register C5): still six sections, and the synthesis closes the last of them, before the site notes
  it('keeps six sections and ends the last with a synthesis, before the site notes', () => {
    const headings = flow().filter((el) => el.tagName === 'H2' && !(el.getAttribute('id') ?? '').startsWith('interaction-'));
    const brief = headings.findIndex((h) => SECTIONS[0]!.test(text(h)));
    const shed = headings.findIndex((h) => /^finds shed$/i.test(text(h)));
    expect(headings.slice(brief, shed).map(text), 'the sections between the introduction and Finds shed').toHaveLength(SECTIONS.length);
    const pits = at(/^the test pits$/i);
    const synthesis = at(/^what remains when the map disappears\?$/i);
    const lastPit = flow().reduce((last, el, i) => (el.tagName === 'TABLE' && el.classList.contains('pit') ? i : last), -1);
    expect(synthesis, 'no synthesis heading').toBeGreaterThan(-1);
    expect(synthesis, 'the synthesis is not inside the test pits, after the last pit').toBeGreaterThan(Math.max(pits, lastPit));
    expect(synthesis, 'the synthesis does not come before Finds shed').toBeLessThan(at(/^finds shed$/i));
    expect(synthesis, 'the synthesis does not come before the site notes').toBeLessThan(at(/^site notes$/i));
  });

  // US6-5 (register C9, FRAMEWORK.md rule 6, ADR 0033): five senses, named in the opening, kept apart in the synthesis
  it('names the five continuities in the opening and keeps them apart in the synthesis', () => {
    const opening = between(at(SECTIONS[0]!), at(SECTIONS[1]!));
    expect(opening.some((p) => SENSES.every((s) => new RegExp(`\\b${s}\\b`, 'i').test(p))),
      'no paragraph of the opening names place, people, name, map and authority together').toBe(true);
    const synthesis = between(at(/^what remains when the map disappears\?$/i), at(/^finds shed$/i));
    const lead = (sense: string) => synthesis.find((p) => new RegExp(`^(the )?${sense}\\b`, 'i').test(p));
    for (const sense of SENSES) expect(lead(sense), `the synthesis has no paragraph of its own for ${sense}`).toBeDefined();
    expect(lead('place'), 'the synthesis does not say the place is only touched').toMatch(/\btouched\b/i);
    expect(lead('people'), 'the synthesis does not leave the people unjudged').toMatch(/\bnot judged\b/i);
    for (const sense of ['name', 'map', 'authority']) {
      expect(lead(sense), `the synthesis hedges ${sense}, which the evidence bears on`).not.toMatch(/\b(not judged|touched)\b/i);
    }
  });

  // US6-6 (register C8): the Collatio III/IV question asks about the same emptiness, for different reasons
  it('asks at Collatio III/IV why two maps a decade apart leave the same territory empty for different reasons', () => {
    const question = root.querySelector('#interaction-hereford-against-vesconte');
    expect(question, 'no Hereford-against-Vesconte interaction').not.toBeNull();
    expect(text(question!)).toMatch(/within a decade/i);
    expect(text(question!)).toMatch(/same territory empty/i);
    expect(text(question!)).toMatch(/different reasons/i);
  });

  /*
   * spec 013 US6-3 (register C4, T057 for the band): the secret century was laid down from 1916 to 1989, so the
   * core sample draws it as a band from 11.0 cm up to 3.7 cm, on the drawing's own scale (read from the
   * Satelles and Secretum layers, 0 and 11.0 cm), and labels it with its span in text, not colour alone.
   */
  it('draws the secret century in the core sample as a band from 11.0 to 3.7 cm, labelled 1916–1989', () => {
    const core = root.querySelector('figure[data-stone="core-sample"]') ?? undefined;
    expect(core, 'no core sample on the page').not.toBeUndefined();
    const layerTop = (id: string) => Number(core!.querySelector(`a[href="#stratum-${id}"] rect.plate-soil-pale`)?.getAttribute('y'));
    const surface = layerTop('satellite');
    const perCm = (layerTop('secret') - surface) / 11;
    expect(perCm, 'the core sample has no scale to read').toBeGreaterThan(0);
    const band = core!.querySelector('[data-band="1916-1989"]');
    expect(band, 'no 1916–1989 band in the core sample').not.toBeNull();
    const rect = band!.querySelector('rect');
    const top = Number(rect?.getAttribute('y'));
    const bottom = top + Number(rect?.getAttribute('height'));
    expect(top, 'the band does not start at 3.7 cm (1989)').toBeCloseTo(surface + 3.7 * perCm, 0);
    expect(bottom, 'the band does not end at 11.0 cm (1916)').toBeCloseTo(surface + 11 * perCm, 0);
    expect(band!.querySelector('text')?.textContent.replace(/\s+/g, ' ').trim()).toMatch(/^1916[–-]1989$/);
  });

  /*
   * spec 013 US3-3 (register A1, T030): the renaming dates stay as they are, Drobeta-Turnu Severin 1972 and
   * Cluj-Napoca 1974, and every paragraph that gives one cites its decree, one note per date it gives. The
   * stone and cell counts above stay at thirteen and four times thirteen (US3-4). Red until v2 adds the notes.
   */
  it('dates Drobeta-Turnu Severin 1972 and Cluj-Napoca 1974, each date with a source line', () => {
    const paragraphs = root.querySelectorAll('article.essay p').map((p) => ({ text: p.textContent.replace(/\s+/g, ' '), notes: p.querySelectorAll('sup.cite').length }));
    expect(paragraphs.some((p) => /Drobeta-Turnu Severin, 1972/.test(p.text)), 'Drobeta-Turnu Severin is no longer dated 1972').toBe(true);
    expect(paragraphs.some((p) => /Cluj-Napoca, 1974/.test(p.text)), 'Cluj-Napoca is no longer dated 1974').toBe(true);
    expect(paragraphs.some((p) => /Drobeta[^.;]{0,40}1974|Napoca[^.;]{0,40}1972/.test(p.text)), 'a renaming carries the other date').toBe(false);
    for (const p of paragraphs) {
      const dates = ['1972', '1974'].filter((year) => p.text.includes(year)).length;
      expect(p.notes, `"${p.text.slice(0, 80)}…" gives ${dates} renaming date(s) and cites ${p.notes}`).toBeGreaterThanOrEqual(dates);
    }
  });

  it('shows its status panel: a research essay at v1, with no rating anywhere in it (TCX-104)', () => {
    const panel = root.querySelector('[data-testid="essay-status"]');
    expect(panel, 'no status panel on the page').not.toBeNull();
    const text = panel!.textContent.replace(/\s+/g, ' ');
    expect(text).toContain('Research essay');
    const fields = panel!.querySelectorAll('dd').map((dd) => dd.textContent.replace(/\s+/g, ' ').trim());
    expect(fields.some((f) => /^v1\b/.test(f)), `no v1 among ${fields.join(' | ')}`).toBe(true);
    expect(text).not.toMatch(/\b(secure|probable|possible|conjectural|unsupported|confidence)\b/i);
    expect(root.querySelector('[data-testid="inherited-banner"]')).toBeNull();
  });

  it('stands in Border first and Archive after it', () => {
    // the article's own room links; the shell's navigation carries a `/rooms/` index link of its own
    const rooms = root.querySelectorAll('article.essay a[href^="/rooms/"]').map((a) => a.getAttribute('href'));
    expect(rooms[0]).toBe('/rooms/border/');
    expect(rooms).toContain('/rooms/archive/');
  });
});

describe.runIf(!ready)('the anchor essay, while its body is still being ported', () => {
  it('is before Draft, which is why the page above is not built or checked yet', () => {
    expect(essay, 'the essay record does not exist').toBeDefined();
    expect(stageAtLeast(essay?.stage, 'Draft')).toBe(false);
  });

  it('has a body file to port into, beside the record', () => {
    const file = String(essay?.file ?? '').replace(/\.yaml$/, '.mdx');
    expect(existsSync(file), `${file} is missing`).toBe(true);
  });
});

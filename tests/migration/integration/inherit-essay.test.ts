import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { main } from '../../../src/registry/cli.js';
import { writeRegistry } from '../../registry/support/disk.js';
import { world } from '../../registry/support/essays.js';
import { DATE, SHA, copyFixture, edit } from '../support/run.js';

/*
 * Spec 008 T048 (US5 scenarios 1, 2, 4, 5; ADR 0026): `registry inherit-essay` stages a published
 * first-edition essay at Concept with its screen report, and `--apply` adds it without overwriting.
 */
async function run(args: string[]) {
  let out = '';
  let err = '';
  const code = await main(['inherit-essay', ...args], { stdout: (s) => (out += s), stderr: (s) => (err += s) });
  return { code, out, err };
}

const QUESTION = 'What did the forts of the province defend?';
const AUTHOR = 'Vlad Simion';

/** The fixture snapshot, with `forts` linking one known map and one unknown, carrying an island and a legacy accent. */
function snapshot(): string {
  const dir = copyFixture();
  edit(dir, 'src/content/essays/forts.mdx', (t) =>
    t
      .replace("room: map\n", "room: map\nsecondaryRooms: [border]\npublishedAt: '2024-12-20'\naccent: '#b78d62'\n")
      .replace(
        'Body text.',
        'Body text, with [a record](/collection/map-000001/) and [another](/collection/nowhere/).\n\n<CompareSlider caption="Two plates." />\n',
      ),
  );
  return dir;
}

const registry = () => writeRegistry(world());
const staging = () => mkdtempSync(path.join(tmpdir(), 'inherit-stage-'));
const args = (snap: string, root: string, out: string, ...more: string[]) => [
  'forts', '--snapshot', snap, '--question', QUESTION, '--author', AUTHOR, '--out', out, '--dir', root, '--sha', SHA, '--date', DATE, ...more,
];
const essayFiles = (dir: string) => (existsSync(path.join(dir, 'content/essay')) ? readdirSync(path.join(dir, 'content/essay')).sort() : []);

describe('registry inherit-essay', () => {
  it('stages a held Concept record of tier inherited with its first-edition address, date, rooms and maps', async () => {
    const out = staging();
    const { code, out: text } = await run(args(snapshot(), registry(), out));
    expect(code, text).toBe(0);
    expect(essayFiles(out)).toEqual(['essay-000001.mdx', 'essay-000001.yaml']);
    const essay = parse(readFileSync(path.join(out, 'content/essay/essay-000001.yaml'), 'utf8'));
    expect(essay).toMatchObject({
      id: 'tc:tc:essay:essay-000001',
      family: 'essay',
      title: 'Forts of the Province',
      slug: 'forts',
      stage: 'Concept',
      lifecycle: 'proposed',
      release: 'held',
      tier: 'inherited',
      legacy_url: '/essays/forts/',
      first_published_on: '2024-12-20',
      question: QUESTION,
      authors: [AUTHOR],
      rooms: { primary: 'tc:tc:room:map', secondary: ['tc:tc:room:border'] },
      maps: ['tc:tc:map:map-000001'],
      interactions: [{ id: 'legacy-compare-slider-1', component: 'compare-slider' }],
    });
    expect(essay.tier_confirmed).toBeUndefined();
    expect(essay.stage_history).toEqual([{ stage: 'Concept', on: expect.any(String), by: AUTHOR }]);
    expect(readFileSync(path.join(out, 'content/essay/essay-000001.mdx'), 'utf8')).toContain('<Interaction id="legacy-compare-slider-1">');
  });

  it('adds the maps the import recorded for the essay in migration/essay-links.json, after the ones the body links to', async () => {
    const root = writeRegistry([...world(), { ...world().find((r) => r.family === 'map')!, id: 'tc:tc:map:map-000002', file: 'content/map/map-000002.yaml', slug: 'map-000002' }]);
    mkdirSync(path.join(root, 'migration'), { recursive: true });
    // the shape `src/migration/essay-links.ts` writes: essays keyed by slug
    const links = { essays: { forts: { maps: ['tc:tc:map:map-000002', 'tc:tc:map:map-000001', 'tc:tc:map:map-999999'], layers: [], collections: [], places: [], cartographers: [] } } };
    writeFileSync(path.join(root, 'migration/essay-links.json'), JSON.stringify(links));
    const out = staging();
    expect((await run(args(snapshot(), root, out))).code).toBe(0);
    expect(parse(readFileSync(path.join(out, 'content/essay/essay-000001.yaml'), 'utf8')).maps).toEqual(['tc:tc:map:map-000001', 'tc:tc:map:map-000002']);
    const screen = JSON.parse(readFileSync(path.join(out, 'migration/inherited/forts/screen.json'), 'utf8'));
    expect(screen.unknown_links).toEqual(['/collection/nowhere/', 'tc:tc:map:map-999999']);
  });

  it('falls back to releaseAt when the essay has no publishedAt', async () => {
    const snap = copyFixture();
    const out = staging();
    expect((await run(args(snap, registry(), out))).code).toBe(0);
    expect(parse(readFileSync(path.join(out, 'content/essay/essay-000001.yaml'), 'utf8')).first_published_on).toBe('2025-01-01');
  });

  it('writes the screen report and an empty conflict log', async () => {
    const out = staging();
    await run(args(snapshot(), registry(), out));
    const screen = JSON.parse(readFileSync(path.join(out, 'migration/inherited/forts/screen.json'), 'utf8'));
    expect(screen).toMatchObject({
      slug: 'forts',
      snapshot: { sha: SHA, date: DATE },
      published: true,
      contested_origin: 'for the editor to decide (ADR 0026 §4)',
      maps: [{ id: 'tc:tc:map:map-000001', rights: { licence: 'CC-BY-4.0' } }],
      unknown_links: ['/collection/nowhere/'],
      islands: [{ id: 'legacy-compare-slider-1', component: 'compare-slider' }],
      dropped: { accent: '#b78d62' },
    });
    expect(screen.words).toBeGreaterThan(0);
    expect(JSON.parse(readFileSync(path.join(out, 'migration/inherited/forts/conflicts.json'), 'utf8'))).toEqual([]);
  });

  it('refuses an essay the first edition had not released, says it enters as a draft, and writes nothing', async () => {
    const out = staging();
    const { code, err } = await run(['held-essay', ...args(snapshot(), registry(), out).slice(1)]);
    expect(code).toBe(2);
    expect(err).toMatch(/essay-tier draft/);
    expect(essayFiles(out)).toEqual([]);
  });

  it('needs a question and an author, and a snapshot essay that exists', async () => {
    const without = (flag: string) => args(snapshot(), registry(), staging()).filter((_, i, all) => all[i] !== flag && all[i - 1] !== flag);
    expect((await run(without('--question'))).code).toBe(2);
    expect((await run(without('--author'))).code).toBe(2);
    expect((await run(['nowhere', ...args(snapshot(), registry(), staging()).slice(1)])).code).toBe(2);
  });

  it('applies into the registry, which then passes the gate; a second apply adds nothing', async () => {
    const root = registry();
    const snap = snapshot();
    expect((await run(args(snap, root, staging(), '--apply'))).code).toBe(0);
    expect(essayFiles(root)).toEqual(['essay-000001.mdx', 'essay-000001.yaml']);
    expect(existsSync(path.join(root, 'migration/inherited/forts/screen.json'))).toBe(true);
    let check = '';
    expect(await main(['check', '--dir', root, '--out', path.join(root, 'reports')], { stdout: (s) => (check += s), stderr: (s) => (check += s) }), check).toBe(0);
    const again = await run(args(snap, root, staging(), '--apply'));
    expect(again.code).toBe(0);
    expect(again.out).toMatch(/already inherited/);
    expect(essayFiles(root)).toEqual(['essay-000001.mdx', 'essay-000001.yaml']);
  });
});

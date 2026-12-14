import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { geojson } from 'flatgeobuf';
import { describe, expect, it } from 'vitest';
import { buildAtlas } from '../../../src/atlas/build/write-outputs.js';
import { MAPLIBRE_FILES } from '../../../src/atlas/build/vendor.js';
import { copyFixture, editFeatures, editRecord, FIXTURE, networkFixture, tempDir, tree } from '../support/variant.js';

/*
 * Spec 005 T027 (FR-006, FR-011, contracts/build-outputs.md, atlas-rule-ids.md "Build-time checks"):
 * the Atlas build, tested through the files it writes.
 */
const VENDOR_FILES = MAPLIBRE_FILES.map((f) => `vendor/maplibre/${f}`);
const read = (out: string, rel: string) => readFileSync(path.join(out, rel));
const json = (out: string, rel: string) => JSON.parse(read(out, rel).toString('utf8'));

async function built(root = FIXTURE, options: { limitBytes?: number } = {}) {
  const outDir = tempDir('atlas-out');
  const result = await buildAtlas({ root, outDir, ...options });
  return { outDir, ...result };
}

/** The features of a built layer, with the properties the build added. */
async function featuresOf(out: string, slug: string) {
  const bytes = read(out, `data/layers/${slug}.fgb`);
  const features: { properties: Record<string, unknown> }[] = [];
  for await (const feature of geojson.deserialize(new Uint8Array(bytes))) features.push(feature as unknown as { properties: Record<string, unknown> });
  return features;
}

describe('the outputs', () => {
  it('writes a FlatGeobuf per public layer, the facets, the overlay annotation, the index and the slugs', async () => {
    const { written, failures } = await built();
    expect(failures).toEqual([]);
    expect([...written].sort()).toEqual(
      [
        'data/atlas-index.json',
        'data/atlas-slugs.json',
        'data/basemap.fgb',
        'data/place-index.json',
        ...['dacian-settlements', 'frontier-line', 'overlay-tabula', 'present-day-boundaries', 'roads'].flatMap((slug) => [`data/layers/${slug}.fgb`, `data/layers/${slug}.info.json`]),
        'data/layers/frontier-line.facets.json',
        'data/overlays/overlay-tabula.json',
        'data/overview/roman-dacia-fixtures.svg',
        ...VENDOR_FILES,
      ].sort(),
    );
  });

  it('writes nothing for a held layer or a layer still in build', async () => {
    const { outDir } = await built();
    expect(Object.keys(tree(outDir)).join('\n')).not.toMatch(/held-layer|layer-in-build|layer-00000[67]/);
  });

  it('is byte-identical across runs', async () => {
    const a = await built();
    const b = await built();
    expect(tree(a.outDir)).toEqual(tree(b.outDir));
  });

  it('copies the overlay annotation as it is', async () => {
    const { outDir } = await built();
    expect(json(outDir, 'data/overlays/overlay-tabula.json')).toEqual(JSON.parse(readFileSync(path.join(FIXTURE, 'data/layers/overlay-000005.annotation.json'), 'utf8')));
  });

  it('copies the repository\'s basemap unchanged', async () => {
    const { outDir, written } = await built();
    expect(written).toContain('data/basemap.fgb');
    expect(read(outDir, 'data/basemap.fgb').equals(readFileSync(path.join(process.cwd(), 'data/basemap/countries.fgb')))).toBe(true);
  });

  it('fails, writing nothing, when the basemap is not a FlatGeobuf', async () => {
    const bad = path.join(tempDir('basemap'), 'bad.fgb');
    writeFileSync(bad, 'not a flatgeobuf');
    const outDir = tempDir('atlas-out');
    const result = await buildAtlas({ root: FIXTURE, outDir, basemap: bad });
    expect(result.failures.map((f) => [f.check, f.layer])).toEqual([['ATLAS-ASSET-MISSING', 'basemap']]);
    expect(result.written).toEqual([]);
  });
});

describe('the MapLibre files', () => {
  it('serves MapLibre as it ships, from one folder, so its worker finds the shared code beside it and the browser fetches that code once', async () => {
    const { outDir } = await built();
    for (const file of MAPLIBRE_FILES) {
      const shipped = readFileSync(path.join(process.cwd(), 'node_modules/maplibre-gl/dist', file));
      expect(read(outDir, `vendor/maplibre/${file}`).equals(shipped), file).toBe(true);
    }
    expect([...MAPLIBRE_FILES].sort()).toEqual(['maplibre-gl-shared.mjs', 'maplibre-gl-worker.mjs', 'maplibre-gl.css', 'maplibre-gl.mjs']);
  });
});

describe('the FlatGeobuf of a layer', () => {
  it('adds the year bounds of each feature, and flags an uncertain endpoint', async () => {
    const { outDir } = await built();
    const features = await featuresOf(outDir, 'frontier-line');
    const byName = (name: string) => features.find((f) => f.properties.name === name)?.properties;
    expect(byName('Northern limes')).toMatchObject({ _from_min: 106, _from_max: 106, _to_min: 170, _to_max: 170, _from_unc: 0, _to_unc: 0 });
    expect(byName('Western line, date uncertain')).toMatchObject({ _from_min: 120, _from_max: 120, _from_unc: 1, _to_min: 200, _to_unc: 0 });
  });

  it('keeps a feature\'s own provenance and properties', async () => {
    const { outDir } = await built();
    const features = await featuresOf(outDir, 'frontier-line');
    expect(features.find((f) => f.properties.name === 'Reconstructed southern line')?.properties).toMatchObject({ geometry_provenance: 'scholarly_reconstruction', status: 'reconstructed', width_m: 20 });
  });

  it('gives a feature of an envelope-only layer the layer envelope', async () => {
    const { outDir } = await built();
    for (const feature of await featuresOf(outDir, 'roads')) {
      expect(feature.properties).toMatchObject({ _from_min: 106, _from_max: 106, _to_min: 271, _to_max: 271 });
    }
  });

  it('reads a negative (BCE) envelope', async () => {
    const { outDir } = await built();
    const [feature] = await featuresOf(outDir, 'present-day-boundaries');
    expect(feature?.properties).toMatchObject({ _from_min: -500, _to_max: 2026 });
  });
});

describe('the inspector data', () => {
  it('writes what the inspector shows, one file per public layer, with the whole description', async () => {
    const { outDir } = await built();
    const info = json(outDir, 'data/layers/frontier-line.info.json');
    expect(info).toMatchObject({ slug: 'frontier-line', title: 'The frontier line', licence: 'Licence: CC BY 4.0', source: 'Atlas fixture data', rooms: ['map', 'border'] });
    expect(info.description).toBe('The line the surveyors drew along the northern frontier, as traced from the sheet.\n\nA second paragraph about how it was traced.');
    expect(info.essays.map((e: { slug: string }) => e.slug)).toEqual(['fixture-frontier']);
  });

  it('writes none for a held layer, and no held essay\'s title in any', async () => {
    const { outDir, written } = await built();
    expect(written.join(' ')).not.toMatch(/held-layer|layer-in-build/);
    for (const file of written.filter((f) => f.endsWith('.info.json'))) expect(read(outDir, file).toString('utf8')).not.toMatch(/Zephyr/);
  });
});

describe('the facets', () => {
  it('counts the values of a category facet and finds the extent of a range facet', async () => {
    const { outDir } = await built();
    expect(json(outDir, 'data/layers/frontier-line.facets.json')).toEqual({
      facets: [
        { property: 'status', label: 'Status', kind: 'category', values: [{ value: 'attested', count: 1 }, { value: 'proposed', count: 1 }, { value: 'reconstructed', count: 1 }] },
        { property: 'width_m', label: 'Width in metres', kind: 'range', min: 8, max: 20 },
      ],
    });
  });

  it('writes no facets file for a layer that declares none', async () => {
    const { written } = await built();
    expect(written).not.toContain('data/layers/roads.facets.json');
  });
});

describe('the place index', () => {
  it('lists the public places with their names and positions, and names no held place', async () => {
    const { outDir } = await built();
    const index = json(outDir, 'data/place-index.json');
    expect(index.places.map((p: { slug: string }) => p.slug)).toEqual(['apulum', 'napoca']);
    expect(read(outDir, 'data/place-index.json').toString('utf8')).not.toMatch(/Hiddenum|held-place/);
  });

  it('fails, writing nothing, when a held place\'s name reaches an output', async () => {
    const root = copyFixture();
    editRecord(root, 'content/place/place-000001.yaml', (d) => { (d.names as { name: string }[])[1]!.name = 'Hiddenum'; });
    const { failures, written } = await built(root);
    expect(failures.map((f) => f.check)).toContain('ATLAS-LEAK');
    expect(written).toEqual([]);
  });
});

describe('the index and the slugs', () => {
  it('writes the catalogue index of public layers and collections', async () => {
    const { outDir } = await built();
    const index = json(outDir, 'data/atlas-index.json');
    expect(index.layers).toHaveLength(5);
    expect(index.collections).toHaveLength(2);
  });

  it('writes live slugs with their retired slugs, and only for public layers and collections', async () => {
    const { outDir } = await built();
    expect(json(outDir, 'data/atlas-slugs.json')).toEqual({
      layers: [
        { slug: 'dacian-settlements', history: ['old-settlements'] },
        { slug: 'frontier-line', history: [] },
        { slug: 'overlay-tabula', history: [] },
        { slug: 'present-day-boundaries', history: [] },
        { slug: 'roads', history: [] },
      ],
      collections: [
        { slug: 'nothing-runnable-yet', history: [] },
        { slug: 'roman-dacia-fixtures', history: [] },
      ],
    });
  });
});

/** Each build-time check fails with the layer's slug and, for a feature, its index, and writes nothing. */
async function failsWith(check: string, edit: (root: string) => void, options: { limitBytes?: number } = {}) {
  const root = copyFixture();
  edit(root);
  const { failures, written, outDir } = await built(root, options);
  const found = failures.filter((f) => f.check === check);
  expect(found.length, `${check} in ${JSON.stringify(failures)}`).toBeGreaterThan(0);
  expect(written).toEqual([]);
  expect(existsSync(path.join(outDir, 'data'))).toBe(false);
  return found;
}

describe('the build-time checks', () => {
  it('ATLAS-ASSET-MISSING: a source that is not there', async () => {
    const [failure] = await failsWith('ATLAS-ASSET-MISSING', (root) => rmSync(path.join(root, 'data/layers/layer-000002.geojson')));
    expect(failure).toMatchObject({ layer: 'roads' });
  });

  it('ATLAS-ASSET-MISSING: a source that is not GeoJSON', async () => {
    await failsWith('ATLAS-ASSET-MISSING', (root) => writeFileSync(path.join(root, 'data/layers/layer-000002.geojson'), 'not json'));
  });

  it('ATLAS-ASSET-MISSING: a .pmtiles with no valid header', async () => {
    await failsWith('ATLAS-ASSET-MISSING', (root) => {
      writeFileSync(path.join(root, 'data/layers/tiles.pmtiles'), 'too short');
      editRecord(root, 'content/layer/layer-000002.yaml', (d) => { d.asset = 'data/layers/tiles.pmtiles'; });
    });
  });

  it('ATLAS-ASSET-SIZE: a built asset over the limit', async () => {
    const [failure] = await failsWith('ATLAS-ASSET-SIZE', () => {}, { limitBytes: 100 });
    expect(failure?.layer).toBeTruthy();
  });

  it('ATLAS-FEATURE-TIME: a per-feature layer whose feature lacks a date, with the feature index', async () => {
    const [failure] = await failsWith('ATLAS-FEATURE-TIME', (root) => editFeatures(root, 'data/layers/layer-000001.geojson', (f) => { delete f[1]?.properties.valid_to; }));
    expect(failure).toMatchObject({ layer: 'frontier-line', feature: 1 });
  });

  it('ATLAS-FEATURE-TIME: a date that is not EDTF', async () => {
    const [failure] = await failsWith('ATLAS-FEATURE-TIME', (root) => editFeatures(root, 'data/layers/layer-000001.geojson', (f) => { f[2]!.properties.valid_from = 'long ago'; }));
    expect(failure).toMatchObject({ layer: 'frontier-line', feature: 2 });
  });

  it('ATLAS-FEATURE-TIME: an interval wholly outside the layer envelope', async () => {
    const [failure] = await failsWith('ATLAS-FEATURE-TIME', (root) => editFeatures(root, 'data/layers/layer-000001.geojson', (f) => { f[0]!.properties.valid_from = '1400'; f[0]!.properties.valid_to = '1450'; }));
    expect(failure).toMatchObject({ feature: 0 });
  });

  it('ATLAS-FEATURE-PROVENANCE: a value outside the five', async () => {
    const [failure] = await failsWith('ATLAS-FEATURE-PROVENANCE', (root) => editFeatures(root, 'data/layers/layer-000001.geojson', (f) => { f[0]!.properties.geometry_provenance = 'guesswork'; }));
    expect(failure).toMatchObject({ layer: 'frontier-line', feature: 0 });
  });

  it('ATLAS-FEATURE-PROVENANCE: modern reference on a layer that is not context', async () => {
    await failsWith('ATLAS-FEATURE-PROVENANCE', (root) => editFeatures(root, 'data/layers/layer-000001.geojson', (f) => { f[0]!.properties.geometry_provenance = 'modern_reference'; }));
  });

  it('ATLAS-FACET-PROPERTY: a declared property no feature has', async () => {
    const [failure] = await failsWith('ATLAS-FACET-PROPERTY', (root) => editFeatures(root, 'data/layers/layer-000001.geojson', (f) => f.forEach((x) => delete x.properties.status)));
    expect(failure).toMatchObject({ layer: 'frontier-line' });
  });

  it('ATLAS-FACET-PROPERTY: a range facet with a value that is not a number', async () => {
    const [failure] = await failsWith('ATLAS-FACET-PROPERTY', (root) => editFeatures(root, 'data/layers/layer-000001.geojson', (f) => { f[1]!.properties.width_m = 'wide'; }));
    expect(failure).toMatchObject({ feature: 1 });
  });

  it('ATLAS-PLACE-REF: a place that is not public', async () => {
    const [failure] = await failsWith('ATLAS-PLACE-REF', (root) => editFeatures(root, 'data/layers/layer-000004.geojson', (f) => { f[0]!.properties.place = 'tc:tc:place:place-000003'; }));
    expect(failure).toMatchObject({ layer: 'dacian-settlements', feature: 0 });
  });

  it('ATLAS-OVERLAY-ANNOTATION: an annotation that is missing or not JSON', async () => {
    await failsWith('ATLAS-OVERLAY-ANNOTATION', (root) => rmSync(path.join(root, 'data/layers/overlay-000005.annotation.json')));
    await failsWith('ATLAS-OVERLAY-ANNOTATION', (root) => writeFileSync(path.join(root, 'data/layers/overlay-000005.annotation.json'), '{ nope'));
  });

  it('ATLAS-LEAK: an output that carries the title of a held layer', async () => {
    const [failure] = await failsWith('ATLAS-LEAK', (root) => editFeatures(root, 'data/layers/layer-000001.geojson', (f) => { f[0]!.properties.status = 'A held layer'; }));
    expect(failure?.message).not.toContain('A held layer');
  });

  it('judges only public layers: a broken source of a held layer fails nothing', async () => {
    const root = copyFixture();
    writeFileSync(path.join(root, 'data/layers/layer-000006.geojson'), 'not json');
    const { failures } = await built(root);
    expect(failures).toEqual([]);
  });
});

describe('a feature with no geometry yet', () => {
  /** Gives the frontier line's first feature (f-1, "Northern limes") a null geometry. */
  const withoutGeometry = (root: string) =>
    editFeatures(root, 'data/layers/layer-000001.geojson', (f) => {
      (f[0] as unknown as { geometry: unknown }).geometry = null;
    });

  it('is listed, not drawn: left out of the FlatGeobuf and named in the build result', async () => {
    const root = copyFixture();
    withoutGeometry(root);
    const { outDir, failures, unlocated } = await built(root);
    expect(failures).toEqual([]);
    expect((await featuresOf(outDir, 'frontier-line')).map((f) => f.properties.name)).toEqual(['Western line, date uncertain', 'Reconstructed southern line']);
    expect(unlocated).toEqual({ 'frontier-line': ['f-1 (Northern limes)'] });
  });

  it('is still judged: a listed feature with a date that is not EDTF fails ATLAS-FEATURE-TIME', async () => {
    const root = copyFixture();
    withoutGeometry(root);
    editFeatures(root, 'data/layers/layer-000001.geojson', (f) => { f[0]!.properties.valid_from = 'long ago'; });
    const { failures } = await built(root);
    expect(failures).toMatchObject([{ check: 'ATLAS-FEATURE-TIME', layer: 'frontier-line', feature: 0 }]);
  });

  it('builds a layer none of whose features is drawn yet: an empty FlatGeobuf, every feature listed, no facet failure', async () => {
    const root = copyFixture();
    editFeatures(root, 'data/layers/layer-000001.geojson', (f) => {
      for (const feature of f) (feature as unknown as { geometry: unknown }).geometry = null;
    });
    const { outDir, failures, unlocated } = await built(root);
    expect(failures).toEqual([]);
    expect(await featuresOf(outDir, 'frontier-line')).toEqual([]);
    expect(unlocated['frontier-line']).toEqual(['f-1 (Northern limes)', 'f-2 (Western line, date uncertain)', 'f-3 (Reconstructed southern line)']);
    expect(existsSync(path.join(outDir, 'data/layers/frontier-line.facets.json'))).toBe(false);
  });

  it('counts only drawn features in the facets', async () => {
    const root = copyFixture();
    withoutGeometry(root);
    const { outDir } = await built(root);
    const status = (json(outDir, 'data/layers/frontier-line.facets.json') as { facets: { property: string; values?: { value: string }[] }[] }).facets.find((f) => f.property === 'status');
    expect(status?.values?.map((v) => v.value)).toEqual(['proposed', 'reconstructed']);
  });
});

describe('serializeFeatures', () => {
  it('keeps a property the first feature lacks, with its type, and writes text for a column of mixed types', async () => {
    const { serializeFeatures } = await import('../../../src/atlas/build/flatgeobuf.js');
    const point = (properties: Record<string, unknown>) => ({ type: 'Feature' as const, properties, geometry: { type: 'Point', coordinates: [1, 2] } });
    const bytes = serializeFeatures([point({ a: 1 }), point({ a: 2, b: 7.5, c: 'x' }), point({ c: 3 })]);
    const out: Record<string, unknown>[] = [];
    for await (const f of geojson.deserialize(bytes)) out.push((f as unknown as { properties: Record<string, unknown> }).properties);
    expect(out[0]).toMatchObject({ a: 1 });
    expect(out[1]).toMatchObject({ a: 2, b: 7.5, c: 'x' });
    expect(out[2]).toMatchObject({ c: '3' });
  });
});

/*
 * Spec 012 T025 (R4, contracts/network-layer.md): a layer whose asset is `derived:place-roles` is
 * built from the registry: one point per public edition and place role, faceted by role, basis and
 * confidence, with no file of its own in the repository.
 */
describe('the derived printing network', () => {
  it('writes the network layer, its facets and its collection’s overview, and nothing for a file it does not have', async () => {
    const { written, failures } = await built(networkFixture());
    expect(failures).toEqual([]);
    expect(written).toEqual(expect.arrayContaining(['data/layers/printing-network.fgb', 'data/layers/printing-network.info.json', 'data/layers/printing-network.facets.json', 'data/overview/printing-network-fixtures.svg']));
  });

  it('is built from the registry into a FlatGeobuf, with one point per place role', async () => {
    const { outDir, failures } = await built(networkFixture());
    expect(failures).toEqual([]);
    const features = await featuresOf(outDir, 'printing-network');
    expect(features.map((f) => [f.properties.role, f.properties.place_name, f.properties.formerly])).toEqual([
      ['produced_at', 'Fixture Press Monastery', false],
      ['held_at', 'Fixture Library Town', false],
      ['held_at', 'Fixture Press Monastery', true],
    ]);
    expect(features.every((f) => typeof f.properties.label === 'string' && f.properties.label !== '')).toBe(true);
  });

  it('summarises its role, basis and confidence facets', async () => {
    const { outDir } = await built(networkFixture());
    const facets = json(outDir, 'data/layers/printing-network.facets.json').facets as { property: string; values: { value: string; count: number }[] }[];
    expect(facets.map((f) => [f.property, f.values])).toEqual([
      ['role', [{ value: 'held_at', count: 2 }, { value: 'produced_at', count: 1 }]],
      ['basis', [{ value: 'attributed', count: 1 }, { value: 'stated', count: 2 }]],
      ['confidence', [{ value: 'possible', count: 1 }, { value: 'probable', count: 2 }]],
    ]);
  });

  it('fails, writing nothing, when a role names a held place (ATLAS-ROLE-PLACE-HELD)', async () => {
    const root = networkFixture();
    editRecord(root, 'content/place/place-000005.yaml', (r) => { r.lifecycle = 'researching'; r.release = 'held'; });
    const { written, failures } = await built(root);
    expect(written).toEqual([]);
    expect(failures.map((f) => [f.check, f.layer])).toEqual([['ATLAS-ROLE-PLACE-HELD', 'printing-network']]);
    expect(failures[0]?.message).toContain('bibliography_entry-000008');
  });

  it('applies the host’s size limit to the built asset (ATLAS-ASSET-SIZE)', async () => {
    const { failures } = await built(networkFixture(), { limitBytes: 200 });
    expect(failures.some((f) => f.check === 'ATLAS-ASSET-SIZE' && f.layer === 'printing-network')).toBe(true);
  });
});


/*
 * ADR 0029 §8 (TCX-85): a layer whose asset is `derived:residence-intervals` is built from the
 * interval file and the registry: one point per interval at its seat, from the public view only.
 * An interval on a held seat or prince is not drawn, and the build counts it.
 */
function residenceFixture(rows: string): string {
  const root = networkFixture();
  const write = (rel: string, body: string) => {
    mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
    writeFileSync(path.join(root, rel), body);
  };
  write('content/layer/layer-000009.yaml', [
    'id: tc:tc:layer:layer-000009', 'family: layer', 'origin: minted', 'title: Residence intervals', 'slug: residence-intervals',
    'lifecycle: published', 'release: released', 'role: historical', 'asset: derived:residence-intervals', 'dataset: tc:tc:dataset:dataset-000002',
    'geometry_provenance: generalized_editorial', 'theme: places-settlements', 'tags: [fixture]', 'envelope: 1330/1714', 'time_mode: per_feature',
    'facets:', '  - { property: confidence, label: Confidence, kind: category }', 'rights:', '  licence: CC BY 4.0', '',
  ].join('\n'));
  write('content/person/person-000001.yaml', [
    'id: tc:tc:person:person-000001', 'family: person', 'origin: minted', 'title: Fixture Prince', 'slug: fixture-prince',
    'lifecycle: published', 'release: released', 'names:', '  - { name: Fixture Prince, language: en, kind: modern }', '',
  ].join('\n'));
  write('data/layers/residence-intervals.yaml', rows);
  return root;
}
const INTERVALS = [
  'intervals:',
  '  - { id: ri-0001, place: "tc:tc:place:place-000004", prince: "tc:tc:person:person-000001", valid_from: "1437-04-08", valid_to: "1437-04-08", confidence: probable }',
  '  - { id: ri-0002, place: "tc:tc:place:place-000005", prince: "tc:tc:person:person-000001", valid_from: "1470-03-06", valid_to: "1470-03-06", confidence: probable }',
  '',
].join('\n');

describe('the derived residence intervals', () => {
  it('writes one point per interval at its seat, dated per feature', async () => {
    const { outDir, written, failures, withheld } = await built(residenceFixture(INTERVALS));
    expect(failures).toEqual([]);
    expect(written).toEqual(expect.arrayContaining(['data/layers/residence-intervals.fgb', 'data/layers/residence-intervals.facets.json']));
    expect(withheld).toEqual({});
    const features = await featuresOf(outDir, 'residence-intervals');
    expect(features.map((f) => [f.properties.id, f.properties.place_name, f.properties.prince_name, f.properties.valid_from])).toEqual([
      ['ri-0001', 'Fixture Press Monastery', 'Fixture Prince', '1437-04-08'],
      ['ri-0002', 'Fixture Library Town', 'Fixture Prince', '1470-03-06'],
    ]);
  });

  it('leaves out an interval on a held seat and counts it, without failing', async () => {
    const root = residenceFixture(INTERVALS);
    editRecord(root, 'content/place/place-000005.yaml', (r) => { r.lifecycle = 'researching'; r.release = 'held'; });
    // the printing network names the held place too: drop its roles there so only the intervals are judged
    editRecord(root, 'content/bibliography_entry/bibliography_entry-000008.yaml', (r) => {
      r.place_roles = (r.place_roles as { place: string }[]).filter((x) => x.place !== 'tc:tc:place:place-000005');
    });
    const { outDir, failures, withheld } = await built(root);
    expect(failures).toEqual([]);
    expect(withheld).toEqual({ 'residence-intervals': 1 });
    expect((await featuresOf(outDir, 'residence-intervals')).map((f) => f.properties.id)).toEqual(['ri-0001']);
  });
});

/*
 * ADR 0030 §6–7 (TCX-112): a layer whose asset is a mentions layer's is built from that layer's
 * mentions file and the registry: one point per mention at a located place, from the public view
 * only. A mention at an unlocated place is listed by the build, never pinned.
 */
function mentionFixture(rows: string): string {
  const root = residenceFixture(INTERVALS);
  const write = (rel: string, body: string) => {
    mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
    writeFileSync(path.join(root, rel), body);
  };
  write('content/layer/layer-000010.yaml', [
    'id: tc:tc:layer:layer-000010', 'family: layer', 'origin: minted', 'title: Vlach mentions', 'slug: vlach-mentions',
    'lifecycle: published', 'release: released', 'role: evidence', 'asset: derived:vlach-mentions', 'dataset: tc:tc:dataset:dataset-000002',
    'geometry_provenance: generalized_editorial', 'theme: places-settlements', 'tags: [fixture]', 'envelope: 0500/1300', 'time_mode: per_feature',
    'facets:', '  - { property: kind, label: Kind, kind: category }', 'rights:', '  licence: CC BY 4.0', '',
  ].join('\n'));
  write('content/place/place-000090.yaml', [
    'id: tc:tc:place:place-000090', 'family: place', 'origin: minted', 'title: Fixture Region', 'slug: fixture-region',
    'lifecycle: published', 'release: released', 'place_type: region', 'location_status: unlocated',
    'names:', '  - { name: Fixture Region, language: en, kind: modern }', '',
  ].join('\n'));
  for (const [n, feature, composed] of [[90, 'vm-0001', '1075/1078'], [91, 'vm-0002', '0630']] as const) {
    write(`content/evidence/evidence-0000${n}.yaml`, [
      `id: tc:tc:evidence:evidence-0000${n}`, 'family: evidence', 'origin: minted', `title: Passage ${n}`, `slug: passage-${n}`,
      'lifecycle: published', 'release: released', 'target:', '  entity: tc:tc:layer:layer-000010', `  feature: ${feature}`,
      'source: tc:tc:source:source-000001', 'locator:', '  value: p. 1', '  state: pending', '  proposed_by: person',
      'evidence_type: textual', 'confidence: possible', `valid_from: "${composed}"`, 'rights:', '  licence: CC BY 4.0', 'analytical_dimensions:', '  - historical', '',
    ].join('\n'));
  }
  write('data/layers/vlach-mentions.yaml', rows);
  return root;
}
const MENTIONS = [
  'mentions:',
  '  - { id: vm-0001, kind: ethnonym, place: "tc:tc:place:place-000004", valid_from: "1066", valid_to: "1066", confidence: possible }',
  '  - { id: vm-0002, kind: speech, place: "tc:tc:place:place-000090", valid_from: "0587", valid_to: "0587", confidence: possible, contested: true }',
  '',
].join('\n');

describe('the derived mentions layer', () => {
  it('draws a mention at a located place and lists one at an unlocated place', async () => {
    const { outDir, written, failures, withheld, unlocated } = await built(mentionFixture(MENTIONS));
    expect(failures).toEqual([]);
    expect(written).toEqual(expect.arrayContaining(['data/layers/vlach-mentions.fgb', 'data/layers/vlach-mentions.facets.json']));
    expect(withheld).toEqual({});
    expect(unlocated).toEqual({ 'vlach-mentions': ['vm-0002 (Fixture Region)'] });
    const features = await featuresOf(outDir, 'vlach-mentions');
    expect(features.map((f) => [f.properties.id, f.properties.kind, f.properties.valid_from, f.properties.place_name])).toEqual([
      ['vm-0001', 'ethnonym', '1066', 'Fixture Press Monastery'],
    ]);
  });
});

/*
 * ADR 0031 §3, §7 (TCX-113): the hydronym layer is built from the hydronym file and the registry.
 * No river's course is drawn yet, so the layer builds with no feature and lists each river.
 */
function hydronymFixture(): string {
  const root = residenceFixture(INTERVALS);
  const write = (rel: string, body: string) => {
    mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
    writeFileSync(path.join(root, rel), body);
  };
  write('content/layer/layer-000011.yaml', [
    'id: tc:tc:layer:layer-000011', 'family: layer', 'origin: minted', 'title: River-name forms', 'slug: hydronym-forms',
    'lifecycle: published', 'release: released', 'role: evidence', 'asset: derived:hydronym-forms', 'dataset: tc:tc:dataset:dataset-000002',
    'geometry_provenance: generalized_editorial', 'theme: places-settlements', 'tags: [fixture]', 'envelope: -0500/1600', 'time_mode: per_feature',
    'rights:', '  licence: CC BY 4.0', '',
  ].join('\n'));
  write('content/place/place-000091.yaml', [
    'id: tc:tc:place:place-000091', 'family: place', 'origin: minted', 'title: Fixture River', 'slug: fixture-river',
    'lifecycle: published', 'release: released', 'place_type: river', 'location_status: unlocated',
    'names:', '  - { name: Fixture River, language: en, kind: modern }', '',
  ].join('\n'));
  write('data/layers/hydronym-forms.yaml', [
    'forms:',
    '  - { id: hf-0001, river: "tc:tc:place:place-000091", source: "tc:tc:source:source-000001", locator: { value: p. 1, state: pending }, form: { text: Marisia, language: la }, valid_from: "0551", valid_to: "0551", confidence: possible, corpus: none }',
    'derivations: []',
    '',
  ].join('\n'));
  return root;
}

describe('the derived hydronym layer', () => {
  it('builds with nothing drawn and lists each river with a public form', async () => {
    const { written, failures, withheld, unlocated } = await built(hydronymFixture());
    expect(failures).toEqual([]);
    expect(written).toEqual(expect.arrayContaining(['data/layers/hydronym-forms.info.json']));
    expect(withheld).toEqual({});
    expect(unlocated).toEqual({ 'hydronym-forms': ['tc:tc:place:place-000091 (Fixture River)'] });
  });
});

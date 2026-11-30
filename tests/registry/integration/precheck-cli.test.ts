import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { main } from '../../../src/registry/cli.js';
import { writeRegistry } from '../support/disk.js';
import { EV, registryWith } from '../support/essays.js';

/*
 * TCX-105: `registry precheck` writes its suggestions to reports/precheck/<essay>.json and never to a
 * record. `--accept <ids> --by <name>` writes only the accepted values, stamps who confirmed them and
 * when in the report, and keeps a one-in-five sample for re-checking at review.
 */
async function run(args: string[]) {
  let out = '';
  let err = '';
  const code = await main(['precheck', ...args], { stdout: (s) => (out += s), stderr: (s) => (err += s) });
  return { code, out, err };
}

const ESSAY = 'tc:tc:essay:essay-000001';
const EV_FILE = 'content/evidence/evidence-000001.yaml';
const REPORT = 'reports/precheck/essay-000001.json';

function root(): string {
  const records = registryWith('Research', { tier: 'research_essay' }).map((r) =>
    r.id === EV ? { ...r, analytical_dimensions: undefined, title: 'A charter names the privileged' } : r,
  );
  return writeRegistry(records);
}

describe('registry precheck', () => {
  it('writes the report and leaves every record as it was', async () => {
    const dir = root();
    const before = readFileSync(path.join(dir, EV_FILE), 'utf8');
    const { code, out } = await run([ESSAY, '--dir', dir]);
    expect(code, out).toBe(0);
    expect(out).toMatch(/1 suggestion/);
    expect(readFileSync(path.join(dir, EV_FILE), 'utf8')).toBe(before);
    const report = JSON.parse(readFileSync(path.join(dir, REPORT), 'utf8'));
    expect(report).toMatchObject({ essay: ESSAY, suggestions: [{ id: 's1', kind: 'dimensions', target: EV, value: ['historical'], state: 'pending' }], confirmed: [], recheck: [] });
  });

  it('accepts a dimension suggestion: writes the value, records who confirmed it, and samples it for re-check', async () => {
    const dir = root();
    await run([ESSAY, '--dir', dir]);
    const { code, out } = await run([ESSAY, '--accept', 's1', '--by', 'Vlad Simion', '--dir', dir]);
    expect(code, out).toBe(0);
    expect(parse(readFileSync(path.join(dir, EV_FILE), 'utf8')).analytical_dimensions).toEqual(['historical']);
    const report = JSON.parse(readFileSync(path.join(dir, REPORT), 'utf8'));
    expect(report.confirmed).toEqual([expect.objectContaining({ id: 's1', kind: 'dimensions', target: EV, value: ['historical'], state: 'confirmed', confirmed_by: 'Vlad Simion', confirmed_on: expect.any(String) })]);
    expect(report.suggestions).toEqual([]);
    expect(report.recheck).toEqual(['s1']);
  });

  it('keeps the file’s comments when it writes an accepted value', async () => {
    const dir = root();
    const file = path.join(dir, EV_FILE);
    writeFileSync(file, `# keep this comment\n${readFileSync(file, 'utf8')}`);
    await run([ESSAY, '--dir', dir]);
    await run([ESSAY, '--accept', 's1', '--by', 'Vlad Simion', '--dir', dir]);
    expect(readFileSync(file, 'utf8')).toMatch(/^# keep this comment/);
  });

  it('needs a person to accept, and accepts only what the report suggests', async () => {
    const dir = root();
    await run([ESSAY, '--dir', dir]);
    expect((await run([ESSAY, '--accept', 's1', '--dir', dir])).code).toBe(2);
    expect((await run([ESSAY, '--accept', 's1', '--by', 'tool', '--dir', dir])).code).toBe(2);
    expect((await run([ESSAY, '--accept', 's9', '--by', 'Vlad Simion', '--dir', dir])).code).toBe(2);
  });

  it('refuses to accept what only a person can do, such as an evidence tier', async () => {
    const records = registryWith('Draft', { tier: 'research_essay' });
    const dir = writeRegistry(records);
    await run([ESSAY, '--dir', dir]);
    const report = JSON.parse(readFileSync(path.join(dir, REPORT), 'utf8'));
    const tier = report.suggestions.find((s: { kind: string }) => s.kind === 'evidence_tier');
    const { code, err } = await run([ESSAY, '--accept', tier.id, '--by', 'Vlad Simion', '--dir', dir]);
    expect(code).toBe(2);
    expect(err).toMatch(/by hand/);
  });

  it('keeps earlier confirmations when it runs again', async () => {
    const dir = root();
    await run([ESSAY, '--dir', dir]);
    await run([ESSAY, '--accept', 's1', '--by', 'Vlad Simion', '--dir', dir]);
    await run([ESSAY, '--dir', dir]);
    const report = JSON.parse(readFileSync(path.join(dir, REPORT), 'utf8'));
    expect(report.confirmed.map((c: { id: string }) => c.id)).toEqual(['s1']);
    expect(report.suggestions).toEqual([]);
  });

  it('exits 2 for an essay that does not exist, writing nothing', async () => {
    const dir = root();
    expect((await run(['tc:tc:essay:essay-999999', '--dir', dir])).code).toBe(2);
    expect(existsSync(path.join(dir, REPORT))).toBe(false);
  });
});

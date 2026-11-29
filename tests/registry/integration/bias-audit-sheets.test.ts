import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkRegistry } from '../../../src/registry/check.js';
import { loadRegistry } from '../../../src/registry/load.js';
import { writeRegistry } from '../support/disk.js';
import { source } from '../support/builders.js';
import { world } from '../support/essays.js';

/*
 * ADR 0027 (TCX-107): the loader records which bias-audit sheets a Source names actually exist, so
 * ESSAY-BIAS-AUDIT can say a sheet is missing without reading it. A path that leaves the registry
 * root is not read, and says so.
 */
const SHEET = 'docs/research/x/bias-audit/sheet.md';
const audit = (sheet: string) => [{ sheet, unit: 'ch. 1', scored_by: 'Vlad Simion', scored_on: '2026-11-24' }];

function registryNaming(sheet: string, create: boolean): string {
  const records = world().map((r) => (r.family === 'source' ? { ...r, evidence_tier: 'G', bias_audit: audit(sheet) } : r));
  const root = writeRegistry(records);
  if (create) {
    mkdirSync(path.dirname(path.join(root, sheet)), { recursive: true });
    writeFileSync(path.join(root, sheet), '# A score sheet\n');
  }
  return root;
}

describe('bias-audit sheets on disk', () => {
  it('lists a sheet that exists', async () => {
    const loaded = await loadRegistry(registryNaming(SHEET, true));
    expect([...loaded.researchFiles]).toEqual([SHEET]);
  });

  it('leaves out a sheet that does not exist', async () => {
    const loaded = await loadRegistry(registryNaming(SHEET, false));
    expect([...loaded.researchFiles]).toEqual([]);
  });

  it('does not read a sheet outside the registry root, and reports it', async () => {
    const report = await checkRegistry(registryNaming('../outside.md', false));
    expect(report.violations.some((v) => v.rule === 'LOAD-PARSE' && /outside\.md/.test(String(v.value)))).toBe(true);
  });

  it('ignores a source with no bias_audit', async () => {
    const loaded = await loadRegistry(writeRegistry([...world(), source(2, { evidence_tier: 'A' })]));
    expect([...loaded.researchFiles]).toEqual([]);
  });
});

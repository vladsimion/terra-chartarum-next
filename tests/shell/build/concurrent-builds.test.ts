import { execFile } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { afterAll, describe, expect, it } from 'vitest';

/*
 * Two `astro build` runs in one checkout share `.astro/content-modules.mjs`, the content store in the
 * cache folder and, for an output folder outside the project, `.astro/.prerender/`. Run at once, one
 * rendered the other's registry or lost chunks the other deleted; `npm test` beside a Playwright suite
 * failed this way (spec 012 T046). The build lock makes the second wait for the first.
 */
const run = promisify(execFile);
const dirs: string[] = [];
afterAll(() => {
  for (const d of dirs) rmSync(d, { recursive: true, force: true });
});

async function build(name: string, env: Record<string, string>): Promise<string> {
  const outDir = mkdtempSync(path.join(tmpdir(), `${name}-`));
  dirs.push(outDir);
  await run('node', ['node_modules/astro/bin/astro.mjs', 'build', '--outDir', outDir, '--logLevel', 'error'], {
    cwd: process.cwd(),
    env: { ...process.env, SHELL_FIXTURES: '', ASTRO_OUT_DIR: outDir, ...env },
    maxBuffer: 16 * 1024 * 1024,
  });
  return outDir;
}

describe('two builds of different registries started at once', () => {
  it('both succeed, each with its own registry', async () => {
    const [shell, bibliography] = await Promise.all([
      build('concurrent-shell', { REGISTRY_ROOT: 'tests/shell/fixtures/registry' }),
      build('concurrent-bibliography', { REGISTRY_ROOT: 'tests/bibliography/fixtures/registry', BUILD_DATE: '2026-10-17' }),
    ]);
    // each built its own registry's essays and none of the other's
    expect(existsSync(path.join(shell, 'essays', 'terra-nova', 'index.html'))).toBe(true);
    expect(existsSync(path.join(shell, 'essays', 'fixture-frontier'))).toBe(false);
    expect(existsSync(path.join(bibliography, 'essays', 'fixture-frontier', 'index.html'))).toBe(true);
    expect(existsSync(path.join(bibliography, 'essays', 'terra-nova'))).toBe(false);
  }, 300_000);
});

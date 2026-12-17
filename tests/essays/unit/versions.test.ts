import { mkdtempSync, readFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { materialiseVersions, supersededVersions } from '../../../src/essays/versions.js';

/*
 * TCX-104 (ADR 0025 §5): a superseded version keeps a stable page, built from the commit its
 * changelog entry records; nothing is copied into content/. A commit the history does not hold
 * fails the build rather than drop a page someone may have cited.
 */
const essay = (changelog: unknown[], version = 'v2') => ({ id: 'tc:tc:essay:essay-000001', family: 'essay', slug: 'frontier', version, changelog });

describe('supersededVersions', () => {
  it('lists every entry before the current version, with the body file at that commit', () => {
    const log = [
      { version: 'v1', on: '2026-10-17', note: 'First.', commit: 'abc1234' },
      { version: 'v2', on: '2026-11-20', note: 'Revised.' },
    ];
    expect(supersededVersions([essay(log)])).toEqual([
      { essayId: 'tc:tc:essay:essay-000001', slug: 'frontier', version: 'v1', commit: 'abc1234', bodyFile: 'content/essay/essay-000001.mdx', file: 'essay-000001--v1.mdx' },
    ]);
  });

  it('lists nothing for an essay with one version, or a record that is not an essay', () => {
    expect(supersededVersions([essay([{ version: 'v1', on: '2026-10-17', note: 'First.' }], 'v1'), { id: 'tc:tc:map:map-000001', family: 'map' }])).toEqual([]);
  });
});

describe('materialiseVersions', () => {
  const versions = supersededVersions([essay([{ version: 'v1', on: '2026-10-17', note: 'First.', commit: 'abc1234' }, { version: 'v2', on: '2026-11-20', note: 'Revised.' }])]);

  it('writes each superseded body as read from git at its commit', async () => {
    const out = mkdtempSync(path.join(tmpdir(), 'versions-'));
    const asked: string[] = [];
    await materialiseVersions(versions, out, async (commit, file) => {
      asked.push(`${commit}:${file}`);
      return 'The first edition of the argument.\n';
    });
    expect(asked).toEqual(['abc1234:content/essay/essay-000001.mdx']);
    expect(readdirSync(out)).toEqual(['essay-000001--v1.mdx']);
    expect(readFileSync(path.join(out, 'essay-000001--v1.mdx'), 'utf8')).toBe('The first edition of the argument.\n');
  });

  it('fails, naming the version, when the history does not hold the commit', async () => {
    const out = mkdtempSync(path.join(tmpdir(), 'versions-'));
    await expect(materialiseVersions(versions, out, async () => {
      throw new Error('fatal: bad object abc1234');
    })).rejects.toThrow(/frontier v1.*abc1234/);
  });

  it('clears what an earlier build left, so a removed version leaves no page', async () => {
    const out = mkdtempSync(path.join(tmpdir(), 'versions-'));
    await materialiseVersions(versions, out, async () => 'x\n');
    await materialiseVersions([], out, async () => 'x\n');
    expect(readdirSync(out)).toEqual([]);
  });
});

describe('prepareVersions on a real repository', () => {
  it('writes a public essay’s superseded body as it was at its commit, and nothing for a held one', async () => {
    const { execFileSync } = await import('node:child_process');
    const { writeFileSync } = await import('node:fs');
    const { prepareVersions, VERSIONS_DIR } = await import('../../../src/essays/versions.js');
    const { writeRegistry } = await import('../../registry/support/disk.js');
    const { registryWith } = await import('../../registry/support/essays.js');
    const root = writeRegistry(registryWith('Cross-link'));
    const body = path.join(root, 'content/essay/essay-000001.mdx');
    writeFileSync(body, 'The first argument.\n');
    const git = (...args: string[]) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();
    git('init', '-q');
    git('-c', 'user.email=t@t', '-c', 'user.name=t', 'add', '-A');
    git('-c', 'user.email=t@t', '-c', 'user.name=t', 'commit', '-qm', 'v1');
    const sha = git('rev-parse', 'HEAD');
    writeFileSync(body, 'The revised argument.\n');
    const record = path.join(root, 'content/essay/essay-000001.yaml');
    const yaml = readFileSync(record, 'utf8').replace(/version: v1\n/, 'version: v2\n').replace(/changelog:\n(?:  .*\n|    .*\n)*/, '');
    writeFileSync(record, `${yaml}changelog:\n  - version: v1\n    on: "2026-10-17"\n    note: First edition.\n    commit: ${sha}\n  - version: v2\n    on: "2026-11-20"\n    note: Argument revised.\n`);
    await prepareVersions(root);
    expect(readdirSync(path.join(root, VERSIONS_DIR))).toEqual(['essay-000001--v1.mdx']);
    expect(readFileSync(path.join(root, VERSIONS_DIR, 'essay-000001--v1.mdx'), 'utf8')).toBe('The first argument.\n');

    /*
     * Spec 013 US2: essay:preview builds from a copy of the registry that is not a repository, so the
     * history is read from the repository it was copied from, named by REGISTRY_HISTORY.
     */
    const { cpSync, mkdtempSync, rmSync } = await import('node:fs');
    const { tmpdir } = await import('node:os');
    const copy = mkdtempSync(path.join(tmpdir(), 'versions-copy-'));
    cpSync(path.join(root, 'content'), path.join(copy, 'content'), { recursive: true });
    await prepareVersions(copy, root);
    expect(readFileSync(path.join(copy, VERSIONS_DIR, 'essay-000001--v1.mdx'), 'utf8')).toBe('The first argument.\n');
    rmSync(copy, { recursive: true, force: true });
  });
});

/*
 * Spec 013 US2: a host may build from a shallow clone (one commit deep), which does not hold the
 * commit a superseded version was published at. The reader then fetches that one commit from
 * origin before reading, so the build works however the host clones.
 */
describe('gitReader on a shallow clone', () => {
  it('fetches a commit the clone does not hold, then reads the body at it', async () => {
    const { execFileSync } = await import('node:child_process');
    const { mkdtempSync, writeFileSync, mkdirSync } = await import('node:fs');
    const { tmpdir } = await import('node:os');
    const { gitReader } = await import('../../../src/essays/versions.js');
    const origin = mkdtempSync(path.join(tmpdir(), 'versions-origin-'));
    const git = (cwd: string, ...args: string[]) => execFileSync('git', ['-c', 'user.email=t@t', '-c', 'user.name=t', '-c', 'protocol.file.allow=always', ...args], { cwd, encoding: 'utf8' }).trim();
    git(origin, 'init', '-q');
    git(origin, 'config', 'uploadpack.allowAnySHA1InWant', 'true');
    mkdirSync(path.join(origin, 'content/essay'), { recursive: true });
    writeFileSync(path.join(origin, 'content/essay/essay-000001.mdx'), 'The first argument.\n');
    git(origin, 'add', '-A');
    git(origin, 'commit', '-qm', 'v1');
    const v1 = git(origin, 'rev-parse', 'HEAD');
    writeFileSync(path.join(origin, 'content/essay/essay-000001.mdx'), 'The revised argument.\n');
    git(origin, 'commit', '-qam', 'v2');
    const clone = mkdtempSync(path.join(tmpdir(), 'versions-shallow-'));
    git(clone, 'clone', '-q', '--depth', '1', `file://${origin}`, '.');
    expect(git(clone, 'rev-parse', '--is-shallow-repository')).toBe('true');
    expect(await gitReader(clone)(v1, 'content/essay/essay-000001.mdx')).toBe('The first argument.\n');
  });
});


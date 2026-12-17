import { execFile } from 'node:child_process';
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { promisify } from 'node:util';
import { loadRegistry } from '../registry/load.js';
import { isPublic } from '../registry/publication.js';

/*
 * Superseded essay versions (TCX-104, ADR 0025 §5). A superseded version keeps a stable page at
 * /essays/<slug>/<version>/, built from the commit its changelog entry records (ESSAY-VERSION
 * requires one). Nothing is copied into content/: before the build, the bodies are read from git
 * into a generated directory the `essay-versions` collection renders. A commit the history does not
 * hold fails the build, so a page someone may have cited is never dropped in silence.
 */

export interface SupersededVersion {
  essayId: string;
  slug: string;
  version: string;
  commit: string;
  /** The body's path in the repository at that commit. */
  bodyFile: string;
  /** The generated file's name. */
  file: string;
}

/** Where the bodies are written, relative to the registry root; it is generated and never committed. */
export const VERSIONS_DIR = '.generated/essay-versions';

export function supersededVersions(records: readonly Record<string, unknown>[]): SupersededVersion[] {
  const out: SupersededVersion[] = [];
  for (const essay of records) {
    if (essay.family !== 'essay' || typeof essay.id !== 'string' || typeof essay.slug !== 'string') continue;
    const log = (Array.isArray(essay.changelog) ? essay.changelog : []).filter((e): e is Record<string, unknown> => e !== null && typeof e === 'object');
    const local = essay.id.split(':').pop()!;
    for (const entry of log.slice(0, -1)) {
      if (typeof entry.version !== 'string' || typeof entry.commit !== 'string') continue; // ESSAY-VERSION reports it
      out.push({ essayId: essay.id, slug: essay.slug, version: entry.version, commit: entry.commit, bodyFile: `content/essay/${local}.mdx`, file: `${local}--${entry.version}.mdx` });
    }
  }
  return out;
}

export type ReadAtCommit = (commit: string, file: string) => Promise<string>;

/**
 * `git show <commit>:<file>` in `root`. A host may build from a shallow clone that does not hold the
 * commit (spec 013 US2): the reader then fetches that one commit from `origin` and reads again, so a
 * superseded page builds however the repository was cloned. Any other failure is thrown as it was.
 */
export const gitReader = (root: string): ReadAtCommit => {
  const git = async (...args: string[]) => (await promisify(execFile)('git', args, { cwd: root, maxBuffer: 32 * 1024 * 1024 })).stdout;
  return async (commit, file) => {
    try {
      return await git('show', `${commit}:${file}`);
    } catch (error) {
      if ((await git('rev-parse', '--is-shallow-repository')).trim() !== 'true') throw error;
      await git('fetch', '--quiet', '--no-tags', '--depth=1', 'origin', commit);
      return await git('show', `${commit}:${file}`);
    }
  };
};

/** Write each superseded body to `outDir`, replacing whatever an earlier build left there. */
export async function materialiseVersions(versions: readonly SupersededVersion[], outDir: string, read: ReadAtCommit): Promise<void> {
  await mkdir(outDir, { recursive: true });
  for (const name of await readdir(outDir)) await rm(path.join(outDir, name), { recursive: true, force: true });
  for (const v of versions) {
    let body: string;
    try {
      body = await read(v.commit, v.bodyFile);
    } catch (error) {
      throw new Error(`essay ${v.slug} ${v.version}: its changelog names commit ${v.commit}, which the history does not hold (${(error as Error).message.trim()}); fetch the full history (fetch-depth 0) to build superseded versions`);
    }
    await writeFile(path.join(outDir, v.file), body);
  }
}

/**
 * Before the build: write the superseded bodies of every public essay into VERSIONS_DIR under the
 * registry root. Held essays get no version pages, as they get no page at all. The directory is
 * always created, so the collection that reads it never finds it missing.
 *
 * `history` is the repository the bodies are read from: the registry root itself, unless the root
 * is a copy outside any repository, as `essay:preview` builds from (spec 013 US2); the copy then names
 * the repository it came from (REGISTRY_HISTORY).
 */
export async function prepareVersions(root: string, history: string = root): Promise<SupersededVersion[]> {
  const { records } = await loadRegistry(root);
  const versions = supersededVersions(records.filter((r) => r.family === 'essay' && isPublic(r)));
  await materialiseVersions(versions, path.join(root, VERSIONS_DIR), gitReader(history));
  return versions;
}

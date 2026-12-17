import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { parse } from 'yaml';
import { parseRevisionLedger } from '../src/essays/ledger.js';
import { parseRegister } from '../src/essays/register.js';
import { foldRevision, previousBody, revisionReport, writeFold } from '../src/essays/revision.js';
import { gitReader } from '../src/essays/versions.js';
import { loadRegistry } from '../src/registry/load.js';

/*
 * `npm run essay:revision -- <slug> [--publish] [--main <ref>]` (spec 013, ADR 0032, contracts/revision-tooling.md).
 * Report mode lists unrecorded changes against the revision's base commit, the ledger's problems, the
 * review's and the open items of the review register the block names (`revision.register`), and exits 1
 * while anything blocks publishing. `--publish` then folds the revision into the
 * record: the previous version's commit is the latest commit on `main` (default `origin/main`) that touched
 * the body (research R8), which must be an ancestor of HEAD and hold the same body as `base_commit`.
 */
const args = process.argv.slice(2);
const slug = args.find((a) => !a.startsWith('--') && args[args.indexOf(a) - 1] !== '--main');
const publish = args.includes('--publish');
const mainRef = args.includes('--main') ? args[args.indexOf('--main') + 1]! : 'origin/main';
const today = new Date().toISOString().slice(0, 10);
const git = (...a: string[]) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 }).trim();

function fail(message: string): never {
  console.error(`essay:revision: ${message}`);
  process.exit(1);
}

if (!slug) fail('usage: npm run essay:revision -- <slug> [--publish] [--main <ref>]');
const { records } = await loadRegistry('.');
const essay = records.find((r) => r.family === 'essay' && r.slug === slug);
if (!essay) fail(`no essay has the slug ${slug}`);
if (essay.revision === undefined) fail(`${slug} has no revision block: add one on a branch to start a revision (docs/essays/revising.md)`);

const yamlFile = essay.file;
const record = parse(readFileSync(yamlFile, 'utf8')) as Record<string, unknown>;
const bodyFile = yamlFile.replace(/\.yaml$/, '.mdx');
const revision = record.revision as Record<string, unknown>;
const ledgerFile = typeof revision.changes === 'string' ? revision.changes : undefined;
if (ledgerFile !== undefined && !existsSync(ledgerFile)) fail(`the change ledger ${ledgerFile} does not exist yet`);
const rows = ledgerFile ? parseRevisionLedger(readFileSync(ledgerFile, 'utf8')) : [];
const registerFile = typeof revision.register === 'string' ? revision.register : undefined;
if (registerFile !== undefined && !existsSync(registerFile)) fail(`the review register ${registerFile} does not exist`);
const register = registerFile ? parseRegister(readFileSync(registerFile, 'utf8')) : undefined;
const previous = (await previousBody(record, gitReader('.'))) ?? fail('revision.base_commit is missing or malformed');
const report = revisionReport(record, previous, readFileSync(bodyFile, 'utf8'), rows, today, register);
console.log(report.lines.join('\n'));
if (!publish || report.code !== 0) {
  process.exitCode = report.code;
} else {
  const body = bodyFile;
  const commit = git('log', '-1', '--format=%H', mainRef, '--', body);
  if (!commit) fail(`${mainRef} has no commit touching ${body}`);
  try {
    git('merge-base', '--is-ancestor', commit, 'HEAD');
  } catch {
    fail(`${commit} (the last commit on ${mainRef} touching the body) is not an ancestor of HEAD: merge ${mainRef} first`);
  }
  if (git('show', `${commit}:${body}`) !== git('show', `${String(revision.base_commit)}:${body}`)) {
    fail(`${mainRef} changed the published body after base_commit ${String(revision.base_commit)}: merge it, set base_commit to ${commit.slice(0, 12)} and record its changes`);
  }
  writeFileSync(yamlFile, writeFold(readFileSync(yamlFile, 'utf8'), foldRevision(record, rows, commit, today, register)));
  console.log(`essay:revision: published ${slug} ${String(revision.version)}; the previous version is at ${commit.slice(0, 12)}. Run npm run gate, commit and merge.`);
}

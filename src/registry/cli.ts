import { execFile } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, promisify } from 'node:util';
import { buildSiteData } from './build.js';
import { loadAndCheck } from './check.js';
import { buildDependents, dependentsOf } from './dependents.js';
import { renderDependentsHtml } from './dependents-html.js';
import { completenessReport, enrichmentQueue, renderQueueMarkdown } from './enrichment.js';
import { scanOutput } from './leak-scan.js';
import { loadRegistry } from './load.js';
import { importBib, type ImportFormat } from './import-bib.js';
import { archiveRedirectsCommand, inventoryCommand } from '../migration/commands.js';
import { importLegacy } from '../migration/import-legacy.js';
import { inheritEssay } from '../migration/inherit-essay.js';
import { mintNext } from './mint.js';
import { createEssay } from './new-essay.js';
import { createRecord } from './new-record.js';
import { acceptSuggestions, runPrecheck } from './precheck.js';
import { promoteEssay, type CommandResult } from './promote.js';
import { writeSyntheticAtlas, writeSyntheticBibliography, writeSyntheticRegistry } from './synthetic.js';
import { toJson, type IntegrityReport } from './report.js';
import { renderHtml } from './report-html.js';

const run = promisify(execFile);

export interface Io {
  stdout(text: string): void;
  stderr(text: string): void;
}

const USAGE = `Usage:
  registry check [--dir <root>] [--out <reportsDir>]   validate the registry and write the integrity report and the dependents graph
  registry build --out <siteDir> [--dir <root>]        run the gate, and only if it passes write _redirects and data/relations.json for the site
  registry mint <family> [--dir <root>]                print the next unused local-id for a family (not room: the seven rooms are fixed)
  registry deps <id> [--dir <root>] [--json]           list the records that depend on an id, directly and through others, those not public included and marked
  registry completeness [--dir <root>] --out <dir>     write the editor's completeness report and enrichment queue; the gate result does not change the exit code
  registry scan <distDir> [--dir <root>]               fail if built output holds a private value or the id of a non-public entity
  registry promote <essay-id> <stage> --by <person> [--check] [--dir <root>]   move an essay to the next editorial stage if its checks pass
  registry precheck <essay-id> [--accept s1,s2 --by <person>] [--dir <root>]   suggest tags, key claims and gaps to reports/precheck/; only --accept writes a record
  registry new <family> <title> [--dir <root>]   write a held, proposed record with a minted id and its provenance checklist (every family but room and essay)
  registry new essay <title> --room <room> --question <question> --author <name> [--tier <essay_tier>] [--dir <root>]   start an essay at Concept, with a proposed tier
  registry import-bib <file> [--dir <root>] [--format bibtex|ris|csl-json] [--dry-run] [--out <dir>]   bring a reference manager's export in as held bibliography entries; duplicates are reported, never written
  registry import-legacy --snapshot <path> --profile v1 --out <dir> [--apply] [--dir <root>] [--dry-run] [--sha <sha> --date <iso>]   stage the legacy site's records (all held) from a pinned snapshot; --apply adds only files that do not exist
  registry inventory --snapshot <path> [--dir <root>] [--out <file>]   list every old URL of the pinned snapshot with its one outcome: served in place by the archive, or one redirect rule
  registry inherit-essay <slug> --snapshot <path> --question <q> --author <name> [--out <dir>] [--apply] [--dir <root>] [--sha <sha> --date <iso>]   stage a published first-edition essay as inherited, at Concept (ADR 0026); --apply adds it, never overwriting
  registry archive-redirects [--dir <root>] [--out <file>]   write the rule file for the archive project from the inventory and the registry (never pushes)
  registry synth <count> --seed <n> --out <dir> [--atlas | --bibliography]   write a deterministic synthetic registry (count entities plus the seven rooms; with --atlas, count layers with their collections, places and essays; with --bibliography, count entries with CSL files, Sources, Evidence and citing records)

<root> is the registry root that contains content/ (default: .). Exit codes: 0 ok, 1 errors found, 2 tool failure.`;

/** Print the usage text and give the exit code for bad arguments. */
function usage(io: Io): number {
  io.stderr(`${USAGE}\n`);
  return 2;
}

async function currentCommit(dir: string): Promise<string> {
  try {
    const { stdout } = await run('git', ['-C', dir, 'rev-parse', 'HEAD']);
    return stdout.trim();
  } catch {
    return 'unknown';
  }
}

function summary(report: IntegrityReport): string {
  const { entities, errors, warnings } = report.counts;
  const lines = [`registry check: ${report.pass ? 'PASS' : 'FAIL'} - ${entities} entities, ${errors} errors, ${warnings} warnings`];
  for (const v of report.violations) {
    lines.push(`  ${v.severity} ${v.rule} ${v.entity ?? '(unparsed)'} [${v.file}] ${v.field ?? ''} ${JSON.stringify(v.value)} - expected ${v.expected}`);
  }
  return `${lines.join('\n')}\n`;
}

async function check(args: string[], io: Io): Promise<number> {
  const { values } = parseArgs({ args, options: { dir: { type: 'string', default: '.' }, out: { type: 'string', default: 'reports' } } });
  const { report, loaded } = await loadAndCheck(values.dir, { commit: await currentCommit(values.dir) });
  await mkdir(values.out, { recursive: true });
  await writeFile(path.join(values.out, 'integrity-report.json'), toJson(report));
  await writeFile(path.join(values.out, 'integrity-report.html'), renderHtml(report));
  // Spec 010 FR-009: the dependents graph and its viewer go beside the report, pass or fail.
  const graph = buildDependents(loaded.records);
  const meta = { commit: report.commit, generated_at: report.timestamp };
  const dependents = { ...meta, counts: { nodes: graph.nodes.length, edges: graph.edges.length }, nodes: graph.nodes, edges: graph.edges };
  await writeFile(path.join(values.out, 'dependents.json'), `${JSON.stringify(dependents, null, 2)}\n`);
  await writeFile(path.join(values.out, 'dependents.html'), renderDependentsHtml(graph, meta));
  io.stdout(summary(report));
  return report.pass ? 0 : 1;
}

/**
 * Spec 010 FR-010 (contracts/cli.md): who depends on an id. Reads the registry, writes nothing.
 * 0 answered; 1 no record with that id; 2 usage.
 */
async function deps(args: string[], io: Io): Promise<number> {
  const { values, positionals } = parseArgs({
    args,
    allowPositionals: true,
    options: { dir: { type: 'string', default: '.' }, json: { type: 'boolean', default: false } },
  });
  const [id] = positionals;
  if (id === undefined || positionals.length > 1) return usage(io);
  const { records } = await loadRegistry(values.dir);
  const graph = buildDependents(records);
  const node = graph.nodes.find((n) => n.id === id);
  // a referenced id with no record is in the graph as `unknown`, but it is still no record (FR-010)
  if (node === undefined || node.unknown) {
    io.stderr(`registry deps: no record ${id}\n`);
    return 1;
  }
  const result = dependentsOf(graph, id);
  if (values.json) {
    io.stdout(`${JSON.stringify(result, null, 2)}\n`);
    return 0;
  }
  const mark = (isPublicRecord: boolean) => (isPublicRecord ? '' : '   not public');
  const width = Math.max(0, ...[...result.direct, ...result.indirect].map((d) => d.id.length)) + 2;
  const lines = [`${id}  (${node.unknown ? 'no record' : node.public ? 'public' : 'not public'})`, `direct (${result.direct.length})`];
  for (const d of result.direct) lines.push(`  ${d.id.padEnd(width)}${d.field}${mark(d.public)}`);
  lines.push(`indirect (${result.indirect.length})`);
  for (const d of result.indirect) {
    const through = d.path.map((step, i) => `${step.field} → ${d.path[i + 1]?.id ?? id}`).join(' · ');
    lines.push(`  ${d.id.padEnd(width)}${through}${mark(d.public)}`);
  }
  io.stdout(`${lines.join('\n')}\n`);
  return 0;
}

/**
 * The editor's reports on the map records (spec 004 US5, contracts/cli-additions.md). A gate failure
 * is named on stderr but does not stop the reports: an incomplete record is what the queue is for.
 * 0 written; 1 the registry cannot be loaded; 2 usage.
 */
async function completeness(args: string[], io: Io): Promise<number> {
  const { values } = parseArgs({ args, options: { dir: { type: 'string', default: '.' }, out: { type: 'string' } } });
  if (!values.out) return usage(io);
  let checked;
  try {
    checked = await loadAndCheck(values.dir, { commit: await currentCommit(values.dir) });
  } catch (error) {
    io.stderr(`registry: cannot load the registry at ${values.dir}: ${error instanceof Error ? error.message : String(error)}\n`);
    return 1;
  }
  const { report, loaded } = checked;
  if (!report.pass) {
    // rules and places only: the value of a private field must not be repeated in a log
    const lines = report.violations.filter((v) => v.severity === 'error').map((v) => `  ${v.rule} ${v.entity ?? ''} [${v.file}] ${v.field ?? ''}`);
    io.stderr(`registry completeness: the integrity gate fails (${lines.length} errors); the reports are written anyway\n${lines.join('\n')}\n`);
  }
  const queue = enrichmentQueue(loaded.records);
  await mkdir(values.out, { recursive: true });
  await writeFile(path.join(values.out, 'completeness.json'), `${JSON.stringify(completenessReport(loaded.records), null, 2)}\n`);
  await writeFile(path.join(values.out, 'enrichment-queue.json'), `${JSON.stringify(queue, null, 2)}\n`);
  await writeFile(path.join(values.out, 'enrichment-queue.md'), renderQueueMarkdown(queue));
  io.stdout(`registry completeness: ${queue.length} map records; wrote completeness.json, enrichment-queue.json and enrichment-queue.md to ${values.out}\n`);
  return 0;
}

async function build(args: string[], io: Io): Promise<number> {
  const { values } = parseArgs({ args, options: { dir: { type: 'string', default: '.' }, out: { type: 'string' } } });
  if (!values.out) return usage(io);
  const { report, written, leaks } = await buildSiteData(values.dir, values.out, { commit: await currentCommit(values.dir) });
  if (!report.pass) {
    io.stdout(`${summary(report)}registry build: FAIL - the integrity gate failed, nothing was written\n`);
    return 1;
  }
  if (leaks.length > 0) {
    const lines = leaks.map((v) => `  ${v.severity} ${v.rule} ${v.entity ?? ''} [${v.file}] ${v.field ?? ''} - ${v.expected}`);
    io.stdout(`registry build: FAIL - the output leaks, nothing was kept\n${lines.join('\n')}\n`);
    return 1;
  }
  io.stdout(`${summary(report)}registry build: wrote ${written.join(', ')} to ${values.out}\n`);
  return 0;
}

async function mint(args: string[], io: Io): Promise<number> {
  const { values, positionals } = parseArgs({ args, allowPositionals: true, options: { dir: { type: 'string', default: '.' } } });
  const family = positionals[0];
  if (!family) {
    return usage(io);
  }
  io.stdout(`${await mintNext(family, values.dir)}\n`);
  return 0;
}

/** Print a command result and give its exit code. */
function finish(result: CommandResult, io: Io): number {
  if (result.stdout) io.stdout(result.stdout);
  if (result.stderr) io.stderr(result.stderr);
  return result.code;
}

async function promote(args: string[], io: Io): Promise<number> {
  const { values, positionals } = parseArgs({
    args,
    allowPositionals: true,
    options: { dir: { type: 'string', default: '.' }, by: { type: 'string' }, check: { type: 'boolean', default: false } },
  });
  const [essayId, stage] = positionals;
  if (!essayId || !stage || positionals.length > 2 || values.by === undefined) return usage(io);
  return finish(await promoteEssay(values.dir, essayId, stage, { by: values.by, check: values.check }), io);
}

async function precheckCli(args: string[], io: Io): Promise<number> {
  const { values, positionals } = parseArgs({
    args,
    allowPositionals: true,
    options: { dir: { type: 'string', default: '.' }, accept: { type: 'string' }, by: { type: 'string' } },
  });
  const [essayId] = positionals;
  if (!essayId || positionals.length > 1) return usage(io);
  if (values.accept === undefined) return finish(await runPrecheck(values.dir, essayId), io);
  const ids = values.accept.split(',').map((s) => s.trim()).filter(Boolean);
  if (ids.length === 0) return usage(io);
  return finish(await acceptSuggestions(values.dir, essayId, ids, values.by ?? ''), io);
}

async function newRecord(args: string[], io: Io): Promise<number> {
  const { values, positionals } = parseArgs({
    args,
    allowPositionals: true,
    options: {
      dir: { type: 'string', default: '.' },
      room: { type: 'string' },
      question: { type: 'string' },
      author: { type: 'string' },
      tier: { type: 'string' },
    },
  });
  const [kind, title] = positionals;
  if (kind === undefined || title === undefined || positionals.length > 2) return usage(io);
  if (kind !== 'essay') return finish(await createRecord(values.dir, kind, title), io);
  if (values.room === undefined || values.question === undefined || values.author === undefined) return usage(io);
  return finish(await createEssay(values.dir, { title, room: values.room, question: values.question, author: values.author, tier: values.tier }), io);
}

async function importBibCommand(args: string[], io: Io): Promise<number> {
  const { values, positionals } = parseArgs({
    args,
    allowPositionals: true,
    options: { dir: { type: 'string', default: '.' }, format: { type: 'string' }, 'dry-run': { type: 'boolean', default: false }, out: { type: 'string' } },
  });
  const format = values.format;
  if (format !== undefined && !['bibtex', 'ris', 'csl-json'].includes(format)) return usage(io);
  if (positionals.length > 1) return usage(io);
  return finish(await importBib(values.dir, positionals[0], { format: format as ImportFormat | undefined, dryRun: values['dry-run'], out: values.out }), io);
}

async function importLegacyCommand(args: string[], io: Io): Promise<number> {
  const { values } = parseArgs({
    args,
    options: { snapshot: { type: 'string' }, profile: { type: 'string' }, out: { type: 'string' }, dir: { type: 'string', default: '.' }, apply: { type: 'boolean', default: false }, 'dry-run': { type: 'boolean', default: false }, sha: { type: 'string' }, date: { type: 'string' } },
  });
  return finish(await importLegacy(values.dir, { snapshot: values.snapshot, profile: values.profile, out: values.out, apply: values.apply, dryRun: values['dry-run'], sha: values.sha, date: values.date }), io);
}

async function inheritEssayCli(args: string[], io: Io): Promise<number> {
  const { values, positionals } = parseArgs({
    args,
    allowPositionals: true,
    options: { snapshot: { type: 'string' }, question: { type: 'string' }, author: { type: 'string' }, out: { type: 'string' }, dir: { type: 'string', default: '.' }, apply: { type: 'boolean', default: false }, sha: { type: 'string' }, date: { type: 'string' } },
  });
  if (positionals.length > 1) return usage(io);
  return finish(await inheritEssay(values.dir, positionals[0], { snapshot: values.snapshot, question: values.question, author: values.author, out: values.out, apply: values.apply, sha: values.sha, date: values.date }), io);
}

async function inventoryCli(args: string[], io: Io): Promise<number> {
  const { values } = parseArgs({ args, options: { snapshot: { type: 'string' }, dir: { type: 'string', default: '.' }, out: { type: 'string' }, sha: { type: 'string' }, date: { type: 'string' } } });
  return finish(await inventoryCommand(values.dir, { snapshot: values.snapshot, out: values.out, sha: values.sha, date: values.date }), io);
}

async function archiveRedirectsCli(args: string[], io: Io): Promise<number> {
  const { values } = parseArgs({ args, options: { dir: { type: 'string', default: '.' }, out: { type: 'string' } } });
  return finish(await archiveRedirectsCommand(values.dir, { out: values.out }), io);
}

async function synth(args: string[], io: Io): Promise<number> {
  const { values, positionals } = parseArgs({
    args,
    allowPositionals: true,
    options: { seed: { type: 'string' }, out: { type: 'string' }, atlas: { type: 'boolean', default: false }, bibliography: { type: 'boolean', default: false } },
  });
  const count = Number(positionals[0]);
  const seed = Number(values.seed);
  if (!Number.isInteger(count) || count < 0 || !Number.isInteger(seed) || !values.out) {
    return usage(io);
  }
  if (values.atlas) {
    await writeSyntheticAtlas(values.out, count, seed);
    io.stdout(`registry synth: wrote ${count} layers with collections, places and essays, and the seven rooms, to ${values.out} (seed ${seed})\n`);
    return 0;
  }
  if (values.bibliography) {
    await writeSyntheticBibliography(values.out, count, seed);
    io.stdout(`registry synth: wrote ${count} bibliography entries with CSL files, sources, evidence and citing records, and the seven rooms, to ${values.out} (seed ${seed})\n`);
    return 0;
  }
  await writeSyntheticRegistry(values.out, count, seed);
  io.stdout(`registry synth: wrote ${count} entities and the seven rooms to ${values.out} (seed ${seed})\n`);
  return 0;
}

async function scan(args: string[], io: Io): Promise<number> {
  const { values, positionals } = parseArgs({ args, allowPositionals: true, options: { dir: { type: 'string', default: '.' } } });
  const distDir = positionals[0];
  if (!distDir) {
    return usage(io);
  }
  const { records } = await loadRegistry(values.dir);
  const violations = await scanOutput(distDir, records);
  const lines = [`registry scan: ${violations.length === 0 ? 'PASS' : 'FAIL'} - ${violations.length} leaks in ${distDir}`];
  // the value is left out on purpose: a private value must not be repeated in a log or artefact
  for (const v of violations) lines.push(`  ${v.severity} ${v.rule} ${v.entity ?? ''} [${v.file}] ${v.field ?? ''} - ${v.expected}`);
  io.stdout(`${lines.join('\n')}\n`);
  return violations.length === 0 ? 0 : 1;
}

/** Entry point, separated from process I/O so tests call it directly. */
export async function main(argv: string[], io: Io): Promise<number> {
  const [command, ...rest] = argv;
  try {
    if (command === 'check') return await check(rest, io);
    if (command === 'build') return await build(rest, io);
    if (command === 'mint') return await mint(rest, io);
    if (command === 'deps') return await deps(rest, io);
    if (command === 'scan') return await scan(rest, io);
    if (command === 'completeness') return await completeness(rest, io);
    if (command === 'synth') return await synth(rest, io);
    if (command === 'import-bib') return await importBibCommand(rest, io);
    if (command === 'import-legacy') return await importLegacyCommand(rest, io);
    if (command === 'inherit-essay') return await inheritEssayCli(rest, io);
    if (command === 'inventory') return await inventoryCli(rest, io);
    if (command === 'archive-redirects') return await archiveRedirectsCli(rest, io);
    if (command === 'promote') return await promote(rest, io);
    if (command === 'precheck') return await precheckCli(rest, io);
    if (command === 'new') return await newRecord(rest, io);
    return usage(io);
  } catch (error) {
    io.stderr(`registry: ${error instanceof Error ? error.message : String(error)}\n`);
    return 2;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2), {
    stdout: (s) => process.stdout.write(s),
    stderr: (s) => process.stderr.write(s),
  }).then((code) => {
    process.exitCode = code;
  });
}

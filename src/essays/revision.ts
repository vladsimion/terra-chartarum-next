import { isDeepStrictEqual } from 'node:util';
import { isMap, parseDocument } from 'yaml';
import { revisionBlockProblems } from '../registry/rules/essay.js';
import { ledgerProblems, type RevisionRow } from './ledger.js';
import { legacyManifest, missingParagraphs } from './port-fidelity.js';
import { registerProblems, type RegisterItem } from './register.js';
import type { ReadAtCommit } from './versions.js';

/*
 * Revising a published essay (spec 013, ADR 0032). A revision is prepared on a branch with a `revision`
 * block on the essay record and a change ledger for its version; `main` only ever holds published states.
 * Pure functions, plus one reader of git that is injected, as in `versions.ts`.
 */

/** A paragraph of the previous published body, by its first and last line there. */
export interface LineSpan {
  line: number;
  end: number;
}

/**
 * The paragraphs of the previous body that are neither in the current body (by their words, whatever the
 * markup) nor covered by a ledger row naming one of their lines. Added paragraphs need no row.
 */
export function unrecordedChanges(previous: string, current: string, rows: readonly { line: string }[]): LineSpan[] {
  return missingParagraphs(legacyManifest(previous), current, rows.map((r) => r.line)).map(({ line, end }) => ({ line, end }));
}

/**
 * Everything that stops a revision from publishing (ADR 0032 §5): the block's own problems, the ledger's
 * format problems, pending rows, the argument rule (a major version has at least one approved
 * `[argument]` row, a minor version none) and, when the block names a review register (`revision.register`),
 * every register item of this version not yet closed (spec 013 FR-005; `register` is that file, parsed).
 * `today` is YYYY-MM-DD. Empty when it may be folded.
 */
export function revisionProblems(essay: Record<string, unknown>, rows: readonly RevisionRow[], today: string, register?: readonly RegisterItem[]): string[] {
  if (essay.revision === undefined) return ['no revision is being prepared'];
  const problems = revisionBlockProblems(essay, today).map((f) => `${f.field}: ${f.expected}`);
  if (problems[0]?.startsWith('revision: ')) return problems;
  problems.push(...ledgerProblems(rows, undefined));
  for (const row of rows) if (row.status === 'pending') problems.push(`${row.id} is still pending`);
  const kind = (essay.revision as Record<string, unknown>).kind;
  const argument = rows.filter((r) => r.reason.startsWith('[argument]') && r.status !== 'rejected');
  if (kind === 'major' && !argument.some((r) => r.status === 'approved')) problems.push('a major version needs at least one approved [argument] row');
  if (kind === 'minor') for (const row of argument) problems.push(`${row.id} is an argument change, which makes this a major version`);
  const named = (essay.revision as Record<string, unknown>).register;
  if (typeof named === 'string' && !problems.some((p) => p.startsWith('revision.register:'))) {
    if (register === undefined) problems.push(`revision.register names ${named}, which was not read`);
    else problems.push(...registerProblems(register, String((essay.revision as Record<string, unknown>).version), rows));
  }
  return problems;
}

/**
 * The published record (ADR 0032 §6, data-model.md "State transitions"): the previous changelog entry gains
 * `commit`, the entry for the new version is appended with its ledger in `changes`, `version` comes from the
 * block, a major revision's sign-offs replace the published ones and a minor one's editor sign-off is added
 * to them, a major revision's freeze replaces the published one, and the block is removed.
 * `published_on`, the date of first publication, stays. Throws, naming every problem, while anything blocks.
 */
export function foldRevision<T extends Record<string, unknown>>(essay: T, rows: readonly RevisionRow[], commit: string, today: string, register?: readonly RegisterItem[]): Omit<T, 'revision'> {
  const problems = revisionProblems(essay, rows, today, register);
  const log = Array.isArray(essay.changelog) ? (structuredClone(essay.changelog) as Record<string, unknown>[]) : [];
  const last = log.at(-1);
  if (!/^[0-9a-f]{7,40}$/.test(commit)) problems.push(`"${commit}" is not the commit ${String(last?.version ?? 'the previous version')} was published at (7 to 40 hex digits)`);
  if (problems.length > 0) throw new Error(`the revision cannot be published yet:\n- ${problems.join('\n- ')}`);
  const { revision: block, ...rest } = structuredClone(essay);
  const revision = block as Record<string, unknown>;
  if (last) last.commit = commit;
  log.push({ version: revision.version, on: today, note: revision.note, changes: revision.changes });
  const out: Record<string, unknown> = { ...rest, version: revision.version, signoffs: revision.kind === 'major' ? revision.signoffs : { ...(rest.signoffs as object | undefined), ...(revision.signoffs as object) }, changelog: log };
  if (revision.kind === 'major') out.review_frozen_on = revision.review_frozen_on;
  return out as Omit<T, 'revision'>;
}

/** Which previous body a revision is checked against, where the body lives, and the ledger that covers the change. */
export interface RevisionUnderCheck {
  commit: string;
  bodyFile: string;
  ledger: string | undefined;
}

const isObject = (value: unknown): value is Record<string, unknown> => value !== null && typeof value === 'object' && !Array.isArray(value);

/**
 * While a revision is prepared: its base commit and its ledger. Once published: the previous version's
 * recorded commit and the current version's ledger. Only the latest pair is checked; earlier pairs were
 * checked when they were the latest, and both of their bodies stay in git. Nothing for an essay published
 * once and not being revised.
 */
export function revisionUnderCheck(essay: Record<string, unknown>): RevisionUnderCheck | undefined {
  const bodyFile = `content/essay/${String(essay.id).split(':').pop()}.mdx`;
  const text = (v: unknown) => (typeof v === 'string' ? v : undefined);
  if (isObject(essay.revision)) {
    const commit = text(essay.revision.base_commit);
    return commit === undefined ? undefined : { commit, bodyFile, ledger: text(essay.revision.changes) };
  }
  const log = Array.isArray(essay.changelog) ? essay.changelog.filter(isObject) : [];
  if (log.length < 2) return undefined;
  const commit = text(log.at(-2)!.commit);
  return commit === undefined ? undefined : { commit, bodyFile, ledger: text(log.at(-1)!.changes) };
}

/** The previous published body (see `revisionUnderCheck`), read through `read`; undefined when there is none. A commit the history does not hold fails, naming it. */
export async function previousBody(essay: Record<string, unknown>, read: ReadAtCommit): Promise<string | undefined> {
  const target = revisionUnderCheck(essay);
  if (!target) return undefined;
  try {
    return await read(target.commit, target.bodyFile);
  } catch (error) {
    throw new Error(`essay ${String(essay.slug ?? essay.id)}: the previous published body is at commit ${target.commit}, which the history does not hold (${(error as Error).message.trim()}); fetch the full history (fetch-depth 0)`);
  }
}

/** The report of `npm run essay:revision -- <slug>`: each unrecorded change and every problem, then a summary; exit 1 while anything blocks publishing. */
export function revisionReport(essay: Record<string, unknown>, previous: string, current: string, rows: readonly RevisionRow[], today: string, register?: readonly RegisterItem[]): { code: 0 | 1; lines: string[] } {
  const revision = isObject(essay.revision) ? essay.revision : {};
  const ledger = typeof revision.changes === 'string' ? revision.changes : 'the change ledger';
  const lines = unrecordedChanges(previous, current, rows).map((s) => `unrecorded change: ${s.line === s.end ? `line ${s.line}` : `lines ${s.line} to ${s.end}`} of the previous version ${s.line === s.end ? 'has' : 'have'} no row in ${ledger}`);
  lines.push(...revisionProblems(essay, rows, today, register));
  const name = `${String(essay.slug)} ${String(revision.version)} (${String(revision.kind)})`;
  if (lines.length === 0) return { code: 0, lines: [`essay:revision: ${name}: ready; run \`npm run essay:revision -- ${String(essay.slug)} --publish\` to fold it`] };
  lines.push(`essay:revision: ${name}: ${lines.length} problem${lines.length === 1 ? '' : 's'}; not ready to publish`);
  return { code: 1, lines };
}

/** The text of each top-level field of a YAML mapping, by key, and whatever precedes the first. Each runs to the next key, so its comments go with it. */
function topLevelSegments(text: string): { prefix: string; segments: [string, string][] } {
  const doc = parseDocument(text);
  const items = isMap(doc.contents) ? doc.contents.items : [];
  const starts = items.map((pair) => (pair.key as { range: [number, number, number] }).range[0]);
  const segments = items.map((pair, i): [string, string] => [String((pair.key as { value: unknown }).value), text.slice(starts[i], starts[i + 1] ?? text.length)]);
  return { prefix: text.slice(0, starts[0] ?? text.length), segments };
}

/**
 * The record's YAML with the fold written in. Only the fields that changed are rewritten, and within them
 * only the values that changed; every other field keeps its text exactly (comments, quoting, folding), and
 * `revision` is removed.
 */
export function writeFold(yamlText: string, folded: Record<string, unknown>): string {
  const doc = parseDocument(yamlText);
  const before = doc.toJS() as Record<string, unknown>;
  const assign = (path: (string | number)[], was: unknown, now: unknown): void => {
    if (isDeepStrictEqual(was, now)) return;
    if (Array.isArray(was) && Array.isArray(now)) {
      for (const [i, item] of now.entries()) if (i < was.length) assign([...path, i], was[i], item);
      for (let i = now.length; i < was.length; i++) doc.deleteIn([...path, now.length]);
      const list = doc.getIn(path) as { add(v: unknown): void };
      for (const item of now.slice(was.length)) list.add(doc.createNode(item));
      return;
    }
    if (isObject(was) && isObject(now)) {
      for (const [key, value] of Object.entries(now)) {
        if (key in was) assign([...path, key], was[key], value);
        else doc.setIn([...path, key], value);
      }
      for (const key of Object.keys(was)) if (!(key in now)) doc.deleteIn([...path, key]);
      return;
    }
    doc.setIn(path, now);
  };
  assign([], before, folded);
  const rewritten = new Map(topLevelSegments(doc.toString({ lineWidth: 0 })).segments);
  const original = topLevelSegments(yamlText);
  const kept = original.segments
    .filter(([key]) => key in folded)
    .map(([key, text]) => (isDeepStrictEqual(before[key], folded[key]) ? text : rewritten.get(key)!))
    .map((text) => (text.endsWith('\n') ? text : `${text}\n`));
  const added = Object.keys(folded).filter((key) => !(key in before)).map((key) => rewritten.get(key)!);
  return original.prefix + [...kept, ...added].join('');
}

/**
 * The commit of an essay's first published version, for a fidelity check frozen to it (FR-002, ADR 0032
 * §7): v1's recorded commit once a later version is published, the first revision's base commit while v1
 * is still current, and nothing while v1 is current and unrevised (the working body is v1). Throws when a
 * later version is published and v1 records no commit.
 */
export function firstVersionCommit(essay: Record<string, unknown>): string | undefined {
  const log = Array.isArray(essay.changelog) ? essay.changelog : [];
  if (log.length > 1) {
    const first = log[0];
    if (isObject(first) && typeof first.commit === 'string') return first.commit;
    throw new Error(`essay ${String(essay.slug ?? essay.id)}: a later version is published, so the first version needs its changelog[0].commit`);
  }
  return isObject(essay.revision) && typeof essay.revision.base_commit === 'string' ? essay.revision.base_commit : undefined;
}

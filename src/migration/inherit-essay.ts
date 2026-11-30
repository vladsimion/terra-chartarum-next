import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { parse, stringify } from 'yaml';
import { loadRegistry } from '../registry/load.js';
import { mintNext } from '../registry/mint.js';
import { localToday, type CommandResult } from '../registry/promote.js';
import { writeWithRollback } from '../registry/scaffold.js';
import type { RegistryRecord } from '../registry/types.js';
import { convertLegacyBody, type LegacyInteraction } from './inherit-body.js';
import { readSnapshot } from './snapshot.js';

/*
 * Spec 008 US5 (ADR 0026 §1, §2, §4, §6): bring one published first-edition essay into the
 * successor as `inherited`. It is staged at Concept, held, with its old address in `legacy_url` and
 * its first-edition date in `first_published_on`; the editor confirms the tier and promotes it.
 * Nothing is fetched from the live site; the input is the pinned snapshot.
 */

export interface InheritOptions {
  snapshot?: string;
  question?: string;
  author?: string;
  out?: string;
  apply?: boolean;
  sha?: string;
  date?: string;
  today?: string;
}

/** The eligibility screen (ADR 0026 §4), written beside the staged essay for the editor to read. */
export interface Screen {
  slug: string;
  legacy_url: string;
  snapshot: { sha: string; date: string };
  published: true;
  release_at: string;
  contested_origin: string;
  maps: { id: string; rights: unknown }[];
  unknown_links: string[];
  islands: LegacyInteraction[];
  dropped: Record<string, unknown>;
  words: number;
}

const fail = (message: string): CommandResult => ({ code: 2, stdout: '', stderr: `registry inherit-essay: ${message}\n` });
const exists = (p: string) => stat(p).then(() => true, () => false);
const day = (value: unknown): string | undefined => (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}/.test(value) ? value.slice(0, 10) : value instanceof Date ? value.toISOString().slice(0, 10) : undefined);

function splitFrontmatter(text: string): Record<string, unknown> {
  const m = /^﻿?---\r?\n([\s\S]*?)\r?\n---/.exec(text);
  return m ? ((parse(m[1]!) as Record<string, unknown>) ?? {}) : {};
}

/** Every `/collection/<id>/` the legacy body links to, once, in order. */
const collectionLinks = (text: string) => [...new Set([...text.matchAll(/\/collection\/([a-z0-9][a-z0-9._-]*)\//g)].map((m) => m[1]!))];

/** The maps `migration/essay-links.json` records for the essay, if the registry has that file. */
async function seededMaps(root: string, slug: string): Promise<string[]> {
  const file = path.join(root, 'migration/essay-links.json');
  if (!(await exists(file))) return [];
  // the shape src/migration/essay-links.ts writes: `{ essays: { <slug>: { maps: [...] , ... } } }`
  const links = JSON.parse(await readFile(file, 'utf8')) as { essays?: Record<string, { maps?: unknown[] } | undefined> };
  const entry = links.essays && Object.hasOwn(links.essays, slug) ? links.essays[slug] : undefined;
  return (Array.isArray(entry?.maps) ? entry.maps : []).filter((m): m is string => typeof m === 'string');
}

const words = (body: string) => body.replace(/<[^>]+>/g, ' ').split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

export async function inheritEssay(rootDir: string, slug: string | undefined, options: InheritOptions): Promise<CommandResult> {
  if (!slug) return fail('the legacy essay slug is needed');
  if (!options.snapshot) return fail('--snapshot <path> is needed');
  if (!options.question?.trim()) return fail('--question is needed: an inherited essay asks its question from Concept (ESSAY-QUESTION), and the adapter never invents one');
  if (!options.author?.trim()) return fail('--author is needed');
  const snapshot = await readSnapshot(options.snapshot, { sha: options.sha, date: options.date }).catch((e: Error) => e);
  if (snapshot instanceof Error) return fail(snapshot.message);

  const dir = path.join(snapshot.root, 'src/content/essays');
  const file = (await exists(path.join(dir, `${slug}.mdx`))) ? path.join(dir, `${slug}.mdx`) : (await exists(path.join(dir, `${slug}.md`))) ? path.join(dir, `${slug}.md`) : null;
  if (!file) return fail(`the snapshot has no essay ${slug}`);
  const legacy = await readFile(file, 'utf8');
  const front = splitFrontmatter(legacy);

  // ADR 0026 §1: published means released on or before the snapshot date, the inventory's own rule
  const releaseAt = day(front.releaseAt);
  if (!releaseAt || releaseAt > snapshot.date.slice(0, 10)) {
    return fail(`${slug} was not released by the first edition (releaseAt ${releaseAt ?? 'missing'}, snapshot ${snapshot.date.slice(0, 10)}): it enters as an essay-tier draft, not as an inherited essay (ADR 0026 §1)`);
  }

  const root = path.resolve(rootDir);
  const { records } = await loadRegistry(root);
  const legacyUrl = `/essays/${slug}/`;
  const already = records.find((r) => r.family === 'essay' && r.legacy_url === legacyUrl);
  if (already) return { code: 0, stdout: `registry inherit-essay: ${slug} is already inherited as ${already.id}; nothing added\n`, stderr: '' };

  const byId = new Map(records.map((r) => [r.id, r] as const));
  const roomId = (name: unknown) => (typeof name === 'string' && byId.get(`tc:tc:room:${name}`)?.family === 'room' ? `tc:tc:room:${name}` : undefined);
  const primary = roomId(front.room);
  const secondary = (Array.isArray(front.secondaryRooms) ? front.secondaryRooms : []).map(roomId).filter((r): r is string => r !== undefined && r !== primary).slice(0, 2);

  const mapOf = (local: string): RegistryRecord | undefined => records.find((r) => r.family === 'map' && (r.id.endsWith(`:map:${local}`) || r.slug === local));
  const links = collectionLinks(legacy);
  const maps = links.map(mapOf).filter((m): m is RegistryRecord => m !== undefined);
  const unknown = links.filter((l) => !mapOf(l)).map((l) => `/collection/${l}/`);
  // spec 008: the import's essay links seed an inherited essay too; they hold maps an island shows but the prose never links
  for (const id of await seededMaps(root, slug)) {
    const map = byId.get(id);
    if (map?.family !== 'map') unknown.push(id);
    else if (!maps.includes(map)) maps.push(map);
  }

  const { body, interactions } = convertLegacyBody(legacy);
  const local = await mintNext('essay', root);
  const today = options.today ?? localToday();
  const record = {
    id: `tc:tc:essay:${local}`,
    family: 'essay',
    origin: 'minted',
    title: String(front.title ?? slug),
    slug,
    slug_history: [],
    stage: 'Concept',
    lifecycle: 'proposed',
    release: 'held',
    relations: [],
    question: options.question.trim(),
    authors: [options.author.trim()],
    rooms: { primary, ...(secondary.length > 0 ? { secondary } : {}) },
    tier: 'inherited',
    tier_reason: 'A published first-edition essay brought across as published (ADR 0026); awaiting the editor’s confirmation.',
    legacy_url: legacyUrl,
    first_published_on: day(front.publishedAt) ?? releaseAt,
    ...(maps.length > 0 ? { maps: maps.map((m) => m.id) } : {}),
    ...(interactions.length > 0 ? { interactions } : {}),
    stage_history: [{ stage: 'Concept', on: today, by: options.author.trim() }],
  };

  const dropped: Record<string, unknown> = {};
  if (front.accent !== undefined) dropped.accent = front.accent; // a hex colour, not one of the named accent slots (ADR 0008)
  const screen: Screen = {
    slug,
    legacy_url: legacyUrl,
    snapshot: { sha: snapshot.sha, date: snapshot.date },
    published: true,
    release_at: releaseAt,
    contested_origin: 'for the editor to decide (ADR 0026 §4)',
    maps: maps.map((m) => ({ id: m.id, rights: m.rights ?? null })),
    unknown_links: unknown,
    islands: interactions,
    dropped,
    words: words(body),
  };
  // the converted body links to maps and copies none of their descriptions, so nothing can conflict (ADR 0026 §3)
  const conflicts: unknown[] = [];

  const essayFiles = [
    { name: `${local}.yaml`, text: stringify(record) },
    { name: `${local}.mdx`, text: body },
  ];
  const reportFiles = [
    { name: 'screen.json', text: `${JSON.stringify(screen, null, 2)}\n` },
    { name: 'conflicts.json', text: `${JSON.stringify(conflicts, null, 2)}\n` },
  ];
  const writeAll = async (base: string, files: { name: string; text: string }[], sub: string) => {
    await mkdir(path.join(base, sub), { recursive: true });
    for (const f of files) await writeFile(path.join(base, sub, f.name), f.text);
  };

  if (options.out) {
    await writeAll(options.out, essayFiles, 'content/essay');
    await writeAll(options.out, reportFiles, `migration/inherited/${slug}`);
  }
  const summary = `${record.id} from ${slug} (snapshot ${snapshot.sha.slice(0, 7)}): ${maps.length} map(s), ${interactions.length} island(s) as interactions, ${unknown.length} unknown link(s), ${screen.words} words`;
  if (!options.apply) return { code: 0, stdout: `registry inherit-essay: staged ${summary}${options.out ? ` in ${options.out}` : ''}\n`, stderr: '' };

  const outcome = await writeWithRollback(root, 'essay', essayFiles, `registry inherit-essay: ${slug}`);
  if (!outcome.ok) return outcome.result;
  await writeAll(root, reportFiles, `migration/inherited/${slug}`);
  return { code: 0, stdout: `registry inherit-essay: added ${summary}\n${outcome.written.join('\n')}\nmigration/inherited/${slug}/screen.json\n`, stderr: '' };
}

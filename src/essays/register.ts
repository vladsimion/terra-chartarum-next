import { tableRows, type RevisionRow } from './ledger.js';

/*
 * The review register of a published essay (spec 013 data-model "Register item", FR-005, SC-001): one row per
 * review item, `| id | item | verdict | release | status | closing |`. Pure: text in, items and problems out.
 * An item is closed when it is `changed` (its ledger rows and sources named) or `rejected` (its reason given).
 */
export interface RegisterItem {
  id: string;
  item: string;
  verdict: string;
  release: string;
  status: string;
  closing: string;
}

/** Each essay's register, by slug. An essay without one has nothing to close. */
export const REGISTERS: Readonly<Record<string, string>> = { 'dacia-lapidarium': 'docs/review/anchor-essay-register.md' };

const VERDICTS = ['accept', 'reject', 'verify', 'partial'];
const RELEASES = ['v1.1', 'v2', 'deferred', '—'];
const STATUSES = ['open', 'changed', 'rejected'];
/** Verdicts that oblige a change, or a reasoned rejection, before their release publishes. */
const BINDING = ['accept', 'verify', 'partial'];
const LEDGER_ID = /\bC\d{3}\b/g;

/** The rows of the first table whose header is the register's; any other text is ignored. */
export function parseRegister(markdown: string): RegisterItem[] {
  const header = ['id', 'item', 'verdict', 'release', 'status', 'closing'];
  return tableRows(markdown, (cells) => header.every((h, i) => cells[i] === h), header.length).map((cells) => {
    const [id, item, verdict, release, status, closing] = cells as [string, string, string, string, string, string];
    return { id, item, verdict, release, status, closing };
  });
}

/** What closing a release still needs: the release being published and its change ledger's rows. */
export interface ReleaseUnderCheck {
  release: string;
  rows: readonly RevisionRow[];
}

/**
 * What is wrong with the register: its vocabulary always; with `check`, also every item of that release not
 * yet closed, closings that name ledger rows the ledger does not hold, and ledger rows naming unknown items.
 */
export function registerProblems(items: readonly RegisterItem[], check?: ReleaseUnderCheck): string[] {
  const problems: string[] = [];
  const seen = new Set<string>();
  const list = (values: string[]) => values.join(', ');
  for (const it of items) {
    const at = `register ${it.id}`;
    if (!/^[ABC][1-9]\d*$/.test(it.id)) problems.push(`${at}: the id is not A, B or C and a number`);
    if (seen.has(it.id)) problems.push(`${at}: the id is used twice`);
    seen.add(it.id);
    if (!VERDICTS.includes(it.verdict)) problems.push(`${at}: unknown verdict "${it.verdict}" (${list(VERDICTS)})`);
    if (!RELEASES.includes(it.release)) problems.push(`${at}: unknown release "${it.release}" (${list(RELEASES)})`);
    if (!STATUSES.includes(it.status)) problems.push(`${at}: unknown status "${it.status}" (${list(STATUSES)})`);
    if (it.status === 'changed' && it.closing === '') problems.push(`${at}: changed without a closing (its ledger rows and sources)`);
    if (it.status === 'rejected' && it.closing === '') problems.push(`${at}: rejected without a closing (the reason)`);
    if (it.verdict === 'reject' && it.status !== 'rejected') problems.push(`${at}: verdict reject but status ${it.status}`);
    if (it.release === '—' && it.status !== 'rejected') problems.push(`${at}: release — is for a rejected item that changes nothing, but status is ${it.status}`);
  }
  if (!check) return problems;

  const rows = new Map(check.rows.map((r) => [r.id, r]));
  for (const it of items.filter((i) => i.release === check.release)) {
    const at = `register ${it.id}`;
    if (it.status === 'open' && BINDING.includes(it.verdict)) problems.push(`${at} (${it.verdict}, ${it.release}) is still open: ${it.item}`);
    if (it.status !== 'changed') continue;
    const named = it.closing.match(LEDGER_ID) ?? [];
    if (named.length === 0) problems.push(`${at}: changed in ${it.release} but names no row of its change ledger`);
    for (const id of named) {
      const r = rows.get(id);
      if (!r) problems.push(`${at}: names ${id}, which the change ledger does not hold`);
      else if (r.item !== it.id) problems.push(`${at}: names ${id}, which the ledger records for ${r.item}`);
    }
  }
  for (const r of check.rows) if (r.item !== '—' && !seen.has(r.item)) problems.push(`${r.id} names register item ${r.item}, which the register does not hold`);
  return problems;
}

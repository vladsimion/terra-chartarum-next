import type { RevisionRow } from './ledger.js';

/*
 * The review register of a revision (spec 013 data-model.md "Register item", FR-005, SC-001): one row per
 * finding of an external review, with its verdict, the release it goes into, and how it was closed. Before
 * a version publishes, every accept, verify or partial item released in it is `changed`, naming the ledger
 * rows that carry it, or `rejected`, with its reason. Pure: text in, items and problems out.
 */
export interface RegisterItem {
  id: string;
  item: string;
  verdict: string;
  release: string;
  status: string;
  closing: string;
}

const VERDICTS = ['accept', 'reject', 'verify', 'partial'];
const STATUSES = ['open', 'changed', 'rejected'];
const MUST_CLOSE = ['accept', 'verify', 'partial'];
const ID = /^[ABC][1-9]\d*$/;
const RELEASE = /^(v\d+(\.\d+)?|deferred|—)$/;
const ROW_ID = /\bC\d{3}\b/g;

/** The rows of the first table headed `| id | item | verdict | release | status | closing |`; prose and other tables are ignored. */
export function parseRegister(markdown: string): RegisterItem[] {
  const items: RegisterItem[] = [];
  let inTable = false;
  for (const line of markdown.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed.startsWith('|')) {
      if (inTable) break;
      continue;
    }
    const cells = trimmed.replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
    if (!inTable) {
      inTable = cells.join('|') === 'id|item|verdict|release|status|closing';
      continue;
    }
    if (/^-+$/.test(cells[0] ?? '') || cells.length !== 6) continue;
    const [id, item, verdict, release, status, closing] = cells as [string, string, string, string, string, string];
    items.push({ id, item, verdict, release, status, closing });
  }
  return items;
}

/**
 * What is wrong with the register: malformed or repeated items, rejections without a reason, ledger rows
 * naming an item the register does not hold, and, for `version` (the version being published; undefined
 * when none is), every item that must close in it and has not. A changed item's closing names its ledger
 * rows (`C001`…), which must exist and carry it; a research-integrity item (A) is changed only through at
 * least one row with a source (US3-1). A method or reading item (B, C) changed only in markup or component
 * output names no row and says so. Empty when it is fine.
 */
export function registerProblems(items: readonly RegisterItem[], version: string | undefined, rows: readonly RevisionRow[]): string[] {
  const problems: string[] = [];
  const seen = new Set<string>();
  for (const it of items) {
    if (!ID.test(it.id)) problems.push(`${it.id} is not a register id (A, B or C and a number)`);
    else if (seen.has(it.id)) problems.push(`${it.id} is in the register twice`);
    seen.add(it.id);
    if (!VERDICTS.includes(it.verdict)) problems.push(`${it.id} has the verdict "${it.verdict}", which is not accept, reject, verify or partial`);
    if (!RELEASE.test(it.release)) problems.push(`${it.id} has the release "${it.release}", which is not a version (v1.1, v2), deferred or —`);
    if (!STATUSES.includes(it.status)) problems.push(`${it.id} has the status "${it.status}", which is not open, changed or rejected`);
    if (it.status === 'rejected' && it.closing === '') problems.push(`${it.id} is rejected without a reason in closing`);
  }
  if (version !== undefined) {
    const byId = new Map(rows.map((r) => [r.id, r]));
    for (const it of items.filter((i) => i.release === version && MUST_CLOSE.includes(i.verdict))) {
      if (it.status === 'open') {
        problems.push(`${it.id} (${it.verdict}, ${version}) is still open: close it as changed, naming its ledger rows, or as rejected, with a reason`);
        continue;
      }
      if (it.status !== 'changed') continue;
      const named = [...new Set(it.closing.match(ROW_ID) ?? [])];
      for (const id of named) {
        const row = byId.get(id);
        if (!row) problems.push(`${it.id} names ${id}, which is not a row of the change ledger`);
        else if (row.item !== it.id) problems.push(`${it.id} names ${id}, whose item is ${row.item}`);
      }
      const carried = named.map((id) => byId.get(id)).filter((r): r is RevisionRow => r?.item === it.id);
      if (it.id.startsWith('A')) {
        if (named.length === 0) problems.push(`${it.id} is changed, but its closing names no ledger row`);
        else if (carried.length > 0 && !carried.some((r) => r.source !== '' && r.source !== '—')) problems.push(`${it.id} is changed, but none of its rows (${carried.map((r) => r.id).join(', ')}) names a source`);
      } else if (it.closing === '') {
        problems.push(`${it.id} is changed, but closing says nothing`);
      }
    }
    for (const row of rows) {
      if (row.item !== '' && row.item !== '—' && !seen.has(row.item)) problems.push(`${row.id} names the item ${row.item}, which the register does not hold`);
    }
  }
  return problems;
}

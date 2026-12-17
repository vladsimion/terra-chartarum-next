import { stageAtLeast } from '../registry/stages.js';

/*
 * The changed-claim ledger (spec 009, contracts/review-tooling.md): every change to the author's text or
 * data is a row, approved by the author before the essay leaves Draft. Pure: text in, rows and problems out.
 */
export interface LedgerRow {
  id: string;
  line: string;
  legacy: string;
  proposed: string;
  reason: string;
  status: string;
  approvedBy: string;
  date: string;
}

const COLUMNS = 8;

/** The cells of each row of the first table whose header `isHeader` accepts, with exactly `columns` cells; any other text is ignored. */
export function tableRows(markdown: string, isHeader: (cells: string[]) => boolean, columns: number): string[][] {
  const rows: string[][] = [];
  let inTable = false;
  for (const line of markdown.split('\n')) {
    const cells = line.trim().startsWith('|') ? line.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim()) : null;
    if (!cells) {
      if (inTable && rows.length > 0) break;
      continue;
    }
    if (isHeader(cells)) {
      inTable = true;
      continue;
    }
    if (!inTable || /^-+$/.test(cells[0] ?? '') || cells.length !== columns) continue;
    rows.push(cells);
  }
  return rows;
}

/** The rows of the first table whose header starts `| id |`; any other text is ignored. */
export function parseLedger(markdown: string): LedgerRow[] {
  return tableRows(markdown, (cells) => cells[0] === 'id', COLUMNS).map((cells) => {
    const [id, line, legacy, proposed, reason, status, approvedBy, date] = cells as [string, string, string, string, string, string, string, string];
    return { id, line, legacy, proposed, reason, status, approvedBy, date };
  });
}

/*
 * The change ledger of a revision (spec 013 research R3, ADR 0032 §3): one per published version, at
 * `docs/review/<slug>-<version>-changes.md`. `line` names lines of the previous published body; `item` a
 * register item or `—`; `source` an Evidence or bibliography ID or `—`. A reason starting `[argument]`
 * marks an argument change. Statuses and approval are the port ledger's (`ledgerProblems`).
 */
export interface RevisionRow {
  id: string;
  line: string;
  previous: string;
  proposed: string;
  reason: string;
  item: string;
  source: string;
  status: string;
  approvedBy: string;
  date: string;
}

const REVISION_COLUMNS = 10;

/** The rows of the first table headed `| id | line | previous | …`; other tables (a spec 009 port ledger among them) and prose are ignored. */
export function parseRevisionLedger(markdown: string): RevisionRow[] {
  return tableRows(markdown, (cells) => cells[0] === 'id' && cells[1] === 'line' && cells[2] === 'previous', REVISION_COLUMNS).map((cells) => {
    const [id, line, previous, proposed, reason, item, source, status, approvedBy, date] = cells as [string, string, string, string, string, string, string, string, string, string];
    return { id, line, previous, proposed, reason, item, source, status, approvedBy, date };
  });
}

/** The part of a row `ledgerProblems` judges: the same for a port-ledger row and a revision row. */
type Judged = Pick<LedgerRow, 'id' | 'status' | 'approvedBy' | 'date'>;

/** What is wrong with the ledger for an essay at `stage` (undefined while there is no essay yet). Empty when it is fine. */
export function ledgerProblems(rows: readonly Judged[], stage: string | undefined): string[] {
  const problems: string[] = [];
  for (const row of rows) {
    if (!['pending', 'approved', 'rejected'].includes(row.status)) {
      problems.push(`${row.id} has the status "${row.status}", which is not pending, approved or rejected`);
    } else if (row.status === 'pending' && stageAtLeast(stage, 'Build')) {
      problems.push(`${row.id} is still pending and the essay is at ${stage}`);
    } else if (row.status === 'approved') {
      if (row.approvedBy === '') problems.push(`${row.id} is approved but names nobody`);
      else if (!/^\d{4}-\d{2}-\d{2}$/.test(row.date)) problems.push(`${row.id} is approved but has no date`);
    }
  }
  return problems;
}

/** The report of `npm run essay:ledger`: each pending row, a count, and exit 1 while any row is pending. */
export function ledgerSummary(rows: readonly LedgerRow[]): { code: 0 | 1; lines: string[] } {
  const pending = rows.filter((r) => r.status === 'pending');
  const lines = pending.map((r) => `${r.id} (legacy line ${r.line}): ${r.legacy}`);
  lines.push(`essay:ledger: ${pending.length} of ${rows.length} rows pending`);
  return { code: pending.length > 0 ? 1 : 0, lines };
}


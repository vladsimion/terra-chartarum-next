import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { parseRevisionLedger, type RevisionRow } from '../../../src/essays/ledger.js';
import { parseRegister, registerProblems, type RegisterItem } from '../../../src/essays/register.js';
import { foldRevision, revisionProblems } from '../../../src/essays/revision.js';

/*
 * Spec 013 US3-1, FR-005, SC-001 (T029): every review-register item marked accept, verify or partial for
 * the version being published is closed before it publishes: `changed`, naming the ledger rows that carry
 * it, or `rejected`, with its reason. A research-integrity item (A) is changed only with a source.
 */
const REGISTER = `# A register

Prose before the table is ignored.

| id | item | verdict | release | status | closing |
|---|---|---|---|---|---|
| A1 | Drobeta | reject | v2 | rejected | The essay is right: Decree 197/1972. |
| A2 | Hereford | verify | v2 | open | |
| B2 | Percentages | accept | v1.1 | changed | Component output, no ledger row. |
| C10 | Metadata | reject | — | rejected | Accurate as it stands. |

## Items

| id | not | the | register | table | at all |
|---|---|---|---|---|---|
| A9 | x | y | z | w | v |
`;

const item = (over: Partial<RegisterItem> = {}): RegisterItem => ({ id: 'A2', item: 'Hereford', verdict: 'verify', release: 'v2', status: 'open', closing: '', ...over });
const ledgerRow = (over: Partial<RevisionRow> = {}): RevisionRow => ({ id: 'C001', line: '279', previous: 'a', proposed: 'b', reason: '[argument] the Find changes', item: 'A2', source: 'tc:tc:evidence:evidence-000900', status: 'approved', approvedBy: 'Vlad Simion', date: '2026-12-20', ...over });

describe('parseRegister (T029)', () => {
  it('reads the six columns of the register table and ignores prose and other tables', () => {
    expect(parseRegister(REGISTER)).toEqual([
      { id: 'A1', item: 'Drobeta', verdict: 'reject', release: 'v2', status: 'rejected', closing: 'The essay is right: Decree 197/1972.' },
      item(),
      { id: 'B2', item: 'Percentages', verdict: 'accept', release: 'v1.1', status: 'changed', closing: 'Component output, no ledger row.' },
      { id: 'C10', item: 'Metadata', verdict: 'reject', release: '—', status: 'rejected', closing: 'Accurate as it stands.' },
    ]);
  });
});

describe('registerProblems: the register itself (T029)', () => {
  it('finds nothing wrong with a well-formed register while nothing is being published', () => {
    expect(registerProblems(parseRegister(REGISTER), undefined, [])).toEqual([]);
  });

  it('fails an unknown id, verdict, release or status, and an id used twice', () => {
    expect(registerProblems([item({ id: 'D1' })], undefined, [])).toEqual(['D1 is not a register id (A, B or C and a number)']);
    expect(registerProblems([item({ verdict: 'maybe' })], undefined, [])).toEqual(['A2 has the verdict "maybe", which is not accept, reject, verify or partial']);
    expect(registerProblems([item({ release: 'v3-ish' })], undefined, [])).toEqual(['A2 has the release "v3-ish", which is not a version (v1.1, v2), deferred or —']);
    expect(registerProblems([item({ status: 'done' })], undefined, [])).toEqual(['A2 has the status "done", which is not open, changed or rejected']);
    expect(registerProblems([item(), item({ item: 'again' })], undefined, [])).toEqual(['A2 is in the register twice']);
  });

  it('needs a reason for every rejected item, whatever its release', () => {
    expect(registerProblems([item({ status: 'rejected', release: 'deferred' })], undefined, [])).toEqual(['A2 is rejected without a reason in closing']);
  });
});

describe('registerProblems: closing the items of the version being published (T029, US3-1)', () => {
  it('blocks every accept, verify or partial item of that version that is still open', () => {
    const items = [item(), item({ id: 'B1', verdict: 'accept' }), item({ id: 'B3', verdict: 'partial' }), item({ id: 'A5', verdict: 'reject', status: 'open' })];
    expect(registerProblems(items, 'v2', [])).toEqual([
      'A2 (verify, v2) is still open: close it as changed, naming its ledger rows, or as rejected, with a reason',
      'B1 (accept, v2) is still open: close it as changed, naming its ledger rows, or as rejected, with a reason',
      'B3 (partial, v2) is still open: close it as changed, naming its ledger rows, or as rejected, with a reason',
    ]);
  });

  it('leaves the items of other releases alone', () => {
    expect(registerProblems([item({ release: 'v1.1' }), item({ id: 'A3', release: 'deferred' })], 'v2', [])).toEqual([]);
  });

  it('closes an item changed through ledger rows that exist and carry it', () => {
    expect(registerProblems([item({ status: 'changed', closing: 'C001; Westrem 2001' })], 'v2', [ledgerRow()])).toEqual([]);
  });

  it('fails a closing that names a row the ledger does not hold, or a row that carries another item', () => {
    expect(registerProblems([item({ status: 'changed', closing: 'C001, C007' })], 'v2', [ledgerRow()])).toEqual(['A2 names C007, which is not a row of the change ledger']);
    expect(registerProblems([item({ status: 'changed', closing: 'C001' })], 'v2', [ledgerRow({ item: 'A3' })])).toEqual(['A2 names C001, whose item is A3', 'C001 names the item A3, which the register does not hold']);
  });

  it('changes a research-integrity item (A) only through a row with a source; a method or reading item needs none', () => {
    const noSource = ledgerRow({ source: '—' });
    expect(registerProblems([item({ status: 'changed', closing: 'C001' })], 'v2', [noSource])).toEqual(['A2 is changed, but none of its rows (C001) names a source']);
    expect(registerProblems([item({ status: 'changed', closing: 'by hand' })], 'v2', [])).toEqual(['A2 is changed, but its closing names no ledger row']);
    expect(registerProblems([item({ id: 'C3', verdict: 'accept', status: 'changed', closing: 'C001 (the abstract, added)' })], 'v2', [{ ...noSource, item: 'C3' }])).toEqual([]);
  });

  it('closes a method or reading item changed in markup or component output only by saying so, as v1.1 did', () => {
    expect(registerProblems([item({ id: 'C7', verdict: 'accept', release: 'v1.1', status: 'changed', closing: 'Markup only, no ledger row.' })], 'v1.1', [])).toEqual([]);
    expect(registerProblems([item({ id: 'C7', verdict: 'accept', release: 'v1.1', status: 'changed', closing: '' })], 'v1.1', [])).toEqual(['C7 is changed, but closing says nothing']);
  });

  it('closes an item rejected with a reason', () => {
    expect(registerProblems([item({ status: 'rejected', closing: 'Westrem 2001 places the only DACIA label in Scandinavia.' })], 'v2', [])).toEqual([]);
  });

  it('fails a ledger row that names an item the register does not hold', () => {
    expect(registerProblems([item({ status: 'changed', closing: 'C001' })], 'v2', [ledgerRow(), ledgerRow({ id: 'C002', item: 'A11' }), ledgerRow({ id: 'C003', item: '—' })])).toEqual(['C002 names the item A11, which the register does not hold']);
  });
});

/*
 * The revision path refuses to publish while the register named by `revision.register` has an item open
 * (FR-005): `revisionProblems` (and so `essay:revision` and `foldRevision`) carry the register's problems.
 */
const MAJOR = { version: 'v2', kind: 'major', base_commit: 'abc1234', changes: 'docs/review/x-v2-changes.md', register: 'docs/review/x-register.md', note: 'The review.', review_frozen_on: '2026-12-01', signoffs: { historical: { by: 'A', on: '2026-12-15' }, cartographic: { by: 'B', on: '2026-12-15' }, data: { by: 'C', on: '2026-12-15' } } };
const essay = { tier: 'research_essay', version: 'v1.1', changelog: [{ version: 'v1' }, { version: 'v1.1' }], revision: MAJOR };

describe('the revision path reads the register (T029)', () => {
  it('blocks publishing, and the fold, while an item of the version is open', () => {
    const open = 'A2 (verify, v2) is still open: close it as changed, naming its ledger rows, or as rejected, with a reason';
    expect(revisionProblems(essay, [ledgerRow()], '2026-12-20', [item()])).toEqual([open]);
    expect(() => foldRevision(essay, [ledgerRow()], 'def5678', '2026-12-20', [item()])).toThrow(open);
    expect(revisionProblems(essay, [ledgerRow()], '2026-12-20', [item({ status: 'changed', closing: 'C001' })])).toEqual([]);
  });

  it('asks for the register a revision names but was not given', () => {
    expect(revisionProblems(essay, [ledgerRow()], '2026-12-20')).toEqual(['revision.register names docs/review/x-register.md, which was not read']);
  });

  it('accepts only a register under docs/review', () => {
    expect(revisionProblems({ ...essay, revision: { ...MAJOR, register: 'elsewhere.md' } }, [ledgerRow()], '2026-12-20', [])).toEqual(['revision.register: the review register, docs/review/<name>.md']);
  });
});

/*
 * Trench A's register (`docs/review/anchor-essay-register.md`, canonical since T002) is well formed, and
 * every version already published has closed its items, checked against that version's own ledger.
 */
describe("Trench A's register in this repository (T029)", () => {
  const items = parseRegister(readFileSync('docs/review/anchor-essay-register.md', 'utf8'));
  const record = parse(readFileSync('content/essay/essay-000001.yaml', 'utf8')) as { changelog?: { version: string; changes?: string }[] };

  it('holds the review items, well formed', () => {
    expect(items.length).toBeGreaterThanOrEqual(27);
    expect(registerProblems(items, undefined, [])).toEqual([]);
  });

  it.each((record.changelog ?? []).filter((e) => e.changes !== undefined).map((e) => [e.version, e.changes!] as const))('closed every item released in %s (ledger %s)', (version, changes) => {
    expect(registerProblems(items, version, parseRevisionLedger(readFileSync(changes, 'utf8')))).toEqual([]);
  });
});

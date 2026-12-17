import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { RevisionRow } from '../../../src/essays/ledger.js';
import { parseRegister, REGISTERS, registerProblems, type RegisterItem } from '../../../src/essays/register.js';
import { revisionReport } from '../../../src/essays/revision.js';

/*
 * Spec 013 US3 (T029, FR-005, SC-001): the review register is a table with a closed vocabulary. Before a
 * revision publishes, every item released in it with verdict accept, verify or partial is closed: `changed`,
 * naming ledger rows of that revision that exist, or `rejected`, with its reason.
 */
const REAL = readFileSync(REGISTERS['dacia-lapidarium']!, 'utf8');

const item = (over: Partial<RegisterItem> = {}): RegisterItem => ({ id: 'A2', item: 'Hereford', verdict: 'verify', release: 'v2', status: 'open', closing: '', ...over });
const row = (over: Partial<RevisionRow> = {}): RevisionRow => ({ id: 'C001', line: '9', previous: 'a', proposed: 'b', reason: 'a correction', item: 'A2', source: '—', status: 'approved', approvedBy: 'Vlad Simion', date: '2026-12-20', ...over });

describe('parseRegister (T029)', () => {
  it('reads every row of the real register, with no problem in its vocabulary', () => {
    const items = parseRegister(REAL);
    expect(items.map((i) => i.id)).toEqual(expect.arrayContaining(['A1', 'A10', 'B1', 'B8', 'C1', 'C10']));
    expect(items.every((i) => /^[ABC][1-9]\d*$/.test(i.id))).toBe(true);
    expect(registerProblems(items)).toEqual([]);
  });

  it('keeps A1 rejected with Decree 197 of 1972 as its reason', () => {
    const a1 = parseRegister(REAL).find((i) => i.id === 'A1');
    expect(a1).toMatchObject({ verdict: 'reject', status: 'rejected' });
    expect(a1?.closing).toMatch(/197/);
  });

  it('ignores the text around the table', () => {
    expect(parseRegister('# R\n\n| id | item | verdict | release | status | closing |\n|---|---|---|---|---|---|\n| A2 | Hereford | verify | v2 | open | |\n\n## Items\n\n| x | y |\n')).toEqual([item()]);
  });
});

describe('registerProblems: the vocabulary (T029)', () => {
  it.each([
    [item({ id: 'D1' }), 'register D1: the id is not A, B or C and a number'],
    [item({ verdict: 'maybe' }), 'register A2: unknown verdict "maybe" (accept, reject, verify, partial)'],
    [item({ release: 'v3' }), 'register A2: unknown release "v3" (v1.1, v2, deferred, —)'],
    [item({ status: 'done' }), 'register A2: unknown status "done" (open, changed, rejected)'],
    [item({ status: 'changed' }), 'register A2: changed without a closing (its ledger rows and sources)'],
    [item({ status: 'rejected' }), 'register A2: rejected without a closing (the reason)'],
    [item({ verdict: 'reject', closing: 'Wrong.' }), 'register A2: verdict reject but status open'],
    [item({ release: '—' }), 'register A2: release — is for a rejected item that changes nothing, but status is open'],
  ])('fails %#', (bad, problem) => {
    expect(registerProblems([bad])).toEqual([problem]);
  });

  it('fails a repeated id', () => {
    expect(registerProblems([item(), item()])).toEqual(['register A2: the id is used twice']);
  });
});

describe('registerProblems: closing a release (T029)', () => {
  const v2 = (items: RegisterItem[], rows: RevisionRow[] = []) => registerProblems(items, { release: 'v2', rows });

  it('lists every open item of the release with verdict accept, verify or partial', () => {
    expect(v2([item(), item({ id: 'B1', verdict: 'accept', item: 'VACAT' }), item({ id: 'A3', release: 'deferred' }), item({ id: 'B2', release: 'v1.1' })])).toEqual([
      'register A2 (verify, v2) is still open: Hereford',
      'register B1 (accept, v2) is still open: VACAT',
    ]);
  });

  it('accepts a changed item naming ledger rows that exist, and a rejected item with its reason', () => {
    expect(v2([item({ status: 'changed', closing: 'C001, C002; tc:tc:evidence:ev-000123' }), item({ id: 'A3', status: 'rejected', closing: 'The essay is right.' })], [row(), row({ id: 'C002' })])).toEqual([]);
  });

  it('fails a changed item that names no ledger row, or one the ledger does not hold, or one recorded for another item', () => {
    expect(v2([item({ status: 'changed', closing: 'reworded' })])).toEqual(['register A2: changed in v2 but names no row of its change ledger']);
    expect(v2([item({ status: 'changed', closing: 'C009' })], [row()])).toEqual(['register A2: names C009, which the change ledger does not hold']);
    expect(v2([item({ status: 'changed', closing: 'C001' }), item({ id: 'A3', status: 'rejected', closing: 'No.' })], [row({ item: 'A3' })])).toEqual(['register A2: names C001, which the ledger records for A3']);
  });

  it('fails a ledger row naming an item the register does not hold', () => {
    expect(v2([item({ status: 'rejected', closing: 'No.' })], [row({ item: 'A11' }), row({ id: 'C002', item: '—' })])).toEqual(['C001 names register item A11, which the register does not hold']);
  });

  it('lists every open v2 item of the real register while v2 is prepared', () => {
    const problems = v2(parseRegister(REAL));
    expect(problems.length).toBeGreaterThan(0);
    expect(problems).toContain('register A2 (verify, v2) is still open: Hereford: DACIA placed in Scandinavia');
    expect(problems.some((p) => p.startsWith('register A1 '))).toBe(false);
  });
});

describe('revisionReport with the register (T029)', () => {
  it('counts the register problems among those that block publishing', () => {
    const essay = { slug: 'x', revision: { version: 'v2', kind: 'major', changes: 'docs/review/x-v2-changes.md', base_commit: 'abc1234' } };
    const { code, lines } = revisionReport(essay, 'A body.\n', 'A body.\n', [], '2026-12-20', [item()]);
    expect(code).toBe(1);
    expect(lines).toContain('register A2 (verify, v2) is still open: Hereford');
  });
});

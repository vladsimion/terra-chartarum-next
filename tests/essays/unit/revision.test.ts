import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { parseRevisionLedger, type RevisionRow } from '../../../src/essays/ledger.js';
import { firstVersionCommit, foldRevision, previousBody, revisionProblems, revisionReport, revisionUnderCheck, unrecordedChanges, writeFold } from '../../../src/essays/revision.js';
import { gitReader } from '../../../src/essays/versions.js';
import { loadRegistry } from '../../../src/registry/load.js';

/*
 * Spec 013 US1 (ADR 0032 §4, contracts/revision-tooling.md): every paragraph of the previous published body
 * is in the new body by its words, or a change-ledger row names one of its lines. The pure part.
 */
const PREVIOUS = [
  '---', // 1
  'title: X', // 2
  '---', // 3
  '', // 4
  '<Section id="a" title="A">', // 5
  '', // 6
  'The map leaves the *interior* blank.', // 7
  '', // 8
  'VACAT marks a deliberate blank,', // 9
  'scored from 0 to 5.', // 10
  '', // 11
  'A third paragraph stays as it was.', // 12
  '', // 13
  '</Section>', // 14
].join('\n');

const row = (line: string) => ({ line });

describe('unrecordedChanges (US1-1, US1-2)', () => {
  it('finds nothing when the body is unchanged', () => {
    expect(unrecordedChanges(PREVIOUS, PREVIOUS, [])).toEqual([]);
  });

  it('finds nothing when only the markup changed: emphasis, headings, components, a paragraph moved inside other markup', () => {
    const remarked = PREVIOUS.replace('The map leaves the *interior* blank.', '### The map leaves the interior blank.').replace('<Section id="a" title="A">', '<Section id="a" title="A, renamed">');
    expect(unrecordedChanges(PREVIOUS, remarked, [])).toEqual([]);
  });

  it('names the previous line span of a reworded paragraph with no row', () => {
    const reworded = PREVIOUS.replace('VACAT marks a deliberate blank,', 'VACAT marks unrepresented space,');
    expect(unrecordedChanges(PREVIOUS, reworded, [])).toEqual([{ line: 9, end: 10 }]);
  });

  it('names a removed paragraph', () => {
    const removed = PREVIOUS.replace('A third paragraph stays as it was.\n\n', '');
    expect(unrecordedChanges(PREVIOUS, removed, [])).toEqual([{ line: 12, end: 12 }]);
  });

  it('accepts a change that a row covers by any line of the paragraph, in the row\'s own wording of lines', () => {
    const reworded = PREVIOUS.replace('VACAT marks a deliberate blank,', 'VACAT marks unrepresented space,');
    for (const lines of ['9', '10', '9 to 10', '3, 10', '8 to 9 (the definition)']) {
      expect(unrecordedChanges(PREVIOUS, reworded, [row(lines)]), lines).toEqual([]);
    }
    expect(unrecordedChanges(PREVIOUS, reworded, [row('7'), row('11 to 12')])).toEqual([{ line: 9, end: 10 }]);
  });

  it('needs no row for a paragraph that was only added', () => {
    const added = PREVIOUS.replace('</Section>', 'An abstract, new in this version.\n\n</Section>');
    expect(unrecordedChanges(PREVIOUS, added, [])).toEqual([]);
  });
});

/*
 * T010 (ADR 0032 §5, research R5): what must hold before a revision publishes. A minor version needs one
 * editor sign-off and no pending rows; a major one a review freeze, the tier's sign-offs on or after the end
 * of the tier's cooling-off, at least one [argument] row and no pending rows. The version must increase,
 * and the kind must match the jump.
 */
const ledgerRow = (over: Partial<RevisionRow> = {}): RevisionRow => ({ id: 'C001', line: '9', previous: 'a', proposed: 'b', reason: 'a correction', item: 'A1', source: '—', status: 'approved', approvedBy: 'Vlad Simion', date: '2026-12-16', ...over });
const ARGUMENT = ledgerRow({ id: 'C002', reason: '[argument] the Find changes' });
const MINOR = { version: 'v1.1', kind: 'minor', base_commit: 'abc1234', changes: 'docs/review/x-v1.1-changes.md', note: 'Corrections.', signoffs: { editor: { by: 'Vlad Simion', on: '2026-12-16' } } };
const signed = (on: string) => ({ historical: { by: 'A', on }, cartographic: { by: 'B', on }, data: { by: 'C', on } });
const MAJOR = { version: 'v2', kind: 'major', base_commit: 'abc1234', changes: 'docs/review/x-v2-changes.md', note: 'The review.', review_frozen_on: '2026-12-01', signoffs: signed('2026-12-15') };
const essay = (revision: unknown, over: Record<string, unknown> = {}) => ({ tier: 'research_essay', version: 'v1', ...over, revision });
const TODAY = '2026-12-20';

describe('revisionProblems: a minor version (T010)', () => {
  it('is ready with an editor sign-off and every row approved or rejected', () => {
    expect(revisionProblems(essay(MINOR), [ledgerRow(), ledgerRow({ id: 'C003', status: 'rejected', approvedBy: '', date: '' })], TODAY)).toEqual([]);
    expect(revisionProblems(essay(MINOR), [], TODAY)).toEqual([]);
  });

  it('is blocked by a pending row, a missing editor sign-off, or an argument change', () => {
    expect(revisionProblems(essay(MINOR), [ledgerRow({ status: 'pending', approvedBy: '', date: '' })], TODAY)).toEqual(['C001 is still pending']);
    expect(revisionProblems(essay({ ...MINOR, signoffs: {} }), [], TODAY)).toEqual(['revision.signoffs.editor: an editor sign-off with by and a date (on)']);
    expect(revisionProblems(essay(MINOR), [ARGUMENT], TODAY)).toEqual(['C002 is an argument change, which makes this a major version']);
  });

  it('reports a malformed row as the port ledger does', () => {
    expect(revisionProblems(essay(MINOR), [ledgerRow({ approvedBy: '' })], TODAY)).toEqual(['C001 is approved but names nobody']);
  });
});

describe('revisionProblems: a major version (T010)', () => {
  it('is ready with a freeze, the tier\'s sign-offs after the cooling-off, and an [argument] row', () => {
    expect(revisionProblems(essay(MAJOR), [ARGUMENT], TODAY)).toEqual([]);
  });

  it('needs at least one [argument] row', () => {
    expect(revisionProblems(essay(MAJOR), [ledgerRow()], TODAY)).toEqual(['a major version needs at least one approved [argument] row']);
  });

  it('needs the review freeze', () => {
    expect(revisionProblems(essay({ ...MAJOR, review_frozen_on: undefined }), [ARGUMENT], TODAY)).toEqual(['revision.review_frozen_on: the day the revision was frozen for review (YYYY-MM-DD)']);
  });

  it.each([
    ['field_note', 2, '2026-12-02', '2026-12-03'],
    ['essay', 7, '2026-12-07', '2026-12-08'],
    ['research_essay', 14, '2026-12-14', '2026-12-15'],
  ])('waits the %s cooling-off of %i days: a sign-off on %s is too early, on %s it holds', (tier, days, early, onTime) => {
    expect(revisionProblems(essay({ ...MAJOR, signoffs: signed(onTime) }, { tier }), [ARGUMENT], TODAY)).toEqual([]);
    const found = revisionProblems(essay({ ...MAJOR, signoffs: signed(early) }, { tier }), [ARGUMENT], TODAY);
    expect(found).toEqual(['historical', 'cartographic', 'data'].map((k) => `revision.signoffs.${k}: a ${k} sign-off at least ${days} days after review_frozen_on 2026-12-01`));
  });

  it('needs every sign-off of the tier, and an inherited essay its inheritance sign-off with no cooling-off', () => {
    const { data: _data, ...twoOfThree } = signed('2026-12-15');
    expect(revisionProblems(essay({ ...MAJOR, signoffs: twoOfThree }), [ARGUMENT], TODAY)).toEqual(['revision.signoffs.data: a data sign-off with by and a date (on)']);
    const inherited = { ...MAJOR, signoffs: { inheritance: { by: 'A', on: '2026-12-01' } } };
    expect(revisionProblems(essay(inherited, { tier: 'inherited' }), [ARGUMENT], TODAY)).toEqual([]);
  });

  it('refuses a sign-off dated after today', () => {
    expect(revisionProblems(essay(MAJOR), [ARGUMENT], '2026-12-14')).toEqual(['historical', 'cartographic', 'data'].map((k) => `revision.signoffs.${k}: a sign-off dated no later than today, 2026-12-14`));
  });
});

describe('revisionProblems: the block itself (T010)', () => {
  it('must be an object', () => {
    expect(revisionProblems(essay('v2 soon'), [], TODAY)).toEqual(['revision: a revision block with version, kind, base_commit, changes, note and signoffs']);
  });

  it('must name a later version, of the kind its jump makes', () => {
    expect(revisionProblems(essay({ ...MINOR, version: 'v1' }), [], TODAY)).toEqual(['revision.version: a version later than the published v1']);
    expect(revisionProblems(essay({ ...MINOR, version: 'v0.9' }), [], TODAY)).toEqual(['revision.version: a version later than the published v1']);
    expect(revisionProblems(essay({ ...MINOR, version: 'two' }), [], TODAY)).toEqual(['revision.version: a version such as v1.1 or v2']);
    expect(revisionProblems(essay({ ...MINOR, version: 'v2' }), [], TODAY)).toEqual(['revision.kind: major, since v1 to v2 changes the major number']);
    expect(revisionProblems(essay({ ...MAJOR, version: 'v1.2' }), [ARGUMENT], TODAY)).toEqual(['revision.kind: minor, since v1 to v1.2 keeps the major number']);
    expect(revisionProblems(essay({ ...MINOR, kind: 'patch' }), [], TODAY)).toEqual(['revision.kind: minor or major']);
    expect(revisionProblems(essay({ ...MINOR, version: 'v1.2' }, { version: 'v1.1' }), [], TODAY)).toEqual([]);
  });

  it('names its base commit, its change ledger and its changelog note', () => {
    expect(revisionProblems(essay({ ...MINOR, base_commit: 'HEAD' }), [], TODAY)).toEqual(['revision.base_commit: the commit of the published body being revised (7 to 40 hex digits)']);
    expect(revisionProblems(essay({ ...MINOR, changes: 'notes.txt' }), [], TODAY)).toEqual(['revision.changes: the change ledger, docs/review/<slug>-<version>-changes.md']);
    expect(revisionProblems(essay({ ...MINOR, note: ' ' }), [], TODAY)).toEqual(['revision.note: what changed, for the changelog']);
  });
});

/*
 * T011 (ADR 0032 §6, data-model.md "State transitions"): publishing folds the block into the record. The
 * previous changelog entry gains the commit it was published at (so its superseded page can be built), the
 * new entry names its ledger, and the published version, sign-offs and freeze come from the block.
 */
describe('foldRevision (T011, US1-4)', () => {
  const V1 = { tier: 'research_essay', version: 'v1', published_on: '2026-11-18', review_frozen_on: '2026-11-01', signoffs: signed('2026-11-18'), changelog: [{ version: 'v1', on: '2026-11-18', note: 'First native edition.' }] };

  it('folds a minor revision: the editor sign-off joins the review sign-offs, the freeze stays', () => {
    const folded = foldRevision({ ...V1, revision: MINOR }, [ledgerRow()], 'b8819d1', TODAY);
    expect(folded).toEqual({
      tier: 'research_essay',
      version: 'v1.1',
      published_on: '2026-11-18',
      review_frozen_on: '2026-11-01',
      signoffs: { ...signed('2026-11-18'), editor: { by: 'Vlad Simion', on: '2026-12-16' } },
      changelog: [
        { version: 'v1', on: '2026-11-18', note: 'First native edition.', commit: 'b8819d1' },
        { version: 'v1.1', on: TODAY, note: 'Corrections.', changes: 'docs/review/x-v1.1-changes.md' },
      ],
    });
  });

  it('folds a major revision: its sign-offs and freeze replace the published ones', () => {
    const folded = foldRevision({ ...V1, revision: MAJOR }, [ARGUMENT], 'b8819d1', TODAY);
    expect(folded.version).toBe('v2');
    expect(folded.signoffs).toEqual(signed('2026-12-15'));
    expect(folded.review_frozen_on).toBe('2026-12-01');
    expect(folded.changelog).toEqual([
      { version: 'v1', on: '2026-11-18', note: 'First native edition.', commit: 'b8819d1' },
      { version: 'v2', on: TODAY, note: 'The review.', changes: 'docs/review/x-v2-changes.md' },
    ]);
    expect('revision' in folded).toBe(false);
  });

  it('drops the editor sign-off of an earlier minor version when a major one is folded', () => {
    const afterMinor = { ...V1, signoffs: { ...signed('2026-11-18'), editor: { by: 'Vlad Simion', on: '2026-12-16' } } };
    expect(foldRevision({ ...afterMinor, revision: MAJOR }, [ARGUMENT], 'b8819d1', TODAY).signoffs).toEqual(signed('2026-12-15'));
  });

  it('does not change the record it is given', () => {
    const before = { ...V1, revision: MINOR };
    const copy = structuredClone(before);
    foldRevision(before, [], 'b8819d1', TODAY);
    expect(before).toEqual(copy);
  });

  it('refuses while anything blocks, saying what', () => {
    expect(() => foldRevision({ ...V1, revision: MINOR }, [ledgerRow({ status: 'pending', approvedBy: '', date: '' })], 'b8819d1', TODAY)).toThrow('C001 is still pending');
    expect(() => foldRevision(V1, [], 'b8819d1', TODAY)).toThrow('no revision is being prepared');
    expect(() => foldRevision({ ...V1, revision: MINOR }, [], 'not a sha', TODAY)).toThrow('the commit v1 was published at');
  });
});

/*
 * T014 (ADR 0032 §4, quickstart 1): revision fidelity against git. The previous published body is read at
 * the revision's base commit while it is prepared, and at the previous version's recorded commit once it
 * is published; a commit the history does not hold fails, naming it. Then, for every essay in this registry
 * that is being revised or has been revised, no paragraph of the previous body is changed without a row.
 */
describe('previousBody (T014)', () => {
  const run = (cwd: string, ...args: string[]) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();
  let repo: string;
  let v1: string;

  beforeAll(() => {
    repo = mkdtempSync(path.join(tmpdir(), 'revision-'));
    run(repo, 'init', '-q');
    mkdirSync(path.join(repo, 'content/essay'), { recursive: true });
    writeFileSync(path.join(repo, 'content/essay/essay-000001.mdx'), PREVIOUS);
    run(repo, 'add', '.');
    run(repo, '-c', 'user.name=t', '-c', 'user.email=t@example.org', 'commit', '-qm', 'v1');
    v1 = run(repo, 'rev-parse', 'HEAD');
  });
  afterAll(() => rmSync(repo, { recursive: true, force: true }));

  const ID = 'tc:tc:essay:essay-000001';

  it('reads the base commit of a revision in preparation, with the revision\'s ledger', async () => {
    const essay = { id: ID, version: 'v1', changelog: [{ version: 'v1' }], revision: { ...MINOR, base_commit: v1 } };
    expect(revisionUnderCheck(essay)).toEqual({ commit: v1, bodyFile: 'content/essay/essay-000001.mdx', ledger: 'docs/review/x-v1.1-changes.md' });
    expect(await previousBody(essay, gitReader(repo))).toBe(PREVIOUS);
  });

  it('reads the previous version\'s commit once the revision is published, with the current version\'s ledger', async () => {
    const essay = { id: ID, version: 'v1.1', changelog: [{ version: 'v1', commit: v1 }, { version: 'v1.1', changes: 'docs/review/x-v1.1-changes.md' }] };
    expect(revisionUnderCheck(essay)).toEqual({ commit: v1, bodyFile: 'content/essay/essay-000001.mdx', ledger: 'docs/review/x-v1.1-changes.md' });
    expect(await previousBody(essay, gitReader(repo))).toBe(PREVIOUS);
  });

  it('has nothing to check for an essay published once and not being revised', async () => {
    const essay = { id: ID, version: 'v1', changelog: [{ version: 'v1' }] };
    expect(revisionUnderCheck(essay)).toBeUndefined();
    expect(await previousBody(essay, gitReader(repo))).toBeUndefined();
  });

  it('fails, naming the commit, when the history does not hold it', async () => {
    const essay = { id: ID, version: 'v1', slug: 'x', changelog: [{ version: 'v1' }], revision: { ...MINOR, base_commit: 'deadbeef' } };
    await expect(previousBody(essay, gitReader(repo))).rejects.toThrow('deadbeef');
  });
});

describe('revision fidelity in this registry (T014, US1-1, US1-2)', () => {
  it('finds no unrecorded change in any essay being revised or revised before', async () => {
    const { records } = await loadRegistry('.');
    for (const essay of records.filter((r) => r.family === 'essay')) {
      const target = revisionUnderCheck(essay);
      if (!target) continue;
      const previous = (await previousBody(essay, gitReader('.')))!;
      const current = readFileSync(target.bodyFile, 'utf8');
      const rows = target.ledger ? parseRevisionLedger(readFileSync(target.ledger, 'utf8')) : [];
      expect(unrecordedChanges(previous, current, rows), `${String(essay.slug)}: paragraphs of the previous version (lines) changed with no row in ${target.ledger ?? 'a change ledger'}`).toEqual([]);
    }
  });
});

/*
 * T017 (contracts/revision-tooling.md "Commands"): what `npm run essay:revision -- <slug>` reports, and how
 * `--publish` writes the fold into the record's YAML, keeping its comments and field order.
 */
describe('revisionReport (T017)', () => {
  const reworded = PREVIOUS.replace('VACAT marks a deliberate blank,', 'VACAT marks unrepresented space,');

  it('lists unrecorded changes by previous line span and every other problem, and exits 1 while anything blocks', () => {
    const { code, lines } = revisionReport(essay(MINOR, { slug: 'x' }), PREVIOUS, reworded, [ledgerRow({ line: '12', status: 'pending', approvedBy: '', date: '' })], TODAY);
    expect(code).toBe(1);
    expect(lines).toEqual([
      'unrecorded change: lines 9 to 10 of the previous version have no row in docs/review/x-v1.1-changes.md',
      'C001 is still pending',
      'essay:revision: x v1.1 (minor): 2 problems; not ready to publish',
    ]);
  });

  it('exits 0 and says so when the revision is ready', () => {
    expect(revisionReport(essay(MINOR, { slug: 'x' }), PREVIOUS, reworded, [ledgerRow({ line: '9' })], TODAY)).toEqual({
      code: 0,
      lines: ['essay:revision: x v1.1 (minor): ready; run `npm run essay:revision -- x --publish` to fold it'],
    });
  });
});

describe('writeFold (T017)', () => {
  const YAML = [
    '# Trench A',
    'id: tc:tc:essay:essay-000001',
    'slug: x',
    'version: v1 # current',
    'signoffs:',
    '  historical: {by: A, on: "2026-11-18"}',
    'changelog:',
    '  - version: v1',
    '    on: "2026-11-18"',
    '    note: First.',
    'revision:',
    '  version: v1.1',
    '  kind: minor',
    '',
  ].join('\n');

  it('writes the folded fields in place, drops the block and keeps comments and order', () => {
    const folded = { id: 'tc:tc:essay:essay-000001', slug: 'x', version: 'v1.1', signoffs: { historical: { by: 'A', on: '2026-11-18' }, editor: { by: 'B', on: '2026-12-16' } }, changelog: [{ version: 'v1', on: '2026-11-18', note: 'First.', commit: 'abc1234' }, { version: 'v1.1', on: '2026-12-20', note: 'Fixes.', changes: 'docs/review/x-v1.1-changes.md' }] };
    const out = writeFold(YAML, folded);
    expect(out.startsWith('# Trench A\nid: tc:tc:essay:essay-000001\nslug: x\nversion: v1.1')).toBe(true);
    expect(out).not.toContain('revision:');
    expect(parse(out)).toEqual(folded);
  });

  it('touches only what changed: untouched quoted dates keep their quotes and long lines stay on one line', () => {
    const long = `tier_reason: ${'word '.repeat(30).trim()}\nquestion: Where does it go,\n  and why?`;
    const folded = { id: 'tc:tc:essay:essay-000001', slug: 'x', tier_reason: 'word '.repeat(30).trim(), question: 'Where does it go, and why?', version: 'v1.1', signoffs: { historical: { by: 'A', on: '2026-11-18' } }, changelog: [{ version: 'v1', on: '2026-11-18', note: 'First.', commit: 'abc1234' }, { version: 'v1.1', on: '2026-12-20', note: 'Fixes.' }] };
    const out = writeFold(YAML.replace('slug: x\n', `slug: x\n${long}\n`), folded);
    expect(out).toContain(long); // a folded string in an untouched field stays folded
    expect(out).toContain('    on: "2026-11-18"\n    note: First.\n    commit: abc1234');
    expect(out).toMatch(/historical: \{ ?by: A, on: "2026-11-18" ?\}/);
    expect(parse(out)).toEqual(folded);
  });
});

/*
 * T018 (FR-002, FR-013, research R2, ADR 0032 §7): a fidelity check made when an essay was ported (spec 009)
 * is frozen to its first published version. While that version is current and unrevised the check reads the
 * working body; from the first revision on it reads the first version's body from git: at the revision's
 * base commit while v1 is still current, then at v1's recorded commit.
 */
describe('firstVersionCommit (T018)', () => {
  it('is nothing while the first version is current and not being revised: the working body is that version', () => {
    expect(firstVersionCommit({ version: 'v1', changelog: [{ version: 'v1' }] })).toBeUndefined();
  });

  it('is the base commit of the first revision while it is prepared', () => {
    expect(firstVersionCommit({ version: 'v1', changelog: [{ version: 'v1' }], revision: { ...MINOR, base_commit: 'abc1234' } })).toBe('abc1234');
  });

  it('is the first version\'s recorded commit once a later version is published, whatever is being revised now', () => {
    const log = [{ version: 'v1', commit: 'b8819d1' }, { version: 'v1.1', commit: 'c0ffee1' }, { version: 'v2' }];
    expect(firstVersionCommit({ version: 'v2', changelog: log })).toBe('b8819d1');
    expect(firstVersionCommit({ version: 'v2', changelog: log, revision: { ...MAJOR, version: 'v3', base_commit: 'abc1234' } })).toBe('b8819d1');
  });

  it('fails when a later version is published but the first one has no commit, rather than check the wrong body', () => {
    expect(() => firstVersionCommit({ version: 'v1.1', changelog: [{ version: 'v1' }, { version: 'v1.1' }] })).toThrow('changelog[0].commit');
  });
});

import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

/*
 * Spec 013 US5 (T054, US5-2): each Reading and each Seal defines the middle of its scale as well as the
 * ends, so a score of 2.5 can be argued with. The two "Scale anchors" tables in the Finds shed carry the
 * columns 0, 2.5 and 5, with a definition in every cell.
 *
 * Read from the body source rather than the preview build: v2 is a revision in preparation, which
 * `essay:preview` will not build until it is published (PR #324). The build test covers the rendered
 * page from then on.
 */
const BODY = 'content/essay/essay-000001.mdx';

const SEALS = ['MENSVRA', 'AVCTORITAS', 'NOMINA', 'LIMES', 'SILENTIVM'];
const READINGS = ['ORDINATIO', 'LITTERAE', 'RESTITVTIO', 'CORRECTIO', 'RASVRA', 'VACAT'];

const cells = (row: string): string[] => row.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());

/** The table under the heading `### Scale anchors · <title>`: its header and its body rows, as cells. */
const anchorTable = (title: string): { header: string[]; rows: string[][] } => {
  const lines = readFileSync(BODY, 'utf8').split('\n');
  const at = lines.findIndex((l) => l.trim() === `### Scale anchors · ${title}`);
  expect(at, `no "Scale anchors · ${title}" heading in ${BODY}`).toBeGreaterThanOrEqual(0);
  const table: string[] = [];
  for (const line of lines.slice(at + 1)) {
    if (line.trim().startsWith('|')) table.push(line);
    else if (table.length > 0) break;
  }
  const [header = '', , ...rows] = table;
  return { header: cells(header), rows: rows.map(cells) };
};

describe.each([
  ['the Five Seals', 'Seal', SEALS],
  ['the Six Readings', 'Reading', READINGS],
])('Scale anchors · %s (T054)', (title, first, names) => {
  it('has the columns 0, 2.5 and 5, in that order', () => {
    expect(anchorTable(title).header).toEqual([first, '0', '2.5', '5']);
  });

  it(`anchors every ${first.toLowerCase()} once, in the order the instrument lists them`, () => {
    expect(anchorTable(title).rows.map((r) => r[0])).toEqual(names);
  });

  it('gives a definition in every cell', () => {
    for (const row of anchorTable(title).rows) {
      expect(row, `${row[0]} has ${row.length - 1} anchors, not three`).toHaveLength(4);
      for (const [i, cell] of row.entries()) expect(cell, `${row[0]}, column ${i}, is empty`).not.toBe('');
    }
  });
});

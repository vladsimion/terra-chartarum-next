/*
 * Residence intervals (ADR 0029): authored rows of one layer, one per prince per seat, each bounded
 * by the charters it cites. The rows are not registry records; the loader reads the file and hands
 * the rows to the rules and the Atlas build, so both stay pure.
 */

/** Where the rows are authored. */
export const RESIDENCE_INTERVALS_PATH = 'data/layers/residence-intervals.yaml';

/** The asset value of the layer the rows are drawn as. */
export const DERIVED_RESIDENCE_INTERVALS = 'derived:residence-intervals';

/** An interval's id: `ri-` and four digits, never reused or renumbered. */
export const RESIDENCE_ID = /^ri-\d{4}$/;

/** The fields every row states (ADR 0029 §2). `reconstruction` and `note` are optional. */
export const RESIDENCE_FIELDS = ['id', 'place', 'prince', 'valid_from', 'valid_to', 'confidence'] as const;

/** One row as written: loosely typed, because judging it is the rules' job. */
export type ResidenceRow = Record<string, unknown>;

/** The rows of a parsed interval file: its `intervals` list, or an error message. */
export function intervalRows(parsed: unknown): { rows: unknown[] } | { error: string } {
  if (parsed === null || parsed === undefined) return { rows: [] };
  if (typeof parsed !== 'object' || Array.isArray(parsed)) return { error: 'the file must be a mapping with an `intervals` list' };
  const intervals = (parsed as Record<string, unknown>).intervals;
  if (intervals === undefined || intervals === null) return { rows: [] };
  if (!Array.isArray(intervals)) return { error: '`intervals` must be a list' };
  return { rows: intervals };
}

export const isRow = (value: unknown): value is ResidenceRow => value !== null && typeof value === 'object' && !Array.isArray(value);

/*
 * Hydronym forms (ADR 0031): a held river-name layer outside CND. One file holds two kinds of
 * authored row: forms (`hf-NNNN`), each an Attestation-shaped river × source × form with its
 * locator, marked `corpus: none` until CND is accepted; and derivations (`hd-NNNN`), each one
 * transmission path a scholar gives for a river's name, resting on textual Evidence. The rows are
 * not registry records; the loader reads the file and hands the rows to the rules and the Atlas
 * build, so both stay pure.
 */

/** The asset of the layer the rows belong to. */
export const HYDRONYM_ASSET = 'derived:hydronym-forms';
/** Where the rows are authored. */
export const HYDRONYM_PATH = 'data/layers/hydronym-forms.yaml';

export type HydronymKind = 'forms' | 'derivations';

/** The id prefix of each kind: an id is `<prefix>-` and four digits, never reused or renumbered. */
export const HYDRONYM_PREFIX: Record<HydronymKind, string> = { forms: 'hf', derivations: 'hd' };

/** The fields every row of each kind states (ADR 0031 §4–5). `corpus` (or `attestation`) is judged apart. */
export const HYDRONYM_FIELDS: Record<HydronymKind, readonly string[]> = {
  forms: ['id', 'river', 'source', 'locator', 'form', 'valid_from', 'valid_to', 'confidence'],
  derivations: ['id', 'river', 'path'],
};

/** One row as written: loosely typed, because judging it is the rules' job. */
export type HydronymRow = Record<string, unknown>;

/** The rows read from the hydronym file, by kind. */
export interface HydronymFile {
  forms: readonly unknown[];
  derivations: readonly unknown[];
}

/** The rows of the parsed hydronym file, or an error message. */
export function hydronymRows(parsed: unknown): { rows: HydronymFile } | { error: string } {
  if (parsed === null || parsed === undefined) return { rows: { forms: [], derivations: [] } };
  if (typeof parsed !== 'object' || Array.isArray(parsed)) return { error: 'the file must be a mapping with `forms` and `derivations` lists' };
  const out: { forms: unknown[]; derivations: unknown[] } = { forms: [], derivations: [] };
  for (const kind of ['forms', 'derivations'] as const) {
    const list = (parsed as Record<string, unknown>)[kind];
    if (list === undefined || list === null) continue;
    if (!Array.isArray(list)) return { error: `\`${kind}\` must be a list` };
    out[kind] = list;
  }
  return { rows: out };
}

export const isHydronymRow = (value: unknown): value is HydronymRow => value !== null && typeof value === 'object' && !Array.isArray(value);

/** The id pattern of a kind's rows. */
export const hydronymId = (kind: HydronymKind) => new RegExp(`^${HYDRONYM_PREFIX[kind]}-\\d{4}$`);

import { parseDate } from '../dates.js';
import { HYDRONYM_ASSET, HYDRONYM_FIELDS, HYDRONYM_PATH, hydronymId, isHydronymRow, type HydronymKind, type HydronymRow } from '../hydronyms.js';
import { CONFIDENCE_VALUES, LOCATOR_STATE_VALUES, TRANSMISSION_PATH_VALUES } from '../schemas/shared.js';
import type { RegistryRecord } from '../types.js';
import { defineRule, type Finding, type RuleContext, type Subject } from './framework.js';

/*
 * Hydronym forms and derivations (ADR 0031; spec 001 contracts/rule-ids.md). The rows are not
 * records, so each finding's subject is the row's id in the hydronym file. Without the rows (the
 * loader did not read the file) nothing is judged. All are errors at every lifecycle, as for
 * ethnonym mentions.
 */

const KINDS: readonly HydronymKind[] = ['forms', 'derivations'];

const subject = (row: unknown): Subject => ({ id: isHydronymRow(row) && typeof row.id === 'string' ? row.id : null, file: HYDRONYM_PATH });

const blank = (value: unknown) => value === undefined || value === null || (typeof value === 'string' && value.trim() === '');

const finding = (row: HydronymRow, field: string, expected: string): Finding => ({ record: subject(row), field, value: row[field], expected });

/** The rows of each kind with a well-formed id; the rest are HYDRONYM-ROW's alone. */
function wellFormed(ctx: RuleContext, kinds: readonly HydronymKind[] = KINDS): { kind: HydronymKind; row: HydronymRow }[] {
  const file = ctx.options.hydronyms;
  if (!file) return [];
  return kinds.flatMap((kind) =>
    file[kind].filter((row): row is HydronymRow => isHydronymRow(row) && typeof row.id === 'string' && hydronymId(kind).test(row.id)).map((row) => ({ kind, row })),
  );
}

/** ADR 0031 §4–5: a mapping with a unique id of its kind's prefix, every named field, and well-typed optional ones. */
export const hydronymRow = defineRule({
  id: 'HYDRONYM-ROW',
  from: 'always',
  check: (ctx) => {
    const file = ctx.options.hydronyms;
    if (!file) return [];
    const findings: Finding[] = [];
    const seen = new Set<string>();
    for (const kind of KINDS) {
      file[kind].forEach((row, i) => {
        if (!isHydronymRow(row)) {
          findings.push({ record: subject(row), field: `${kind}[${i}]`, value: row, expected: `a mapping with the fields of a row of ${kind}` });
          return;
        }
        if (typeof row.id !== 'string' || !hydronymId(kind).test(row.id)) {
          findings.push(finding(row, 'id', `an id of the form ${kind === 'forms' ? 'hf' : 'hd'}-NNNN`));
          return;
        }
        if (seen.has(row.id)) findings.push(finding(row, 'id', 'an id no other row uses'));
        seen.add(row.id);
        for (const field of HYDRONYM_FIELDS[kind].slice(1)) {
          if (blank(row[field])) findings.push(finding(row, field, `a ${field}`));
        }
        if (row.note !== undefined && typeof row.note !== 'string') findings.push(finding(row, 'note', 'a sentence'));
        if (kind === 'derivations') return;

        if (row.contested !== undefined && typeof row.contested !== 'boolean') findings.push(finding(row, 'contested', 'true or false'));
        const form = row.form;
        if (!blank(form) && (!isHydronymRow(form) || blank(form.text) || blank(form.language))) {
          findings.push(finding(row, 'form', 'a mapping with the text as the source writes it and the language of that text'));
        }
        const retrofitted = typeof row.attestation === 'string' && row.attestation.trim() !== '';
        if (!retrofitted && row.corpus !== 'none') findings.push(finding(row, 'corpus', '`none`, until the row names its CND attestation'));
      });
    }
    return findings;
  },
});

/** ADR 0031 §3: the river is a Place of `place_type: river`, located or not. */
export const hydronymPlace = defineRule({
  id: 'HYDRONYM-PLACE',
  from: 'always',
  check: (ctx) =>
    wellFormed(ctx).flatMap(({ row }) => {
      if (blank(row.river)) return [];
      const river = typeof row.river === 'string' ? ctx.index.get(row.river) : undefined;
      return river?.family === 'place' && river.place_type === 'river' ? [] : [finding(row, 'river', 'the id of a Place record with place_type river')];
    }),
});

/** ADR 0031 §4: a form names a Source and a locator inside it, pending until a person reads it. */
export const hydronymSource = defineRule({
  id: 'HYDRONYM-SOURCE',
  from: 'always',
  check: (ctx) =>
    wellFormed(ctx, ['forms']).flatMap(({ row }) => {
      const findings: Finding[] = [];
      if (!blank(row.source)) {
        const source = typeof row.source === 'string' ? ctx.index.get(row.source) : undefined;
        if (source?.family !== 'source') findings.push(finding(row, 'source', 'the id of a Source record'));
      }
      if (!blank(row.locator)) {
        const locator = row.locator;
        if (!isHydronymRow(locator) || !(LOCATOR_STATE_VALUES as readonly unknown[]).includes(locator.state)) {
          findings.push(finding(row, 'locator', `a locator with its value and a state, one of ${LOCATOR_STATE_VALUES.join(', ')}`));
        }
      }
      return findings;
    }),
});

/** ADR 0031 §4: the dates of the document carrying the form are EDTF (ADR 0007), and in order. */
export const hydronymDates = defineRule({
  id: 'HYDRONYM-DATES',
  from: 'always',
  check: (ctx) =>
    wellFormed(ctx, ['forms']).flatMap(({ row }) => {
      const findings: Finding[] = [];
      const from = parseDate(row.valid_from);
      const to = parseDate(row.valid_to);
      if (!blank(row.valid_from) && !from) findings.push(finding(row, 'valid_from', 'an EDTF date (ADR 0007)'));
      if (!blank(row.valid_to) && !to) findings.push(finding(row, 'valid_to', 'an EDTF date (ADR 0007)'));
      if (from && to && from.earliest > to.latest) findings.push(finding(row, 'valid_to', `a date not before valid_from (${String(row.valid_from)})`));
      return findings;
    }),
});

/** ADR 0031 §5: a derivation's path is a `transmission_path` value; `other` states the path in a note. */
export const hydronymPath = defineRule({
  id: 'HYDRONYM-PATH',
  from: 'always',
  check: (ctx) =>
    wellFormed(ctx, ['derivations']).flatMap(({ row }) => {
      if (blank(row.path)) return [];
      if (!(TRANSMISSION_PATH_VALUES as readonly unknown[]).includes(row.path)) return [finding(row, 'path', `one of ${TRANSMISSION_PATH_VALUES.join(', ')}`)];
      return row.path === 'other' && blank(row.note) ? [finding(row, 'note', 'a note stating the path, for `other`')] : [];
    }),
});

/** Textual Evidence about each feature of the hydronym layer, by feature id. */
function citations(records: readonly RegistryRecord[]): Map<string, RegistryRecord[]> {
  const layers = new Set(records.filter((r) => r.family === 'layer' && r.asset === HYDRONYM_ASSET).map((r) => r.id));
  const out = new Map<string, RegistryRecord[]>();
  for (const record of records) {
    if (record.family !== 'evidence' || record.evidence_type !== 'textual') continue;
    const target = record.target as { entity?: unknown; feature?: unknown } | undefined;
    if (!target || typeof target.entity !== 'string' || typeof target.feature !== 'string' || !layers.has(target.entity)) continue;
    out.set(target.feature, [...(out.get(target.feature) ?? []), record]);
  }
  return out;
}

/** ADR 0031 §5: every derivation rests on at least one textual Evidence citing the scholar who gives it. */
export const hydronymEvidence = defineRule({
  id: 'HYDRONYM-EVIDENCE',
  from: 'always',
  check: (ctx) => {
    const cited = citations(ctx.records);
    return wellFormed(ctx, ['derivations']).flatMap(({ row }) =>
      (cited.get(String(row.id)) ?? []).length > 0 ? [] : [finding(row, 'id', 'at least one Evidence record with evidence_type textual targeting this derivation')],
    );
  },
});

/** ADR 0031 §6: a form's confidence rates its identification; contested caps it, secure needs a verified locator. */
export const hydronymConfidence = defineRule({
  id: 'HYDRONYM-CONFIDENCE',
  from: 'always',
  check: (ctx) =>
    wellFormed(ctx, ['forms']).flatMap(({ row }) => {
      if (blank(row.confidence)) return [];
      if (!(CONFIDENCE_VALUES as readonly unknown[]).includes(row.confidence)) return [finding(row, 'confidence', `one of ${CONFIDENCE_VALUES.join(', ')}`)];
      if (row.contested === true && (row.confidence === 'secure' || row.confidence === 'probable')) {
        return [finding(row, 'confidence', 'at most possible for a contested identification')];
      }
      const verified = isHydronymRow(row.locator) && row.locator.state === 'verified';
      return row.confidence === 'secure' && !verified ? [finding(row, 'confidence', 'at most probable; secure needs a verified locator')] : [];
    }),
});

export const HYDRONYM_RULES = [hydronymRow, hydronymPlace, hydronymSource, hydronymDates, hydronymPath, hydronymEvidence, hydronymConfidence];

/** The ids of every row of the hydronym file, for REF-FEATURE; null when the file was not read. */
export function hydronymIds(ctx: RuleContext): Set<string> | null {
  const file = ctx.options.hydronyms;
  if (!file) return null;
  return new Set(
    [...file.forms, ...file.derivations]
      .filter(isHydronymRow)
      .map((r) => r.id)
      .filter((id): id is string => typeof id === 'string'),
  );
}

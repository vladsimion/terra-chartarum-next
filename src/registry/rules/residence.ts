import { parseDate } from '../dates.js';
import { DERIVED_RESIDENCE_INTERVALS, RESIDENCE_FIELDS, RESIDENCE_ID, RESIDENCE_INTERVALS_PATH, isRow, type ResidenceRow } from '../residence-intervals.js';
import { CONFIDENCE_VALUES } from '../schemas/shared.js';
import type { RegistryRecord } from '../types.js';
import { defineRule, type Finding, type RuleContext, type Subject } from './framework.js';

/*
 * Residence intervals (ADR 0029; spec 001 contracts/rule-ids.md). The rows are not records, so each
 * finding's subject is the row's id in the interval file. Without the rows (the loader did not read
 * the file) nothing is judged. All are errors at every lifecycle: a wrong interval is worse than a
 * missing one (TCX-85 grill, Q16).
 */

const subject = (row: unknown): Subject => ({
  id: isRow(row) && typeof row.id === 'string' ? row.id : null,
  file: RESIDENCE_INTERVALS_PATH,
});

const blank = (value: unknown) => value === undefined || value === null || (typeof value === 'string' && value.trim() === '');

/** The rows that are objects with a well-formed id; the rest are RESIDENCE-ROW's alone. */
function wellFormed(ctx: RuleContext): ResidenceRow[] {
  return (ctx.options.residenceIntervals ?? []).filter((row): row is ResidenceRow => isRow(row) && typeof row.id === 'string' && RESIDENCE_ID.test(row.id));
}

/** The layers the rows are drawn as. */
function residenceLayers(records: readonly RegistryRecord[]): Set<string> {
  return new Set(records.filter((r) => r.family === 'layer' && r.asset === DERIVED_RESIDENCE_INTERVALS).map((r) => r.id));
}

/** Evidence targeting each interval id as a feature of a residence-intervals layer. */
function evidenceByInterval(records: readonly RegistryRecord[]): Map<string, RegistryRecord[]> {
  const layers = residenceLayers(records);
  const out = new Map<string, RegistryRecord[]>();
  for (const record of records) {
    if (record.family !== 'evidence') continue;
    const target = record.target as { entity?: unknown; feature?: unknown } | undefined;
    if (!target || typeof target.entity !== 'string' || typeof target.feature !== 'string' || !layers.has(target.entity)) continue;
    out.set(target.feature, [...(out.get(target.feature) ?? []), record]);
  }
  return out;
}

const charters = (evidence: readonly RegistryRecord[]) => evidence.filter((e) => e.evidence_type === 'archival');

const finding = (row: ResidenceRow, field: string, expected: string): Finding => ({ record: subject(row), field, value: row[field], expected });

/** ADR 0029 §1–2: each row is a mapping with a unique ri-NNNN id and every field the ADR names. */
export const residenceRow = defineRule({
  id: 'RESIDENCE-ROW',
  from: 'always',
  check: ({ options }) => {
    const findings: Finding[] = [];
    const seen = new Set<string>();
    (options.residenceIntervals ?? []).forEach((row, i) => {
      if (!isRow(row)) {
        findings.push({ record: subject(row), field: `[${i}]`, value: row, expected: 'a mapping with the fields of a residence interval' });
        return;
      }
      if (typeof row.id !== 'string' || !RESIDENCE_ID.test(row.id)) {
        findings.push(finding(row, 'id', 'an id of the form ri-NNNN'));
        return;
      }
      if (seen.has(row.id)) findings.push(finding(row, 'id', 'an id no other interval uses'));
      seen.add(row.id);
      for (const field of RESIDENCE_FIELDS.slice(1)) {
        if (blank(row[field])) findings.push(finding(row, field, `a ${field}`));
      }
    });
    return findings;
  },
});

/** ADR 0029 §8: the seat is a Place with a location, so the layer can draw it there. */
export const residencePlace = defineRule({
  id: 'RESIDENCE-PLACE',
  from: 'always',
  check: (ctx) =>
    wellFormed(ctx).flatMap((row) => {
      if (blank(row.place)) return [];
      const place = typeof row.place === 'string' ? ctx.index.get(row.place) : undefined;
      const location = place?.location as { lon?: unknown; lat?: unknown } | undefined;
      if (place?.family === 'place' && typeof location?.lon === 'number' && typeof location?.lat === 'number') return [];
      return [finding(row, 'place', 'the id of a Place record with a location')];
    }),
});

/** ADR 0029 §7: the prince is a Person record (ADR 0023). */
export const residencePrince = defineRule({
  id: 'RESIDENCE-PRINCE',
  from: 'always',
  check: (ctx) =>
    wellFormed(ctx).flatMap((row) => {
      if (blank(row.prince)) return [];
      const person = typeof row.prince === 'string' ? ctx.index.get(row.prince) : undefined;
      return person?.family === 'person' ? [] : [finding(row, 'prince', 'the id of a Person record')];
    }),
});

/** ADR 0029 §2: both ends are EDTF (ADR 0007), and the interval does not end before it begins. */
export const residenceDates = defineRule({
  id: 'RESIDENCE-DATES',
  from: 'always',
  check: (ctx) =>
    wellFormed(ctx).flatMap((row) => {
      const findings: Finding[] = [];
      const from = parseDate(row.valid_from);
      const to = parseDate(row.valid_to);
      if (!blank(row.valid_from) && !from) findings.push(finding(row, 'valid_from', 'an EDTF date (ADR 0007)'));
      if (!blank(row.valid_to) && !to) findings.push(finding(row, 'valid_to', 'an EDTF date (ADR 0007)'));
      if (from && to && from.earliest > to.latest) findings.push(finding(row, 'valid_to', `a date not before valid_from (${String(row.valid_from)})`));
      return findings;
    }),
});

/** ADR 0029 §4: every interval rests on at least one charter dated at the place. */
export const residenceCharter = defineRule({
  id: 'RESIDENCE-CHARTER',
  from: 'always',
  check: (ctx) => {
    const byInterval = evidenceByInterval(ctx.records);
    return wellFormed(ctx).flatMap((row) =>
      charters(byInterval.get(row.id as string) ?? []).length > 0
        ? []
        : [finding(row, 'id', 'at least one Evidence record with evidence_type archival (a charter dated at the place) targeting this interval')],
    );
  },
});

/** ADR 0029 §3: the ends are the first and last charter's dates, unless the row is a marked reconstruction. */
export const residenceBounds = defineRule({
  id: 'RESIDENCE-BOUNDS',
  from: 'always',
  check: (ctx) => {
    const byInterval = evidenceByInterval(ctx.records);
    return wellFormed(ctx).flatMap((row) => {
      if (row.reconstruction === true) return [];
      const dated = charters(byInterval.get(row.id as string) ?? []);
      if (dated.length === 0) return []; // RESIDENCE-CHARTER's
      const undated = dated.filter((e) => !parseDate(e.valid_from));
      if (undated.length > 0) {
        return [finding(row, 'valid_from', `every charter to carry its own date in valid_from; ${undated.map((e) => e.id).join(', ')} does not`)];
      }
      const sorted = [...dated].sort((a, b) => parseDate(a.valid_from)!.earliest - parseDate(b.valid_from)!.earliest);
      const first = String(sorted[0]?.valid_from);
      const last = String(sorted.at(-1)?.valid_from);
      const findings: Finding[] = [];
      if (row.valid_from !== first) findings.push(finding(row, 'valid_from', `${first}, the first charter's date, or reconstruction: true`));
      if (row.valid_to !== last) findings.push(finding(row, 'valid_to', `${last}, the last charter's date, or reconstruction: true`));
      return findings;
    });
  },
});

/** ADR 0029 §5: charters share one chancery, so `secure` needs another source and more than one day. */
export const residenceConfidence = defineRule({
  id: 'RESIDENCE-CONFIDENCE',
  from: 'always',
  check: (ctx) => {
    const byInterval = evidenceByInterval(ctx.records);
    return wellFormed(ctx).flatMap((row) => {
      if (blank(row.confidence)) return [];
      if (!(CONFIDENCE_VALUES as readonly unknown[]).includes(row.confidence)) {
        return [finding(row, 'confidence', `one of ${CONFIDENCE_VALUES.join(', ')}`)];
      }
      if (row.confidence !== 'secure') return [];
      const evidence = byInterval.get(row.id as string) ?? [];
      const outside = evidence.some((e) => e.evidence_type !== 'archival');
      const oneDay = row.valid_from === row.valid_to;
      if (outside && !oneDay) return [];
      return [finding(row, 'confidence', oneDay ? 'at most probable for an interval of one day' : 'at most probable from charters alone; secure needs a source outside the chancery')];
    });
  },
});

export const RESIDENCE_RULES = [residenceRow, residencePlace, residencePrince, residenceDates, residenceCharter, residenceBounds, residenceConfidence];

/** The interval ids, for REF-FEATURE; null when the file was not read. */
export function intervalIds(ctx: RuleContext): Set<string> | null {
  const rows = ctx.options.residenceIntervals;
  if (!rows) return null;
  return new Set(rows.filter(isRow).map((r) => r.id).filter((id): id is string => typeof id === 'string'));
}

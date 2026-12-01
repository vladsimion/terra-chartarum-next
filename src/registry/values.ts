import type { RegistryRecord } from './types.js';

/*
 * Small readers for the loosely typed fields of records, shared by the rules, the report and the
 * pages so each reads a field the same way (spec 004 review: they had been copied eight times).
 */

/** The strings of a list field; anything else is an empty list. */
export const list = (value: unknown): string[] => (Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string') : []);

/** A value that says something: a non-blank string, a non-empty list, or any other value that is set. */
export const present = (value: unknown): boolean =>
  Array.isArray(value) ? value.length > 0 : typeof value === 'string' ? value.trim() !== '' : value !== undefined && value !== null;

export const isObject = (value: unknown): value is Record<string, unknown> => value !== null && typeof value === 'object' && !Array.isArray(value);

/** A real calendar day written `YYYY-MM-DD`. */
export function isCalendarDay(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

/** A string that parses as an https URL. */
export function isHttpsUrl(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * A record's evidence locator as the rules read it, before any type is checked: each field is
 * `unknown` (the schema in schemas/evidence.ts says what it should be). Used by the locator rules
 * and the link checker, so the shape is written once (spec 010 T064 review).
 */
export interface RecordLocator {
  value?: unknown;
  state?: unknown;
  proposed_by?: unknown;
  verified_by?: unknown;
  verified_on?: unknown;
  /** `{ edition, url | shelfmark }` (T109); read its URL with consultedCopyUrl. */
  consulted_copy?: unknown;
  archived_copy?: unknown;
  archived_on?: unknown;
}

/**
 * The scan URL of a locator's consulted copy (`consulted_copy.url`, T109), or null when it has none.
 * Read directly; URLs typed in the edition or the shelfmark are not the copy's address.
 */
export function consultedCopyUrl(locator: RecordLocator | null): string | null {
  const copy = locator?.consulted_copy;
  if (!isObject(copy)) return null;
  const url = (copy as { url?: unknown }).url;
  return typeof url === 'string' && /^https?:\/\//.test(url.trim()) ? url.trim() : null;
}

/** The record's locator, or null when it has none (or something that is not an object). */
export function locatorOf(record: RegistryRecord): RecordLocator | null {
  return isObject(record.locator) ? (record.locator as RecordLocator) : null;
}

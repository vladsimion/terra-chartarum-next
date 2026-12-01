import { describe, expect, it } from 'vitest';
import { isCalendarDay, isHttpsUrl } from '../../../src/registry/values.js';

/*
 * The shared readers for a day and an https URL (spec 010 T064 review: each was written out twice
 * in the rules, map.ts beside locators.ts and dataset.ts beside map.ts).
 */
describe('isCalendarDay', () => {
  it.each(['2026-11-30', '2024-02-29', '0106-01-01'])('accepts %s', (value) => {
    expect(isCalendarDay(value)).toBe(true);
  });

  it.each([['2026-02-30'], ['2025-02-29'], ['2026-13-01'], ['2026-11'], ['2026-11-30T12:00:00Z'], ['30/11/2026'], [''], [20261130], [null], [undefined]])(
    'refuses %s',
    (value) => {
      expect(isCalendarDay(value)).toBe(false);
    },
  );
});

describe('isHttpsUrl', () => {
  it.each(['https://www.loc.gov/item/2003630429/', 'https://web.archive.org/web/20261130000000/https://example.org/'])('accepts %s', (value) => {
    expect(isHttpsUrl(value)).toBe(true);
  });

  it.each([['http://example.org/'], ['ftp://example.org/'], ['example.org'], ['not a url'], [''], [42], [null], [undefined]])('refuses %s', (value) => {
    expect(isHttpsUrl(value)).toBe(false);
  });
});

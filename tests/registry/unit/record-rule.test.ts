import { describe, expect, it } from 'vitest';
import { defineRecordRule, type RuleContext } from '../../../src/registry/rules/framework.js';
import type { RegistryRecord } from '../../../src/registry/types.js';
import { record } from '../support/builders.js';

function contextOf(records: RegistryRecord[]): RuleContext {
  return { records, index: new Map(records.map((r) => [r.id, r])), options: {} };
}

describe('defineRecordRule (spec 001 T112: the shared per-record rule loop)', () => {
  const place = record('place', 1, {});
  const source = record('source', 1, {});
  const evidence = record('evidence', 1, {});

  it('reports a finding about the record it was called with, in record order', () => {
    const rule = defineRecordRule({
      id: 'TEST-ALL',
      from: 'always',
      check: () => ({ field: 'title', value: null, expected: 'a title' }),
    });
    const found = rule.check(contextOf([place, source]));
    expect(found.map((f) => f.record)).toEqual([place, source]);
    expect(found[0]).toEqual({ record: place, field: 'title', value: null, expected: 'a title' });
  });

  it('reports nothing for undefined, and every finding of an array', () => {
    const rule = defineRecordRule({
      id: 'TEST-MANY',
      from: 'always',
      check: (r) =>
        r.family === 'source'
          ? [
              { field: 'a', value: 1, expected: 'x' },
              { field: 'b', value: 2, expected: 'y' },
            ]
          : undefined,
    });
    expect(rule.check(contextOf([place, source])).map((f) => f.field)).toEqual(['a', 'b']);
  });

  it('calls check only for the families it names', () => {
    const seen: string[] = [];
    const rule = defineRecordRule({
      id: 'TEST-FAMILIES',
      from: 'always',
      families: ['evidence', 'source'],
      check: (r) => {
        seen.push(r.family);
        return undefined;
      },
    });
    rule.check(contextOf([place, source, evidence]));
    expect(seen).toEqual(['source', 'evidence']);
  });

  it('passes the whole context, and keeps a finding that names its own subject or threshold', () => {
    const rule = defineRecordRule({
      id: 'TEST-CONTEXT',
      from: 'ready_for_build',
      check: (r, ctx) => ({ record: { id: null, file: 'elsewhere' }, from: 'always', field: null, value: ctx.records.length, expected: r.family }),
    });
    expect(rule.check(contextOf([place]))).toEqual([{ record: { id: null, file: 'elsewhere' }, from: 'always', field: null, value: 1, expected: 'place' }]);
  });

  it('keeps the rule metadata the gate and `registry new` read', () => {
    const requires = [{ family: 'place', field: 'title' }];
    const rule = defineRecordRule({ id: 'TEST-META', from: 'publishable', requires, completeness: true, check: () => undefined });
    expect(rule).toMatchObject({ id: 'TEST-META', from: 'publishable', requires, completeness: true });
  });
});

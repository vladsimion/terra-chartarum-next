import { describe, expect, it } from 'vitest';
import { knownFields, schemaFor } from '../../../src/registry/schemas/index.js';
import { record } from '../support/builders.js';

/*
 * T124 (decided by the author on 2026-12-01): a collection and a dataset state the historical
 * question they answer (Constitution I; GLOSSARY "Collection"). The schema takes the type only;
 * FAM-REQUIRED asks for the value from ready_for_build.
 */
const parse = (family: string, question: unknown) => {
  const { file: _file, ...data } = record(family, 1, { question });
  return schemaFor(family).safeParse(data);
};

describe('question on a collection and a dataset (T124)', () => {
  it.each(['collection', 'dataset'])('%s defines question', (family) => {
    expect(knownFields(family)?.has('question')).toBe(true);
  });

  it.each(['collection', 'dataset'])('%s loads a question written as text', (family) => {
    expect(parse(family, 'Where did Roman roads run in Dacia?').success).toBe(true);
  });

  it.each(['collection', 'dataset'])('%s refuses a question that is not text', (family) => {
    expect(parse(family, ['a', 'b']).success).toBe(false);
  });
});

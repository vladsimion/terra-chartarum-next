import { scanEssayBody } from '../../../src/registry/essay-body.js';
import { describe, expect, it } from 'vitest';
import { checklistFor } from '../../../src/registry/checklist.js';
import { validateRegistry } from '../../../src/registry/validate.js';
import { evidence, record } from '../support/builders.js';

const hits = (records: ReturnType<typeof record>[]) =>
  validateRegistry(records).violations.filter((v) => v.rule === 'DIM-MISSING');

/**
 * Constitution Principle XI and ADR 0020 §7, as scoped by ADR 0028 §5: from its own ready_for_build a
 * claim names its analytical dimensions when a research essay cites it or any essay keys it; a claim
 * used only as background has a missing tag reported as a warning.
 */
const researchEssay = (cites: Record<string, unknown>) => record('essay', 1, { tier: 'research_essay', evidence: ['tc:tc:evidence:evidence-000001'], ...cites });
const keyingEssay = record('essay', 2, { tier: 'essay', evidence: ['tc:tc:evidence:evidence-000001'], key_claims: ['tc:tc:evidence:evidence-000001'] });
const dimErrors = (records: ReturnType<typeof record>[]) => hits(records).filter((v) => v.entity === 'tc:tc:evidence:evidence-000001');

describe('DIM-MISSING', () => {
  it('is an error for a claim a research essay cites, without analytical_dimensions at ready_for_build', () => {
    const [hit, ...rest] = dimErrors([evidence(1, { lifecycle: 'ready_for_build', analytical_dimensions: undefined }), researchEssay({})]);
    expect(rest).toEqual([]);
    expect(hit).toMatchObject({ field: 'analytical_dimensions', severity: 'error' });
  });

  it('is an error for a claim any essay keys', () => {
    expect(dimErrors([evidence(1, { lifecycle: 'published', analytical_dimensions: undefined }), keyingEssay])[0]?.severity).toBe('error');
  });

  it('counts a research essay citing the claim only in its body', () => {
    // a real scan, so the test reads tags the way the scanner writes them
    const body = scanEssayBody('A claim.<Cite evidence="tc:tc:evidence:evidence-000001" />');
    expect(dimErrors([evidence(1, { lifecycle: 'published', analytical_dimensions: undefined }), researchEssay({ evidence: [], body })])[0]?.severity).toBe('error');
  });

  it('only warns for a claim no research essay cites and no essay keys (ADR 0028 §5)', () => {
    expect(dimErrors([evidence(1, { lifecycle: 'published', analytical_dimensions: undefined })])[0]?.severity).toBe('warning');
    const background = record('essay', 3, { tier: 'essay', evidence: ['tc:tc:evidence:evidence-000001'], key_claims: [] });
    expect(dimErrors([evidence(1, { lifecycle: 'published', analytical_dimensions: undefined }), background])[0]?.severity).toBe('warning');
  });

  it('treats an empty list as missing', () => {
    expect(dimErrors([evidence(1, { lifecycle: 'published', analytical_dimensions: [] }), keyingEssay])[0]?.severity).toBe('error');
  });

  it('only warns while the record is still being researched', () => {
    expect(dimErrors([evidence(1, { lifecycle: 'researching', analytical_dimensions: undefined }), keyingEssay])[0]?.severity).toBe('warning');
  });

  it('is satisfied by one or more dimensions', () => {
    expect(dimErrors([evidence(1, { lifecycle: 'published', analytical_dimensions: ['geographical'] }), keyingEssay])).toEqual([]);
  });

  it('asks nothing of other families', () => {
    expect(hits([record('place', 1, { lifecycle: 'published', place_type: 'settlement' })])).toEqual([]);
  });

  it('puts analytical_dimensions on the evidence checklist before ready_for_build', () => {
    expect(checklistFor('evidence').ready_for_build.map((item) => item.field)).toContain('analytical_dimensions');
  });
});

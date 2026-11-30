import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { DIMENSION_CUES, precheck, recheckSample, suggestDimensions } from '../../../src/registry/precheck.js';
import { ANALYTICAL_DIMENSION_VALUES } from '../../../src/registry/schemas/shared.js';
import type { RegistryRecord } from '../../../src/registry/types.js';
import { scanEssayBody } from '../../../src/registry/essay-body.js';
import { evidence, source } from '../support/builders.js';
import { EV, OTHER_EV, VALID_BODY, registryWith } from '../support/essays.js';

/*
 * TCX-105 (ADR 0025 §7, Vlad's choices of 2026-11-30): the pre-check suggests, a person confirms.
 * Dimension cues are taken from FRAMEWORK.md's own definitions and are deterministic, so the check
 * runs offline in CI. Suggestions live in a report file, never in records.
 */
const SECTIONS: Record<string, string> = {
  historical: '1. Historical',
  historiographical: '2. Historiographical',
  geographical: '3. Geographical',
  social_demographic: '4. Social and demographic',
  philosophical: '5. Philosophical',
  sociological: '6. Sociological',
  mythological: '7. Mythological',
  anthropological_archaeological: '8. Anthropological and archaeological',
  linguistic: '9. Linguistic',
  religious: '10. Religious',
  economic: '11. Economic',
  political: '12. Political',
  methodological: '13. Methodological',
};

function section(name: string): string {
  const text = readFileSync('FRAMEWORK.md', 'utf8');
  const start = text.indexOf(`### ${name}\n`);
  const end = text.indexOf('\n### ', start + 4);
  return text.slice(start, end === -1 ? undefined : end).toLowerCase();
}

describe('the dimension cues', () => {
  it('cover every analytical dimension with at least three cues', () => {
    expect(Object.keys(DIMENSION_CUES).sort()).toEqual([...ANALYTICAL_DIMENSION_VALUES].sort());
    for (const [dimension, cues] of Object.entries(DIMENSION_CUES)) expect(cues.length, dimension).toBeGreaterThanOrEqual(3);
  });

  it('are each taken from the dimension’s own definition in FRAMEWORK.md', () => {
    for (const [dimension, cues] of Object.entries(DIMENSION_CUES)) {
      const text = section(SECTIONS[dimension]!);
      for (const cue of cues) expect(text, `${dimension}: "${cue}" is not in its FRAMEWORK.md section`).toContain(cue);
    }
  });
});

describe('suggestDimensions', () => {
  it('matches cues at the start of a title’s words, and says which word matched', () => {
    expect(suggestDimensions('A charter of Saxon privileges, read against the census')).toEqual({
      dimensions: ['historical', 'social_demographic'],
      reason: 'title words: "charter" (historical), "census" (social_demographic)',
    });
  });

  it('matches a cue that begins a longer word', () => {
    expect(suggestDimensions('Monasteries and their printing').dimensions).toContain('religious');
  });

  it('suggests nothing when no cue matches, and says so', () => {
    expect(suggestDimensions('Untitled')).toEqual({ dimensions: [], reason: 'no cue from FRAMEWORK.md matched the title; tag by hand' });
  });
});

describe('precheck', () => {
  const UNTAGGED = { analytical_dimensions: undefined, title: 'A charter names the privileged' };
  const run = (records: RegistryRecord[]) => precheck(records, 'tc:tc:essay:essay-000001', { researchFiles: new Set() });

  it('suggests dimensions for the research essay’s untagged claims, pending and from the tool', () => {
    const records = registryWith('Research', { tier: 'research_essay' }).map((r) => (r.id === EV ? { ...r, ...UNTAGGED } : r));
    expect(run(records).suggestions).toEqual([
      { id: 's1', kind: 'dimensions', target: EV, value: ['historical'], reason: 'title words: "charter" (historical)', suggested_by: 'tool', state: 'pending' },
    ]);
  });

  it('suggests dimensions only for the essay tier’s key claims', () => {
    const other = evidence(2, { ...UNTAGGED });
    const records = [...registryWith('Research', { tier: 'essay', evidence: [EV, OTHER_EV], key_claims: [EV] }), other];
    expect(run(records).suggestions.filter((s) => s.kind === 'dimensions')).toEqual([]);
  });

  it('proposes key-claim candidates for an essay-tier essay with none, most cited in the body first', () => {
    const body = scanEssayBody(VALID_BODY.replace('<Interaction id="i1" />', `<Cite evidence="${OTHER_EV}" /> <Cite evidence="${OTHER_EV}" />`));
    const records = [...registryWith('Research', { tier: 'essay', evidence: [EV, OTHER_EV], key_claims: [], body }), evidence(2)];
    const keys = run(records).suggestions.filter((s) => s.kind === 'key_claim');
    expect(keys.map((s) => [s.target, s.reason])).toEqual([
      [OTHER_EV, 'cited 2 times in the body'],
      [EV, 'cited 1 time in the body'],
    ]);
  });

  it('names a cited source with no evidence tier, without guessing a letter', () => {
    const records = registryWith('Draft', { tier: 'research_essay' });
    const tiers = run(records).suggestions.filter((s) => s.kind === 'evidence_tier');
    expect(tiers).toEqual([{ id: expect.any(String), kind: 'evidence_tier', target: 'tc:tc:source:source-000001', value: null, reason: 'the source has no evidence_tier; the editor assigns one (ADR 0027 §3)', suggested_by: 'tool', state: 'pending' }]);
  });

  it('names a tier-G source without a scored audit', () => {
    const records = registryWith('Draft', { tier: 'research_essay' }).map((r) => (r.family === 'source' ? { ...r, evidence_tier: 'G' } : r));
    expect(run(records).suggestions.filter((s) => s.kind === 'bias_audit').map((s) => s.target)).toEqual(['tc:tc:source:source-000001']);
  });

  it('names a body citation that resolves to no evidence record', () => {
    const body = scanEssayBody(VALID_BODY.replace('<Interaction id="i1" />', '<Cite evidence="tc:tc:evidence:evidence-999999" />'));
    const records = registryWith('Draft', { tier: 'essay', body });
    expect(run(records).suggestions.filter((s) => s.kind === 'citation').map((s) => s.target)).toEqual(['tc:tc:evidence:evidence-999999']);
  });

  it('asks nothing of a field note but its citations', () => {
    const records = registryWith('Draft', { tier: 'field_note', interactions: [], key_claims: undefined }).map((r) => (r.id === EV ? { ...r, ...UNTAGGED } : r));
    expect(run(records).suggestions.filter((s) => s.kind !== 'citation')).toEqual([]);
  });

  it('is deterministic', () => {
    const records = registryWith('Draft', { tier: 'research_essay' }).map((r) => (r.id === EV ? { ...r, ...UNTAGGED } : r));
    expect(run(records)).toEqual(run(records));
  });

  it('refuses an id that is not an essay', () => {
    expect(() => precheck([source(1)], 'tc:tc:source:source-000001', {})).toThrow(/not an essay/);
  });
});

describe('recheckSample (ADR 0025 §7: one in five confirmations checked again at review)', () => {
  const confirmed = (n: number) => Array.from({ length: n }, (_, i) => ({ id: `s${i + 1}` }));
  it('takes at least one, then one in five, deterministically', () => {
    expect(recheckSample(confirmed(0))).toEqual([]);
    expect(recheckSample(confirmed(1))).toEqual(['s1']);
    expect(recheckSample(confirmed(5))).toEqual(['s1']);
    expect(recheckSample(confirmed(6))).toEqual(['s1', 's6']);
    expect(recheckSample(confirmed(11))).toEqual(['s1', 's6', 's11']);
  });
});

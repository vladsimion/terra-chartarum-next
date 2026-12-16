import { describe, expect, it } from 'vitest';
import type { EssayStage } from '../../../src/registry/stages.js';
import type { RegistryRecord } from '../../../src/registry/types.js';
import { validateRegistry } from '../../../src/registry/validate.js';
import { registryWith } from '../support/essays.js';

/*
 * Spec 013 T012–T013 (ADR 0032 §2, US1-3): `main` only ever holds published states. ESSAY-REVISION fails
 * for any published essay that carries a `revision` block, saying what remains, so a branch preparing a
 * revision cannot merge until `essay:revision --publish` folds it. Malformed fields are named. Always an
 * error, at every tier.
 */
const found = (stage: EssayStage, overrides: Partial<RegistryRecord>, now = '2026-12-20T12:00:00Z') =>
  validateRegistry(registryWith(stage, overrides), { now: new Date(now) }).violations.filter((v) => v.rule === 'ESSAY-REVISION');

const MINOR = { version: 'v1.1', kind: 'minor', base_commit: 'abc1234', changes: 'docs/review/x-v1.1-changes.md', note: 'Corrections.', signoffs: { editor: { by: 'A. Editor', on: '2026-12-16' } } };

describe('ESSAY-REVISION (T012, US1-3)', () => {
  it('passes a published essay with no revision block', () => {
    expect(found('Publish', {})).toEqual([]);
    expect(found('Cross-link', {})).toEqual([]);
  });

  it('fails a published essay carrying a revision ready to fold, and says to fold it', () => {
    const v = found('Cross-link', { revision: MINOR });
    expect(v.map((x) => [x.field, x.severity])).toEqual([['revision', 'error']]);
    expect(v[0]!.expected).toContain('npm run essay:revision -- ');
    expect(v[0]!.expected).toContain('--publish');
  });

  it('names each malformed field of the block, and still fails on the block itself', () => {
    const v = found('Publish', { revision: { ...MINOR, kind: 'patch', base_commit: 'HEAD', signoffs: {} } });
    expect(v.map((x) => x.field).sort()).toEqual(['revision', 'revision.base_commit', 'revision.kind', 'revision.signoffs.editor']);
    expect(found('Publish', { revision: 'v2 soon' }).map((x) => x.field)).toEqual(['revision']);
  });

  it('dates sign-offs against the gate\'s clock', () => {
    expect(found('Publish', { revision: MINOR }, '2026-12-15T12:00:00Z').map((x) => x.field).sort()).toEqual(['revision', 'revision.signoffs.editor']);
  });
});

describe('ESSAY-REVISION at every tier (T013, FR-013)', () => {
  const INHERITED = { tier: 'inherited', legacy_url: '/essays/x/', first_published_on: '2025-03-01' };
  it.each([
    ['field_note', { tier: 'field_note', interactions: [] }],
    ['essay', { tier: 'essay' }],
    ['research_essay', { tier: 'research_essay' }],
    ['inherited', INHERITED],
  ])('is an error for a %s', (_tier, tier) => {
    expect(found('Publish', { ...tier, revision: MINOR }).map((x) => x.severity)).toEqual(['error']);
  });
});

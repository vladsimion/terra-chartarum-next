import { describe, expect, it } from 'vitest';
import type { EssayStage } from '../../../src/registry/stages.js';
import type { RegistryRecord } from '../../../src/registry/types.js';
import { validateRegistry } from '../../../src/registry/validate.js';
import { registryWith } from '../support/essays.js';

/*
 * Spec 003 T047 (US6, AC 6.1–6.4; ADR 0025 §3 and §6, ADR 0026 §2): a check a tier does not require
 * is a warning for that tier; the always-blocking checks stay errors at every tier.
 */
const INHERITED = { tier: 'inherited', inherited_from: { url: 'https://terra-chartarum.pages.dev/essays/x/', first_published: '2025-03-01' } };
const TIERS: Record<string, Partial<RegistryRecord>> = {
  field_note: { tier: 'field_note', interactions: [] },
  inherited: INHERITED,
  essay: { tier: 'essay' },
  research_essay: { tier: 'research_essay' },
};

const found = (rule: string, stage: EssayStage, overrides: Partial<RegistryRecord>) =>
  validateRegistry(registryWith(stage, overrides)).violations.filter((v) => v.rule === rule && v.entity === 'tc:tc:essay:essay-000001');

const severities = (rule: string, stage: EssayStage, overrides: Partial<RegistryRecord>) => [...new Set(found(rule, stage, overrides).map((v) => v.severity))];

/** Each gap a lighter tier may leave open, at the stage its check starts. */
const GAPS: [string, EssayStage, Partial<RegistryRecord>][] = [
  ['ESSAY-RESEARCH', 'Research', { evidence: [] }],
  ['ESSAY-RESEARCH', 'Research', { open_questions: undefined }],
  ['ESSAY-OUTLINE', 'Outline', { thesis: undefined }],
];

describe('checks a tier does not require (AC 6.1, 6.2)', () => {
  for (const tier of ['field_note', 'inherited']) {
    it.each(GAPS)(`are warnings for ${tier}: %s at %s`, (rule, stage, gap) => {
      expect(severities(rule, stage, { ...TIERS[tier], ...gap })).toEqual(['warning']);
    });
  }

  it('stay warnings at later stages', () => {
    expect(severities('ESSAY-OUTLINE', 'Build', { ...TIERS.field_note, thesis: undefined })).toEqual(['warning']);
  });
});

describe('the tiers that require them (AC 6.3)', () => {
  for (const tier of ['essay', 'research_essay']) {
    it.each(GAPS)(`keep them as errors for ${tier}: %s at %s`, (rule, stage, gap) => {
      expect(severities(rule, stage, { ...TIERS[tier], ...gap })).toEqual(['error']);
    });
  }
});

describe('the always-blocking checks (AC 6.4)', () => {
  const BLOCKING: [string, EssayStage, Partial<RegistryRecord>][] = [
    ['ESSAY-CORPUS', 'Corpus', { maps: ['tc:tc:map:map-999999'] }],
    ['ESSAY-DRAFT', 'Draft', { body: { exists: false, tags: [], text: '' } as unknown as RegistryRecord['body'] }],
  ];
  for (const tier of Object.keys(TIERS)) {
    it.each(BLOCKING)(`stay errors for ${tier}: %s`, (rule, stage, gap) => {
      expect(severities(rule, stage, { ...TIERS[tier], ...gap })).toEqual(['error']);
    });
  }
});

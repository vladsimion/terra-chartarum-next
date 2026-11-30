import { describe, expect, it } from 'vitest';
import type { EssayStage } from '../../../src/registry/stages.js';
import type { RegistryRecord } from '../../../src/registry/types.js';
import { validateRegistry } from '../../../src/registry/validate.js';
import { registryWith } from '../support/essays.js';

/*
 * Constitution 1.2.0 Editorial tiers and ADR 0025 §5 (analysis finding G2): a published essay has a
 * version and a changelog whose last entry is that version. Every tier.
 */
const errors = (stage: EssayStage, overrides: Partial<RegistryRecord> = {}) =>
  validateRegistry(registryWith(stage, overrides)).violations.filter((v) => v.rule === 'ESSAY-VERSION' && v.severity === 'error');

const entry = (version: string, on = '2026-10-17', note = 'First edition.') => ({ version, on, note });

describe('ESSAY-VERSION', () => {
  it('accepts the valid fixture at Publish and Cross-link', () => {
    expect(errors('Publish')).toEqual([]);
    expect(errors('Cross-link')).toEqual([]);
  });

  it('says nothing before Publish', () => {
    expect(errors('Design QA', { version: undefined, changelog: undefined })).toEqual([]);
  });

  it.each(['v1', 'v1.1', 'v2', 'v12.3'])('accepts version %s', (version) => {
    expect(errors('Publish', { version, changelog: [{ ...entry('v1'), commit: 'abc1234' }, entry(version, '2026-11-01')] })).toEqual([]);
  });

  it.each(['1', 'v1.1.1', 'v', 'version 2', ''])('rejects version %j', (version) => {
    expect(errors('Publish', { version }).map((v) => v.field)).toEqual(['version']);
  });

  it('requires a changelog whose last entry is the current version', () => {
    expect(errors('Publish', { changelog: undefined }).map((v) => v.field)).toEqual(['changelog']);
    expect(errors('Publish', { changelog: [] }).map((v) => v.field)).toEqual(['changelog']);
    expect(errors('Publish', { version: 'v2', changelog: [entry('v1')] }).map((v) => v.field)).toEqual(['changelog']);
  });

  it('requires each changelog entry to have a version, an EDTF date and a note', () => {
    const found = errors('Publish', { version: 'v1.1', changelog: [{ ...entry('v1'), commit: 'abc1234' }, { version: 'v1.1', on: 'soon', note: '' }] }).map((v) => v.field);
    expect(found.sort()).toEqual(['changelog[1].note', 'changelog[1].on']);
  });

  it('requires every superseded entry to record the commit it was published at (TCX-104)', () => {
    const log = [entry('v1'), entry('v2', '2026-11-20')];
    expect(errors('Publish', { version: 'v2', changelog: log }).map((v) => v.field)).toEqual(['changelog[0].commit']);
    expect(errors('Publish', { version: 'v2', changelog: [{ ...entry('v1'), commit: 'abc1234' }, entry('v2', '2026-11-20')] })).toEqual([]);
    expect(errors('Publish', { version: 'v2', changelog: [{ ...entry('v1'), commit: 'not a sha' }, entry('v2', '2026-11-20')] }).map((v) => v.field)).toEqual(['changelog[0].commit']);
  });

  it('applies to every tier, inherited included', () => {
    const inherited = { tier: 'inherited', legacy_url: '/essays/x/', first_published_on: '2025-03-01' };
    for (const tier of [{ tier: 'field_note', interactions: [] }, { tier: 'research_essay' }, inherited]) {
      expect(errors('Publish', { ...tier, version: undefined }).map((v) => v.field)).toEqual(['version']);
    }
  });
});

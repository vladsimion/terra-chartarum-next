import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { silenceCauseLabel } from '../../../src/essays/silence-cause.js';
import { SILENCE_STATE_VALUES } from '../../../src/registry/schemas/shared.js';

/*
 * Spec 013 US4 (T050, contracts/components.md): `SilenceCause` prints the GLOSSARY label of one silence
 * state (ADR 0003), so a VACAT verdict names its cause in the project's own words. Its label comes from
 * `silenceCauseLabel`, which this test holds to the GLOSSARY and which throws on any other value, so an
 * unknown state fails the build of the page that uses it.
 */
const glossaryLabels = (): string[] => {
  const line = readFileSync('GLOSSARY.md', 'utf8').split('\n').find((l) => l.startsWith('| **Silence state** |'));
  const listed = line?.split('|')[2]?.split(':')[1];
  return (listed ?? '').replace(/\.\s*$/, '').split(',').map((s) => s.trim());
};

describe('silenceCauseLabel (T050)', () => {
  it('gives each silence state its GLOSSARY label, in the GLOSSARY order', () => {
    expect(SILENCE_STATE_VALUES.map(silenceCauseLabel)).toEqual(glossaryLabels());
  });

  it('labels the causes research R6 maps VACAT onto', () => {
    expect(silenceCauseLabel('outside_frame')).toBe('outside frame');
    expect(silenceCauseLabel('non_survey')).toBe('non-survey');
    expect(silenceCauseLabel('meaningful_silence')).toBe('meaningful silence');
  });

  it.each([['censored'], [''], [undefined], [3]])('refuses %j, naming the states it accepts', (state) => {
    expect(() => silenceCauseLabel(state)).toThrow(/SilenceCause: .* is not a silence state \(non_survival, non_survey, .*meaningful_silence\)/);
  });
});

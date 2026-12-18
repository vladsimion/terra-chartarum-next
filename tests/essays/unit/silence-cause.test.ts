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

/*
 * Spec 013 US4 (T049, FR-009, research R6): VACAT is unrepresented space with a typed cause, RASVRA only a
 * demonstrated erasure. Each stela's Six Readings table (`| Reading | Score | Verdict |`) is read from the
 * body source, since `essay:preview` does not build a revision in preparation (PR #324).
 *
 * Red by design until T053 and T071, the author's: a cause for each VACAT verdict of 1 or more, and for
 * each RASVRA verdict above 0 a citation or a lower score.
 */
const BODY = 'content/essay/essay-000001.mdx';
const READINGS = ['ORDINATIO', 'LITTERAE', 'RESTITVTIO', 'CORRECTIO', 'RASVRA', 'VACAT'];
const CAUSE = /<SilenceCause\b[^>]*\/>/g;

interface Verdict { stela: string; reading: string; score: number; verdict: string; line: number }

/** Every row of every stela's Six Readings table, from its `<h4 id="stela-…">` to the next heading. */
const stelaVerdicts = (): Verdict[] => {
  const lines = readFileSync(BODY, 'utf8').split('\n');
  const verdicts: Verdict[] = [];
  let stela: string | undefined;
  lines.forEach((line, i) => {
    const heading = /^\s*(<h[1-6]\b|#{1,6}\s)/.test(line);
    if (heading) stela = /<h4 id="stela-([a-z]+)"/.exec(line)?.[1];
    if (!stela || !line.trim().startsWith('|')) return;
    const cells = line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
    if (cells.length !== 3 || !READINGS.includes(cells[0]!) || !/^\d+(\.5)?$/.test(cells[1]!)) return;
    verdicts.push({ stela, reading: cells[0]!, score: Number(cells[1]), verdict: cells[2]!, line: i + 1 });
  });
  return verdicts;
};

const where = (v: Verdict) => `${v.stela} ${v.reading} ${v.score} (${BODY}:${v.line})`;

describe('the Six Readings verdicts on the wall (T049)', () => {
  const verdicts = stelaVerdicts();

  it('reads all thirteen stelae, each with all six Readings once', () => {
    const stelae = [...new Set(verdicts.map((v) => v.stela))];
    expect(stelae).toHaveLength(13);
    for (const stela of stelae) {
      expect(verdicts.filter((v) => v.stela === stela).map((v) => v.reading), stela).toEqual(READINGS);
    }
  });

  // US4-1
  it('opens every VACAT verdict of 1 or more with exactly one cause from the silence-state vocabulary', () => {
    const missing = verdicts
      .filter((v) => v.reading === 'VACAT' && v.score >= 1)
      .filter((v) => {
        const causes = v.verdict.match(CAUSE) ?? [];
        const state = /^<SilenceCause state="([a-z_]+)" \/>/.exec(v.verdict)?.[1];
        return causes.length !== 1 || !(SILENCE_STATE_VALUES as readonly string[]).includes(state ?? '');
      })
      .map(where);
    expect(missing, 'VACAT verdicts of 1 or more without exactly one leading <SilenceCause state="…" />').toEqual([]);
  });

  it('names no cause on any other verdict', () => {
    const stray = verdicts.filter((v) => !(v.reading === 'VACAT' && v.score >= 1) && CAUSE.test(v.verdict)).map(where);
    CAUSE.lastIndex = 0;
    expect(stray, 'a <SilenceCause /> outside a VACAT verdict of 1 or more').toEqual([]);
  });

  // US4-2
  it('cites every RASVRA verdict above 0', () => {
    const uncited = verdicts.filter((v) => v.reading === 'RASVRA' && v.score > 0 && !/<Cite\b[^>]*\/>/.test(v.verdict)).map(where);
    expect(uncited, 'RASVRA verdicts above 0 with no <Cite />: cite the erasure or lower the score').toEqual([]);
  });

  // US4-3 (register B8)
  it("reads Ortelius's antiquarian blank as VACAT outside_frame, not as RASVRA", () => {
    const ortelius = (reading: string) => verdicts.find((v) => v.stela === 'ortelius' && v.reading === reading);
    expect(ortelius('VACAT')?.verdict).toMatch(/^<SilenceCause state="outside_frame" \/>/);
    expect(ortelius('RASVRA')?.verdict, 'the absent Ottoman present is read as an erasure').not.toMatch(/\b(struck from|Ottoman)\b/i);
  });
});

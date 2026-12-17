import { SILENCE_STATE_VALUES } from '../registry/schemas/shared.js';

type SilenceStateValue = (typeof SILENCE_STATE_VALUES)[number];

/*
 * The words a reader sees for a silence state (ADR 0003; GLOSSARY.md "Silence state"), used by
 * `SilenceCause` to name the cause of a VACAT verdict (spec 013 US4, research R6). Held to the GLOSSARY by
 * `tests/essays/unit/silence-cause.test.ts`.
 */
const LABELS: Record<SilenceStateValue, string> = {
  non_survival: 'non-survival',
  non_survey: 'non-survey',
  non_request: 'non-request',
  alternative_naming: 'alternative naming',
  outside_frame: 'outside frame',
  source_not_applicable: 'source-not-applicable',
  meaningful_silence: 'meaningful silence',
};

/** The label of `state`; throws, naming the accepted states, for anything else, so the page using it fails to build. */
export function silenceCauseLabel(state: unknown): string {
  if (typeof state === 'string' && (SILENCE_STATE_VALUES as readonly string[]).includes(state)) return LABELS[state as SilenceStateValue];
  throw new Error(`SilenceCause: ${JSON.stringify(state) ?? String(state)} is not a silence state (${SILENCE_STATE_VALUES.join(', ')})`);
}

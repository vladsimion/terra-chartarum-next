import { z } from 'zod';
import { EntityBase } from './entity.js';
import { RightsShape } from './evidence.js';

/**
 * Essay structure (spec 003 data-model.md). An essay is a view over shared evidence: it holds
 * references and its editorial stage, never geometry or object descriptions of its own. Membership
 * and the content of the nested editorial records (`stage`, `stage_history`, `signoffs`,
 * `interactions`, `portal_dimensions`, `accent`) are checked by rules, so those stay loose here and
 * a malformed one is reported by name instead of dropped by the loader. The body is not a field: it
 * is read from the `.mdx` beside the record and attached in memory.
 */
export const EssaySchema = EntityBase.extend({
  stage: z.string().optional(),
  stage_history: z.unknown().optional(),
  design_qa_passed: z.boolean().optional(),
  portal_dimensions: z.array(z.string()).optional(),
  authors: z.array(z.string()).optional(),
  published_on: z.unknown().optional(),
  question: z.string().optional(),
  thesis: z.string().optional(),
  rooms: z
    .looseObject({
      primary: z.string().optional(),
      secondary: z.array(z.string()).optional(),
    })
    .optional(),
  evidence: z.array(z.string()).optional(),
  maps: z.array(z.string()).optional(),
  places: z.array(z.string()).optional(),
  sources: z.array(z.string()).optional(),
  layers: z.array(z.string()).optional(),
  bibliography: z.array(z.string()).optional(),
  accent: z.string().optional(),
  open_questions: z.array(z.string()).optional(),
  interactions: z.unknown().optional(),
  signoffs: z.unknown().optional(),
  /** ADR 0025: the editorial tier, checked by ESSAY-TIER, and the editor's reason and confirmation. */
  tier: z.string().optional(),
  tier_reason: z.string().optional(),
  tier_confirmed: z.unknown().optional(),
  /** ADR 0025 §4: the day the draft was frozen for review; sign-offs fall at least the tier's cooling-off after it. */
  review_frozen_on: z.unknown().optional(),
  /** ADR 0026: the day the first edition published an inherited essay; its old address is `legacy_url` (ESSAY-INHERITED). */
  first_published_on: z.unknown().optional(),
  /** ADR 0025 §5: the published version (`v1`, `v1.1` …) and its changelog (ESSAY-VERSION); an entry may name its change ledger in `changes` (ADR 0032). */
  version: z.unknown().optional(),
  changelog: z.unknown().optional(),
  /** ADR 0032: the next version while it is prepared on a branch; never on `main` (ESSAY-REVISION), folded into `changelog` by `essay:revision --publish`. */
  revision: z.unknown().optional(),
  /** ADR 0028: the evidence IDs the argument depends on, a subset of what the essay cites (ESSAY-KEY-CLAIMS). */
  key_claims: z.unknown().optional(),
  /** ADR 0003 §5 item 3: competing hypotheses, each with what would weaken it, and for the essay tier the key claims it addresses (`claims[]`; ESSAY-HYPOTHESES). */
  hypotheses: z.unknown().optional(),
  legacy_url: z.string().optional(),
  redirect_switched: z.unknown().optional(),
  jira: z.string().optional(),
  rights: RightsShape.optional(),
});

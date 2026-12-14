/*
 * Ethnonym mentions (ADR 0030): authored rows of a mentions layer, one per passage of a source that
 * places a people or Romance speech at a place and a reported date. The rows are not registry
 * records; the loader reads each layer's file and hands the rows to the rules and the Atlas build,
 * so both stay pure. One file per layer; the code and the rules are the same for every layer.
 */

export interface MentionLayer {
  /** The asset value of the layer the rows are drawn as. */
  asset: string;
  /** Where the rows are authored. */
  path: string;
  /** The id prefix: an id is `<prefix>-` and four digits, never reused or renumbered. */
  prefix: string;
  /** Who the layer's ethnonym rows name, for labels. */
  people: string;
}

export const MENTION_LAYERS: readonly MentionLayer[] = [
  { asset: 'derived:vlach-mentions', path: 'data/layers/vlach-mentions.yaml', prefix: 'vm', people: 'Vlachs' },
];

export const mentionLayerFor = (asset: unknown): MentionLayer | undefined => MENTION_LAYERS.find((l) => l.asset === asset);

/** The fields every row states (ADR 0030 §2). `form`, `contested`, `reconstruction`, `derived_evidence` and `note` are optional. */
export const MENTION_FIELDS = ['id', 'kind', 'place', 'valid_from', 'valid_to', 'confidence'] as const;

/** One row as written: loosely typed, because judging it is the rules' job. */
export type MentionRow = Record<string, unknown>;

/** The rows read from each mentions file, by the asset of its layer. */
export type MentionFiles = ReadonlyMap<string, readonly unknown[]>;

/** The rows of a parsed mentions file: its `mentions` list, or an error message. */
export function mentionRows(parsed: unknown): { rows: unknown[] } | { error: string } {
  if (parsed === null || parsed === undefined) return { rows: [] };
  if (typeof parsed !== 'object' || Array.isArray(parsed)) return { error: 'the file must be a mapping with a `mentions` list' };
  const mentions = (parsed as Record<string, unknown>).mentions;
  if (mentions === undefined || mentions === null) return { rows: [] };
  if (!Array.isArray(mentions)) return { error: '`mentions` must be a list' };
  return { rows: mentions };
}

export const isMentionRow = (value: unknown): value is MentionRow => value !== null && typeof value === 'object' && !Array.isArray(value);

/** The id pattern of a layer's rows. */
export const mentionId = (layer: MentionLayer) => new RegExp(`^${layer.prefix}-\\d{4}$`);

/** A century, in milliseconds: the gap past which a lone late source caps a mention (ADR 0030 §5). */
export const CENTURY_MS = 100 * 365.2425 * 24 * 60 * 60 * 1000;

/*
 * The reader's status panel on an essay page (TCX-104; ADR 0025 §5–§6, ADR 0026 §2, ADR 0028 §4).
 * It is built from the public projection only, and it names the tier, the version and its date, the
 * last review, the open items and the version history. It never shows a claim's rating: a field note
 * shows none by rule (ADR 0028 §4), and the panel shows none at any tier.
 */

export interface StatusPanel {
  tier: string | null;
  tierLabel: string | null;
  version: { label: string; on: string | null } | null;
  lastReviewed: string | null;
  banner: string | null;
  openItems: string[];
  history: { version: string; on: string | null; note: string; href: string | null }[];
}

const TIER_LABELS: Record<string, string> = {
  field_note: 'Field note',
  essay: 'Essay',
  research_essay: 'Research essay',
  inherited: 'Inherited from the first edition',
};

const str = (value: unknown): string | null => (typeof value === 'string' && value.trim() !== '' ? value : null);
const count = (value: unknown): number => (typeof value === 'number' && Number.isFinite(value) ? value : 0);
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export function statusPanel(essay: Record<string, unknown>): StatusPanel {
  const tier = str(essay.tier);
  const slug = str(essay.slug);
  const current = str(essay.version);
  const log = (Array.isArray(essay.changelog) ? essay.changelog : []).filter((e): e is Record<string, unknown> => e !== null && typeof e === 'object');

  const currentEntry = log.find((e) => e.version === current);
  const items = (essay.open_items ?? {}) as Record<string, unknown>;
  const openItems: string[] = [];
  const pending = count(items.pending_locators);
  if (pending > 0) openItems.push(plural(pending, 'locator not yet verified against the page', 'locators not yet verified against the page'));
  const untagged = count(items.untagged_claims);
  if (untagged > 0) openItems.push(plural(untagged, 'claim not yet tagged with its analytical dimensions', 'claims not yet tagged with their analytical dimensions'));
  const questions = count(items.open_questions);
  if (questions > 0) openItems.push(plural(questions, 'open research question', 'open research questions'));
  const figures = count(items.undeclared_figures);
  if (figures > 0) openItems.push(plural(figures, 'interactive figure from the first edition not yet rebuilt', 'interactive figures from the first edition not yet rebuilt'));

  const first = str(essay.first_published_on);
  return {
    tier,
    tierLabel: tier ? (TIER_LABELS[tier] ?? null) : null,
    version: current ? { label: current, on: str(currentEntry?.on) ?? str(essay.published_on) } : null,
    lastReviewed: str(essay.last_reviewed),
    banner:
      tier === 'inherited'
        ? `Inherited from the first edition${first ? ` (first published ${first})` : ''}. Not yet reviewed under the current editorial standards.`
        : null,
    openItems,
    history: [...log].reverse().map((e) => {
      const version = String(e.version ?? '');
      return { version, on: str(e.on), note: String(e.note ?? ''), href: version === current || !slug ? null : `/essays/${slug}/${version}/` };
    }),
  };
}

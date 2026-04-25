import { searches, priceSnapshots } from '../db/schema';

type Search = typeof searches.$inferSelect;
type Snap = typeof priceSnapshots.$inferSelect;

export type AlertReason = 'threshold' | 'new_low' | 'drop_pct';

export const REASON_COPY: Record<AlertReason, string> = {
  threshold: 'Price hit your threshold',
  new_low: 'New all-time low',
  drop_pct: 'Big drop vs. recent average',
};

// Decide which alert reasons fire for a freshly-inserted snapshot.
// `history` should include `latest` and be sorted desc by fetched_at.
export function decideAlerts({
  search,
  latest,
  history,
}: {
  search: Search;
  latest: Snap;
  history: Snap[];
}): AlertReason[] {
  const reasons: AlertReason[] = [];

  if (search.thresholdInr && latest.totalInr <= search.thresholdInr) {
    reasons.push('threshold');
  }

  const prior = history.filter((h) => h.id !== latest.id);

  // new_low — strictly under every prior snapshot for this search.
  if (prior.length > 0 && prior.every((h) => latest.totalInr < h.totalInr)) {
    reasons.push('new_low');
  }

  // drop_pct — latest is at least search.dropPct% below the 7-day mean.
  // Need ≥3 prior points in the window for a stable mean.
  const cutoff = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const last7 = prior.filter((h) => h.fetchedAt.getTime() >= cutoff);
  if (last7.length >= 3) {
    const mean =
      last7.reduce((sum, s) => sum + s.totalInr, 0) / last7.length;
    if (mean > 0) {
      const dropPct = ((mean - latest.totalInr) / mean) * 100;
      if (dropPct >= search.dropPct) reasons.push('drop_pct');
    }
  }

  return reasons;
}

// INR formatter — `₹4,820`. Mirrors DS Geist Mono price style.
export function fmtInr(amount: number): string {
  return '₹' + new Intl.NumberFormat('en-IN').format(Math.round(amount));
}

// Compact, e.g. "12m ago", "3h ago", "5d ago", "12 May".
export function relTime(dateLike: Date | string | number): string {
  const d = new Date(dateLike);
  const diffMs = Date.now() - d.getTime();
  const m = Math.floor(diffMs / 60_000);
  if (m < 1) return 'just now';
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const days = Math.floor(h / 24);
  if (days < 7) return `${days}d ago`;
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

// `12 May`, `12 May – 18 May`, `—`.
export function fmtDateRange(
  from?: string | null,
  to?: string | null,
): string {
  if (!from) return '—';
  const fmt = (s: string) =>
    new Date(s).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
    });
  if (!to || to === from) return fmt(from);
  return `${fmt(from)} – ${fmt(to)}`;
}

// `Tue 12 May` — used in DS field samples.
export function fmtFullDate(s: string): string {
  return new Date(s).toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}

// Midpoint of a [from, to] window — used by cron when polling flexible-date
// searches (handoff §5.7). YYYY-MM-DD in / out.
export function midpointDate(from: string, to: string): string {
  const fromMs = new Date(from).getTime();
  const toMs = new Date(to).getTime();
  const midMs = fromMs + Math.floor((toMs - fromMs) / 2);
  return new Date(midMs).toISOString().slice(0, 10);
}

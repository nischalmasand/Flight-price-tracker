import Link from 'next/link';
import { ScreenHeaderL1 } from '@/components/ScreenHeader';
import WatchlistRow, {
  type WatchlistTagKind,
} from '@/components/WatchlistRow';
import Button from '@/components/Button';
import {
  listSearches,
  getLatestSnapshot,
  getHistory,
} from '@/lib/data';
import { fmtInr, fmtDateRange } from '@/lib/format';
import { airportLabel } from '@/lib/japan-airports';

export const dynamic = 'force-dynamic';

type DashRow = {
  id: number;
  route: string;
  date: string;
  alert?: string;
  price: string;
  tag: string;
  tagKind: WatchlistTagKind;
  trend: number[];
};

// Decide a tag based on latest vs 7-day mean from history (asc by time).
function inferTag(
  latestInr: number,
  trendAsc: number[],
): { tag: string; kind: WatchlistTagKind } {
  if (trendAsc.length < 3) return { tag: 'Tracking', kind: 'neutral' };
  const window = trendAsc.slice(-7);
  const mean = window.reduce((a, b) => a + b, 0) / window.length;
  const dropPct = ((mean - latestInr) / mean) * 100;
  if (dropPct >= 15) return { tag: 'Good deal', kind: 'good' };
  if (dropPct >= 5) return { tag: 'Below avg', kind: 'good' };
  if (dropPct <= -10) return { tag: 'Going up', kind: 'warn' };
  if (dropPct <= -20) return { tag: 'Above avg', kind: 'bad' };
  return { tag: 'Typical', kind: 'neutral' };
}

async function loadDashboard(): Promise<{
  rows: DashRow[];
  status: 'ok' | 'unconfigured';
}> {
  try {
    const searches = await listSearches();
    const rows = await Promise.all(
      searches.map(async (s): Promise<DashRow | null> => {
        const latest = await getLatestSnapshot(s.id);
        if (!latest) return null;
        const history = await getHistory(s.id, 30);
        const trendAsc = [...history]
          .reverse()
          .map((h) => h.totalInr);
        const { tag, kind } = inferTag(latest.totalInr, trendAsc);
        return {
          id: s.id,
          route: `${s.origin} → ${airportLabel(latest.destination).split(' ·')[0]}`,
          date: fmtDateRange(s.departFrom, s.departTo),
          alert: s.thresholdInr ? `< ${fmtInr(s.thresholdInr)}` : undefined,
          price: fmtInr(latest.totalInr),
          tag,
          tagKind: kind,
          trend: trendAsc.slice(-12),
        };
      }),
    );
    return {
      rows: rows.filter((r): r is DashRow => r !== null),
      status: 'ok',
    };
  } catch {
    return { rows: [], status: 'unconfigured' };
  }
}

export default async function Dashboard() {
  const { rows, status } = await loadDashboard();
  const count = rows.length;

  return (
    <main className="min-h-dvh pb-12">
      <header className="px-6 pt-8 pb-5 max-w-2xl mx-auto">
        <ScreenHeaderL1
          eyebrow={`WATCHING · ${count}`}
          title="Japan flights, watched."
        />
      </header>

      <div className="px-6 max-w-2xl mx-auto space-y-3">
        {status === 'unconfigured' ? (
          <div
            className="rounded-md bg-warn-softer text-ink"
            style={{
              border: '1px solid var(--warn-soft)',
              padding: '14px 16px',
            }}
          >
            <p className="font-bold mb-1" style={{ fontSize: 14 }}>
              Database not configured
            </p>
            <p
              className="font-mono text-ink-soft"
              style={{ fontSize: 12 }}
            >
              Wire <code>DATABASE_URL</code> in <code>.env.local</code>{' '}
              and run <code>npm run db:push</code> to enable saved
              searches and price tracking.
            </p>
          </div>
        ) : null}

        {status === 'ok' && count === 0 ? (
          <div className="text-center py-12">
            <p className="label-eyebrow mb-3">No searches yet</p>
            <p
              className="text-ink font-bold mb-4"
              style={{ fontSize: 18, letterSpacing: '-0.015em' }}
            >
              Track your first BLR → Japan route.
            </p>
            <Link href="/searches/new">
              <Button size="lg">+ New search</Button>
            </Link>
          </div>
        ) : null}

        {rows.map((row) => (
          <Link
            key={row.id}
            href={`/searches/${row.id}`}
            className="block no-underline"
          >
            <WatchlistRow
              route={row.route}
              date={row.date}
              alert={row.alert}
              price={row.price}
              tag={row.tag}
              tagKind={row.tagKind}
              trend={row.trend}
            />
          </Link>
        ))}

        {count > 0 ? (
          <div className="pt-3">
            <Link href="/searches/new">
              <Button variant="secondary" className="w-full">
                + New search
              </Button>
            </Link>
          </div>
        ) : null}

        <nav
          className="flex justify-around pt-6 font-mono text-ink-muted"
          style={{ fontSize: 11, letterSpacing: '0.08em' }}
        >
          <Link href="/favorites" className="hover:text-primary uppercase">
            Favorites
          </Link>
          <Link href="/offers" className="hover:text-primary uppercase">
            Offers
          </Link>
        </nav>
      </div>
    </main>
  );
}

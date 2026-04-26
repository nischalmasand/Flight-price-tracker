import Link from 'next/link';
import { ScreenHeaderL2 } from '@/components/ScreenHeader';
import Card from '@/components/Card';
import AirlineMark from '@/components/AirlineMark';
import { listFavorites } from '@/lib/data';
import { fmtInr, fmtDateRange, relTime } from '@/lib/format';
import FavoriteActions from './FavoriteActions';

export const dynamic = 'force-dynamic';

async function loadFavorites() {
  try {
    return { favorites: await listFavorites(), status: 'ok' as const };
  } catch {
    return { favorites: [], status: 'unconfigured' as const };
  }
}

export default async function FavoritesPage() {
  const { favorites, status } = await loadFavorites();

  return (
    <main className="min-h-dvh pb-12">
      <header className="px-6 pt-8 pb-5 max-w-2xl mx-auto">
        <Link href="/" className="block no-underline">
          <ScreenHeaderL2
            meta="JAPTRACK"
            title={`Favorites · ${favorites.length}`}
            onBack={() => {}}
          />
        </Link>
        <p
          className="font-mono text-ink-muted mt-2 px-1"
          style={{ fontSize: 11, letterSpacing: '0.04em' }}
        >
          Pinned offers — frozen at the price you starred them.
        </p>
      </header>

      <div className="px-6 max-w-2xl mx-auto space-y-3">
        {status === 'unconfigured' ? (
          <p
            className="font-mono text-ink-muted"
            style={{ fontSize: 12 }}
          >
            Database not configured.
          </p>
        ) : favorites.length === 0 ? (
          <div className="text-center py-12">
            <p className="label-eyebrow mb-3">Nothing pinned yet</p>
            <p
              className="text-ink-soft"
              style={{ fontSize: 14, maxWidth: 320, margin: '0 auto' }}
            >
              On any flight detail, hit the star to keep that exact offer
              even after the cron finds a new cheapest.
            </p>
          </div>
        ) : (
          favorites.map((f) => (
            <Card key={f.id}>
              <div className="flex items-start gap-3">
                <AirlineMark code={f.airline} size={36} />
                <div className="flex-1 min-w-0">
                  {f.label ? (
                    <div
                      className="text-ink font-bold mb-0.5"
                      style={{ fontSize: 14, letterSpacing: '-0.005em' }}
                    >
                      {f.label}
                    </div>
                  ) : (
                    <div
                      className="text-ink font-bold mb-0.5"
                      style={{ fontSize: 14 }}
                    >
                      {f.airline}
                      {f.flightNo ? ` · ${f.flightNo}` : ''}
                    </div>
                  )}
                  <div
                    className="font-mono text-ink-muted"
                    style={{ fontSize: 11 }}
                  >
                    {f.origin} → {f.destination} ·{' '}
                    {fmtDateRange(f.departDate, f.returnDate)}
                  </div>
                  <div
                    className="font-mono text-ink-faint mt-0.5"
                    style={{ fontSize: 10.5 }}
                  >
                    starred {relTime(f.starredAt)}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                  <span
                    className="font-mono font-bold text-ink"
                    style={{ fontSize: 18, letterSpacing: '-0.025em' }}
                  >
                    {fmtInr(f.totalInr)}
                  </span>
                  <FavoriteActions id={f.id} deepLink={f.deepLink} />
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </main>
  );
}

import Link from 'next/link';
import { ScreenHeaderL2 } from '@/components/ScreenHeader';
import { listFavorites } from '@/lib/data';
import { fmtInr, fmtDateRange, relTime } from '@/lib/format';
import FavoriteRowItem from './FavoriteRowItem';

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
  const today = new Date();
  today.setHours(0, 0, 0, 0);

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

      <div className="px-6 max-w-2xl mx-auto space-y-2">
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
          favorites.map((f) => {
            const departDateObj = new Date(f.departDate);
            const isStale = departDateObj < today;

            const stops =
              f.stops === 0
                ? 'non-stop'
                : `${f.stops} stop${f.stops === 1 ? '' : 's'}`;
            const frozenNote = `frozen ${new Date(
              f.starredAt,
            ).toLocaleDateString('en-IN', {
              day: 'numeric',
              month: 'short',
            })}`;

            return (
              <FavoriteRowItem
                key={f.id}
                id={f.id}
                airlineCode={f.airline}
                airlineName={f.airline}
                flightNo={f.flightNo}
                origin={f.origin}
                destination={f.destination}
                departLabel={fmtDateRange(f.departDate, f.returnDate)}
                stops={stops}
                price={fmtInr(f.totalInr)}
                label={f.label}
                starredAt={relTime(f.starredAt)}
                frozenNote={frozenNote}
                deepLink={f.deepLink}
                isStale={isStale}
              />
            );
          })
        )}
      </div>
    </main>
  );
}

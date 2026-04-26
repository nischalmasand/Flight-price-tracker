import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ScreenHeaderL2 } from '@/components/ScreenHeader';
import FlightCard from '@/components/FlightCard';
import Tag from '@/components/Tag';
import Button from '@/components/Button';
import {
  getSearch,
  getLatestSnapshot,
  getHistory,
} from '@/lib/data';
import { fmtInr, fmtDateRange } from '@/lib/format';
import PriceChartCard from './PriceChartCard';
import SearchActions from './SearchActions';
import StarToggle from './StarToggle';

export const dynamic = 'force-dynamic';

type RouteContext = { params: Promise<{ id: string }> };

export default async function DetailPage({ params }: RouteContext) {
  const { id: idRaw } = await params;
  const id = Number(idRaw);
  if (!Number.isFinite(id) || id <= 0) notFound();

  let search;
  try {
    search = await getSearch(id);
  } catch {
    return (
      <main className="min-h-dvh p-6 max-w-2xl mx-auto">
        <p className="font-bold text-bad">Database not configured</p>
      </main>
    );
  }
  if (!search) notFound();

  const [latest, history] = await Promise.all([
    getLatestSnapshot(id).catch(() => null),
    getHistory(id, 365).catch(() => []),
  ]);

  const trendAsc = [...history].reverse().map((h) => h.totalInr);
  const lowest = trendAsc.length ? Math.min(...trendAsc) : null;
  const highest = trendAsc.length ? Math.max(...trendAsc) : null;
  const avg = trendAsc.length
    ? Math.round(trendAsc.reduce((a, b) => a + b, 0) / trendAsc.length)
    : null;

  const deltaTone =
    latest && avg !== null
      ? latest.totalInr <= avg * 0.95
        ? 'good'
        : latest.totalInr >= avg * 1.1
          ? 'bad'
          : 'neutral'
      : 'neutral';
  const deltaPct =
    latest && avg !== null
      ? Math.round(((avg - latest.totalInr) / avg) * 100)
      : 0;
  const deltaLabel =
    avg && latest
      ? deltaPct > 0
        ? `↓ ${deltaPct}% from average`
        : deltaPct < 0
          ? `↑ ${-deltaPct}% above average`
          : 'matches average'
      : undefined;

  const route = `${search.origin} → Japan`;
  const dates = `${fmtDateRange(search.departFrom, search.departTo)}${
    search.returnFrom
      ? ' · returns ' + fmtDateRange(search.returnFrom, search.returnTo)
      : ''
  }`;

  return (
    <main className="min-h-dvh pb-12">
      <header className="px-6 pt-8 pb-5 max-w-2xl mx-auto">
        <Link href="/" className="block no-underline">
          <ScreenHeaderL2
            meta="WATCHING"
            title={search.label}
            onBack={() => {}}
          />
        </Link>
        <p
          className="font-mono text-ink-muted px-1 mt-2"
          style={{ fontSize: 11, letterSpacing: '0.04em' }}
        >
          {route} · {dates}
        </p>
      </header>

      <div className="px-6 max-w-2xl mx-auto space-y-4">
        {!search.enabled ? (
          <div className="flex items-center justify-between">
            <Tag kind="warn">Paused</Tag>
            <span
              className="font-mono text-ink-muted"
              style={{ fontSize: 11 }}
            >
              cron skips this search
            </span>
          </div>
        ) : null}

        {/* Current price hero */}
        {latest ? (
          <div
            className="bg-cream rounded-md"
            style={{
              border: '1px solid var(--primary-soft)',
              padding: 20,
            }}
          >
            <p className="label-eyebrow mb-2">Current cheapest</p>
            <p
              className="font-mono font-bold text-ink"
              style={{ fontSize: 36, letterSpacing: '-0.03em' }}
            >
              {fmtInr(latest.totalInr)}
            </p>
            <p
              className="font-mono mt-1"
              style={{
                fontSize: 12,
                color:
                  deltaTone === 'good'
                    ? 'var(--good)'
                    : deltaTone === 'bad'
                      ? 'var(--bad)'
                      : 'var(--ink-muted)',
              }}
            >
              {deltaLabel ?? 'tracking…'}
            </p>
          </div>
        ) : (
          <div
            className="bg-surface-alt rounded-md text-center"
            style={{
              border: '1px dashed var(--hairline-strong)',
              padding: 20,
            }}
          >
            <p className="label-eyebrow mb-1">Tracking</p>
            <p className="text-ink-soft" style={{ fontSize: 14 }}>
              First poll lands within the next cron run.
            </p>
          </div>
        )}

        {/* Latest offer FlightCard with StarButton in actions slot */}
        {latest ? (
          <>
            <FlightCard
              airlineCode={latest.airline}
              airlineName={latest.airline}
              departTime="—"
              arriveTime="—"
              duration="cheapest"
              stops={`${latest.stops} stop${latest.stops === 1 ? '' : 's'}`}
              price={fmtInr(latest.totalInr)}
              tag="Cheapest"
              tagKind="primary"
              accent
              actions={
                <StarToggle
                  searchId={search.id}
                  airlineCode={latest.airline}
                  totalInr={latest.totalInr}
                  stops={latest.stops}
                  departDate={latest.departDate}
                  returnDate={latest.returnDate}
                  origin={search.origin}
                  destination={latest.destination}
                  deepLink={latest.deepLink}
                />
              }
            />
            <a
              href={latest.deepLink}
              target="_blank"
              rel="noopener noreferrer"
              className="block no-underline"
            >
              <Button size="lg" className="w-full">
                Book on Skyscanner ↗
              </Button>
            </a>
          </>
        ) : null}

        {/* Price chart */}
        {trendAsc.length >= 2 && latest ? (
          <PriceChartCard
            history={trendAsc}
            currentInr={latest.totalInr}
            avgInr={avg ?? latest.totalInr}
            lowestInr={lowest ?? latest.totalInr}
            highestInr={highest ?? latest.totalInr}
          />
        ) : null}

        {/* Actions */}
        <SearchActions
          id={search.id}
          enabled={search.enabled}
          label={search.label}
        />
      </div>
    </main>
  );
}

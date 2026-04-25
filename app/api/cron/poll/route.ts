import { NextResponse, type NextRequest } from 'next/server';
import pLimit from 'p-limit';
import { desc, eq } from 'drizzle-orm';
import { db, schema } from '@/lib/db/client';
import { getFlightFetcher, type FlightOffer } from '@/lib/fetchers';
import { fetchAllFeeds } from '@/lib/feeds/fetcher';
import { decideAlerts } from '@/lib/alerts/rules';
import { dispatchAlerts } from '@/lib/alerts/dispatch';
import { midpointDate } from '@/lib/format';

export const maxDuration = 60;
export const dynamic = 'force-dynamic';

// Accept both auth shapes — GitHub Actions sends `x-cron-secret`,
// Vercel cron auto-injects `Authorization: Bearer <CRON_SECRET>`.
function authorized(req: NextRequest): boolean {
  const expected = process.env.CRON_SECRET;
  if (!expected) return false;
  const header = req.headers.get('x-cron-secret');
  if (header && header === expected) return true;
  const auth = req.headers.get('authorization');
  if (auth && auth === `Bearer ${expected}`) return true;
  return false;
}

async function pollSearches(): Promise<{
  snapshots: number;
  alerts: number;
}> {
  const enabled = await db
    .select()
    .from(schema.searches)
    .where(eq(schema.searches.enabled, true));

  const fetcher = getFlightFetcher();
  const limit = pLimit(4);
  let snapshotCount = 0;
  let alertCount = 0;

  for (const search of enabled) {
    // v1: midpoint of the depart / return windows (handoff §5.7).
    const departDate = midpointDate(search.departFrom, search.departTo);
    const returnDate =
      search.returnFrom && search.returnTo
        ? midpointDate(search.returnFrom, search.returnTo)
        : null;

    const offers = await Promise.all(
      search.destinations.map((dest) =>
        limit(() =>
          fetcher
            .cheapest({
              origin: search.origin,
              destination: dest,
              departDate,
              returnDate,
              pax: search.pax,
              cabin: search.cabin,
            })
            .catch((err) => {
              console.warn('[poll] fetch failed', search.id, dest, err);
              return null;
            }),
        ),
      ),
    );

    const valid = offers.filter((o): o is FlightOffer => o !== null);
    if (valid.length === 0) continue;

    const cheapest = valid.reduce((a, b) =>
      a.totalInr <= b.totalInr ? a : b,
    );

    const [snap] = await db
      .insert(schema.priceSnapshots)
      .values({
        searchId: search.id,
        totalInr: cheapest.totalInr,
        airline: cheapest.airline,
        stops: cheapest.stops,
        departDate: cheapest.departDate,
        returnDate: cheapest.returnDate ?? null,
        destination: cheapest.destination,
        deepLink: cheapest.deepLink,
        raw: cheapest.raw ?? null,
      })
      .returning();
    snapshotCount++;

    const history = await db
      .select()
      .from(schema.priceSnapshots)
      .where(eq(schema.priceSnapshots.searchId, search.id))
      .orderBy(desc(schema.priceSnapshots.fetchedAt))
      .limit(120);

    const reasons = decideAlerts({ search, latest: snap, history });
    if (reasons.length > 0) {
      await dispatchAlerts({
        reasons,
        searchId: search.id,
        snapshotId: snap.id,
        label: search.label,
        totalInr: snap.totalInr,
        destination: snap.destination,
        deepLink: snap.deepLink,
        departDate: snap.departDate,
        returnDate: snap.returnDate,
      });
      alertCount += reasons.length;
    }
  }

  return { snapshots: snapshotCount, alerts: alertCount };
}

async function pollFeeds(): Promise<{ inserted: number }> {
  const posts = await fetchAllFeeds();
  if (posts.length === 0) return { inserted: 0 };

  const inserted = await db
    .insert(schema.dealPosts)
    .values(
      posts.map((p) => ({
        sourceType: p.sourceType,
        sourceName: p.sourceName,
        title: p.title,
        summary: p.summary,
        url: p.url,
        postedAt: p.postedAt,
        tags: p.tags,
        relevant: p.relevant,
      })),
    )
    .onConflictDoNothing({ target: schema.dealPosts.url })
    .returning({ id: schema.dealPosts.id });

  return { inserted: inserted.length };
}

async function runPoll() {
  const t0 = Date.now();
  const [searches, feeds] = await Promise.all([
    pollSearches().catch((err) => {
      console.error('[poll] searches failed', err);
      return { snapshots: 0, alerts: 0 };
    }),
    pollFeeds().catch((err) => {
      console.error('[poll] feeds failed', err);
      return { inserted: 0 };
    }),
  ]);
  const ms = Date.now() - t0;
  console.log('[poll] done', { ms, ...searches, feeds });
  return { ms, searches, feeds };
}

export async function GET(req: NextRequest) {
  if (!authorized(req)) {
    return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  }
  return NextResponse.json({ ok: true, ...(await runPoll()) });
}

export async function POST(req: NextRequest) {
  if (!authorized(req)) {
    return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  }
  return NextResponse.json({ ok: true, ...(await runPoll()) });
}

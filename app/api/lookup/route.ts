import { NextResponse, type NextRequest } from 'next/server';
import pLimit from 'p-limit';
import { LookupInput } from '@/lib/validation';
import { getFlightFetcher, type FlightOffer } from '@/lib/fetchers';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const parsed = LookupInput.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues },
      { status: 400 },
    );
  }
  const input = parsed.data;
  const fetcher = getFlightFetcher();
  const limit = pLimit(4);

  // Lookup is a fixed-date query — pass the same date as both ends of the
  // window so window-aware fetchers (Travelpayouts) treat it as a single day.
  const offers = await Promise.all(
    input.destinations.map((dest) =>
      limit(() =>
        fetcher
          .cheapest({
            origin: input.origin,
            destination: dest,
            departFrom: input.departDate,
            departTo: input.departDate,
            returnFrom: input.returnDate ?? null,
            returnTo: input.returnDate ?? null,
            pax: input.pax,
            cabin: input.cabin,
          })
          .catch((err) => {
            console.warn('[lookup] fetch failed', dest, err);
            return null;
          }),
      ),
    ),
  );

  const valid = offers.filter(
    (o): o is FlightOffer => o !== null,
  );
  const cheapest =
    valid.length > 0
      ? valid.reduce((a, b) => (a.totalInr <= b.totalInr ? a : b))
      : null;

  return NextResponse.json({ cheapest, offers: valid });
}

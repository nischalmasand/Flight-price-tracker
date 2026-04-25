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

  const offers = await Promise.all(
    input.destinations.map((dest) =>
      limit(() =>
        fetcher
          .cheapest({
            origin: input.origin,
            destination: dest,
            departDate: input.departDate,
            returnDate: input.returnDate ?? null,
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

import type { IFlightFetcher, FetchInput, FlightOffer } from './types';
import { skyscanner } from '../booking-links';
import { midpointDate } from '../format';

const BASE =
  process.env.AMADEUS_ENV === 'prod'
    ? 'https://api.amadeus.com'
    : 'https://test.api.amadeus.com';

let cached: { value: string; expiresAt: number } | null = null;

async function getToken(): Promise<string> {
  if (cached && cached.expiresAt > Date.now() + 30_000) return cached.value;

  const id = process.env.AMADEUS_CLIENT_ID;
  const secret = process.env.AMADEUS_CLIENT_SECRET;
  if (!id || !secret) {
    throw new Error('AMADEUS_CLIENT_ID / AMADEUS_CLIENT_SECRET not set');
  }

  const res = await fetch(`${BASE}/v1/security/oauth2/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: id,
      client_secret: secret,
    }),
  });

  if (!res.ok) {
    throw new Error(`Amadeus token failed: ${res.status} ${await res.text()}`);
  }
  const data = (await res.json()) as { access_token: string; expires_in: number };
  cached = {
    value: data.access_token,
    expiresAt: Date.now() + data.expires_in * 1000,
  };
  return data.access_token;
}

type AmadeusOffer = {
  price?: { grandTotal?: string };
  itineraries?: Array<{
    segments?: Array<{ carrierCode?: string }>;
  }>;
  validatingAirlineCodes?: string[];
};

export class AmadeusFetcher implements IFlightFetcher {
  async cheapest(input: FetchInput): Promise<FlightOffer | null> {
    const token = await getToken();

    // Amadeus Self-Service does live searches against a single date. v1 uses
    // the midpoint of the user's window (handoff §5.7); upgrading to a
    // 3-day-stride walk is a future enhancement.
    const departureDate = midpointDate(input.departFrom, input.departTo);
    const returnDate =
      input.returnFrom && input.returnTo
        ? midpointDate(input.returnFrom, input.returnTo)
        : null;

    const params = new URLSearchParams({
      originLocationCode: input.origin,
      destinationLocationCode: input.destination,
      departureDate,
      adults: String(input.pax),
      travelClass: input.cabin,
      currencyCode: 'INR',
      max: '5',
      nonStop: 'false',
    });
    if (returnDate) params.set('returnDate', returnDate);

    const res = await fetch(
      `${BASE}/v2/shopping/flight-offers?${params.toString()}`,
      { headers: { Authorization: `Bearer ${token}` } },
    );

    if (!res.ok) {
      console.warn(
        '[amadeus]',
        input.origin,
        '→',
        input.destination,
        res.status,
      );
      return null;
    }

    const data = (await res.json()) as { data?: AmadeusOffer[] };
    const offers = data.data ?? [];
    if (offers.length === 0) return null;

    let best = offers[0];
    let bestPrice = Number(best.price?.grandTotal ?? Infinity);
    for (const o of offers) {
      const p = Number(o.price?.grandTotal ?? Infinity);
      if (p < bestPrice) {
        best = o;
        bestPrice = p;
      }
    }
    if (!isFinite(bestPrice)) return null;

    const segments = best.itineraries?.[0]?.segments ?? [];
    const stops = Math.max(0, segments.length - 1);
    const airline =
      best.validatingAirlineCodes?.[0] ?? segments[0]?.carrierCode ?? 'XX';

    return {
      totalInr: Math.round(bestPrice),
      airline,
      stops,
      departDate: departureDate,
      returnDate,
      destination: input.destination,
      deepLink: skyscanner({
        origin: input.origin,
        destination: input.destination,
        departDate: departureDate,
        returnDate,
        pax: input.pax,
        cabin: input.cabin,
      }),
      raw: best,
    };
  }
}

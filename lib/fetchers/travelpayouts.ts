import type { IFlightFetcher, FetchInput, FlightOffer } from './types';
import { skyscanner } from '../booking-links';

// Travelpayouts caches offers at CITY level, not airport level. e.g.
// BLR → NRT/HND have no cached data, but BLR → TYO (Tokyo metro) does.
// `aviasales/v3/get_latest_prices` returns recently-observed offers for
// the route across a wide period_type window — we filter to the user's
// date window in code.
//
// Trade-off: data is hours-stale, may miss specific dates the cache hasn't
// seen, but it's free, INR-native, and signup is open. For a 6h-polling
// tracker the cache density is fine — alerts on threshold/new_low/drop_pct
// still fire correctly because we compare snapshots over time.
//
// Docs: https://support.travelpayouts.com/hc/en-us/articles/360001100146

const BASE = 'https://api.travelpayouts.com';

// Airport → city code mapping. TP caches BLR → TYO not BLR → NRT.
// Same destination IATA stays the same when no city wrapper exists.
const AIRPORT_TO_CITY: Record<string, string> = {
  // Tokyo
  NRT: 'TYO',
  HND: 'TYO',
  // Osaka
  KIX: 'OSA',
  ITM: 'OSA',
  // Sapporo
  CTS: 'SPK',
  // FUK and OKA are both city + airport codes — pass through.
};

type LatestPriceOffer = {
  origin?: string;
  destination?: string;
  origin_airport?: string;
  destination_airport?: string;
  depart_date?: string; // ISO with tz, e.g. "2026-06-18T23:45:00+05:30"
  return_date?: string | null;
  airline?: string;
  flight_number?: string | number;
  number_of_changes?: number; // stops count
  return_number_of_changes?: number;
  value?: number; // price in queried currency
  trip_class?: number; // 0 = economy
  duration?: number;
  gate?: string; // booking source
  found_at?: string;
};

type LatestPricesResponse = {
  data?: LatestPriceOffer[];
  success?: boolean;
  error?: string;
};

function isoDateOnly(iso: string | undefined | null): string | null {
  if (!iso) return null;
  // "2026-06-18T23:45:00+05:30" → "2026-06-18"
  const m = iso.match(/^(\d{4}-\d{2}-\d{2})/);
  return m ? m[1] : null;
}

function dateInRange(date: string, from: string, to: string): boolean {
  return date >= from && date <= to; // YYYY-MM-DD strings sort lexicographically
}

export class TravelpayoutsFetcher implements IFlightFetcher {
  async cheapest(input: FetchInput): Promise<FlightOffer | null> {
    const token = process.env.TRAVELPAYOUTS_TOKEN;
    if (!token) {
      throw new Error('TRAVELPAYOUTS_TOKEN not set');
    }

    const queryDest =
      AIRPORT_TO_CITY[input.destination] ?? input.destination;
    const oneWay = !input.returnFrom;

    const params = new URLSearchParams({
      origin: input.origin,
      destination: queryDest,
      currency: 'inr',
      period_type: 'year',
      one_way: oneWay ? 'true' : 'false',
      token,
    });

    const url = `${BASE}/aviasales/v3/get_latest_prices?${params.toString()}`;
    const res = await fetch(url);

    if (!res.ok) {
      console.warn(
        '[travelpayouts]',
        input.origin,
        '→',
        queryDest,
        res.status,
      );
      return null;
    }

    const body = (await res.json()) as LatestPricesResponse;
    if (body.success === false || !body.data) {
      console.warn(
        '[travelpayouts]',
        body.error ?? `no data BLR→${queryDest}`,
      );
      return null;
    }

    // Filter offers whose depart_date falls in the user's window.
    // If round-trip and return window is set, also require return_date in
    // [returnFrom, returnTo] when present in the offer.
    const eligible = body.data.filter((o) => {
      if (typeof o.value !== 'number') return false;
      const dep = isoDateOnly(o.depart_date);
      if (!dep || !dateInRange(dep, input.departFrom, input.departTo)) {
        return false;
      }
      if (!oneWay && input.returnFrom && input.returnTo) {
        const ret = isoDateOnly(o.return_date);
        // Tolerate offers without return_date (TP sometimes omits it).
        if (ret && !dateInRange(ret, input.returnFrom, input.returnTo)) {
          return false;
        }
      }
      return true;
    });

    if (eligible.length === 0) {
      console.warn(
        '[travelpayouts] no offers in window',
        input.origin,
        '→',
        queryDest,
        input.departFrom,
        '..',
        input.departTo,
      );
      return null;
    }

    // Pick the cheapest within the window.
    let best = eligible[0];
    for (const o of eligible) {
      if ((o.value ?? Infinity) < (best.value ?? Infinity)) best = o;
    }

    const departDate =
      isoDateOnly(best.depart_date) ?? input.departFrom;
    const returnDate = oneWay
      ? null
      : (isoDateOnly(best.return_date) ?? input.returnFrom ?? null);

    return {
      totalInr: Math.round(best.value ?? 0),
      airline: best.airline ?? 'XX',
      stops: best.number_of_changes ?? 0,
      departDate,
      returnDate,
      destination: input.destination, // preserve original airport code
      // Skyscanner deep-link is the canonical booking surface.
      deepLink: skyscanner({
        origin: input.origin,
        destination: input.destination,
        departDate,
        returnDate,
        pax: input.pax,
        cabin: input.cabin,
      }),
      raw: best,
    };
  }
}

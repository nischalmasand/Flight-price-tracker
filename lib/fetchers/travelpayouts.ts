import type { IFlightFetcher, FetchInput, FlightOffer } from './types';
import { skyscanner } from '../booking-links';

// Travelpayouts data is a cache of recently-observed prices, not a live
// search engine. v3/prices_for_dates returns offers for the queried route
// + departure_at filter, sorted by price ascending. INR-native.
//
// Trade-off vs. Amadeus: prices are hours-stale not minutes-stale, but the
// signup is open and there's no per-call rate limit to worry about.
//
// Docs: https://support.travelpayouts.com/hc/en-us/articles/115000478085

const BASE = 'https://api.travelpayouts.com';

type TPOffer = {
  flight_number?: string;
  origin_airport?: string;
  destination_airport?: string;
  departure_at?: string;     // ISO 8601 with tz, e.g. "2026-05-12T07:25:00+05:30"
  return_at?: string | null;
  airline?: string;          // 2-letter IATA carrier code
  origin?: string;
  destination?: string;
  price?: number;
  gate?: string;             // booking source name (e.g. 'Wingie', 'Flightnetwork')
  transfers?: number;
  return_transfers?: number;
  duration?: number;         // total minutes
  duration_to?: number;
  duration_back?: number;
  link?: string;             // partial Aviasales URL — we use Skyscanner instead
};

type TPResponse = {
  data?: TPOffer[];
  success?: boolean;
  error?: string;
};

export class TravelpayoutsFetcher implements IFlightFetcher {
  async cheapest(input: FetchInput): Promise<FlightOffer | null> {
    const token = process.env.TRAVELPAYOUTS_TOKEN;
    if (!token) {
      throw new Error('TRAVELPAYOUTS_TOKEN not set');
    }

    const params = new URLSearchParams({
      origin: input.origin,
      destination: input.destination,
      currency: 'inr',
      one_way: input.returnDate ? 'false' : 'true',
      departure_at: input.departDate,
      sorting: 'price',
      limit: '5',
      token,
    });
    if (input.returnDate) params.set('return_at', input.returnDate);

    const url = `${BASE}/aviasales/v3/prices_for_dates?${params.toString()}`;
    const res = await fetch(url);

    if (!res.ok) {
      console.warn(
        '[travelpayouts]',
        input.origin,
        '→',
        input.destination,
        res.status,
      );
      return null;
    }

    const body = (await res.json()) as TPResponse;
    if (body.success === false || !body.data) {
      console.warn('[travelpayouts]', body.error ?? 'no data');
      return null;
    }

    const offers = body.data;
    if (offers.length === 0) return null;

    // Already sorted price ascending; take [0].
    const cheapest = offers[0];
    if (typeof cheapest.price !== 'number') return null;

    return {
      totalInr: Math.round(cheapest.price),
      airline: cheapest.airline ?? 'XX',
      stops: cheapest.transfers ?? 0,
      departDate: input.departDate,
      returnDate: input.returnDate ?? null,
      destination: input.destination,
      // Skyscanner deep-link is the canonical booking surface for this app.
      // Travelpayouts also returns its own `link` to Aviasales — kept in `raw`.
      deepLink: skyscanner({
        origin: input.origin,
        destination: input.destination,
        departDate: input.departDate,
        returnDate: input.returnDate,
        pax: input.pax,
        cabin: input.cabin,
      }),
      raw: cheapest,
    };
  }
}

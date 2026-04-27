import { AmadeusFetcher } from './amadeus';
import { TravelpayoutsFetcher } from './travelpayouts';
import type { IFlightFetcher } from './types';

let _fetcher: IFlightFetcher | null = null;

// Default: Travelpayouts. Amadeus closed new-developer signups in early 2026
// — stays in the codebase for users who already have credentials, or for
// when they reopen access.
export function getFlightFetcher(): IFlightFetcher {
  if (_fetcher) return _fetcher;
  const provider = (process.env.FLIGHT_PROVIDER ?? 'travelpayouts').toLowerCase();
  _fetcher =
    provider === 'amadeus' ? new AmadeusFetcher() : new TravelpayoutsFetcher();
  return _fetcher;
}

export type { IFlightFetcher, FlightOffer, FetchInput } from './types';

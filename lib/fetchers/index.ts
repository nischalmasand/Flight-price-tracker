import { AmadeusFetcher } from './amadeus';
import type { IFlightFetcher } from './types';

let _fetcher: IFlightFetcher | null = null;

// Pluggable factory — handoff §2 reserves room for Travelpayouts / Duffel.
export function getFlightFetcher(): IFlightFetcher {
  if (!_fetcher) _fetcher = new AmadeusFetcher();
  return _fetcher;
}

export type { IFlightFetcher, FlightOffer, FetchInput } from './types';

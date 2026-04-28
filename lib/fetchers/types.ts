export type FlightOffer = {
  totalInr: number;
  airline: string; // 2-letter IATA airline code, e.g. '6E', 'SQ'
  stops: number;
  departDate: string; // YYYY-MM-DD — the actual depart date of the offer
  returnDate?: string | null;
  destination: string; // 3-letter IATA airport / city code
  deepLink: string;
  raw?: unknown;
};

export type FetchInput = {
  origin: string;
  destination: string;
  // Window the cron polls within. The fetcher picks the cheapest offer whose
  // depart_date falls in [departFrom, departTo] (inclusive). For fixed dates
  // pass the same value to both.
  departFrom: string; // YYYY-MM-DD
  departTo: string; // YYYY-MM-DD
  returnFrom?: string | null; // YYYY-MM-DD; null/undefined = one-way
  returnTo?: string | null;
  pax: number;
  cabin: string;
};

export interface IFlightFetcher {
  cheapest(input: FetchInput): Promise<FlightOffer | null>;
}

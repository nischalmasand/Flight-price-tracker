export type FlightOffer = {
  totalInr: number;
  airline: string; // 2-letter IATA airline code, e.g. '6E', 'SQ'
  stops: number;
  departDate: string; // YYYY-MM-DD
  returnDate?: string | null;
  destination: string; // 3-letter IATA airport code
  deepLink: string;
  raw?: unknown;
};

export type FetchInput = {
  origin: string;
  destination: string;
  departDate: string;
  returnDate?: string | null;
  pax: number;
  cabin: string;
};

export interface IFlightFetcher {
  cheapest(input: FetchInput): Promise<FlightOffer | null>;
}

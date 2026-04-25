// Booking deep-links. Skyscanner is the canonical default — INR + IN OTAs
// already aggregated. Goibibo / MMT / EaseMyTrip URL formats are
// undocumented and best-effort; they may need updating periodically.

type LinkInput = {
  origin: string;
  destination: string;
  departDate: string; // YYYY-MM-DD
  returnDate?: string | null;
  pax?: number;
  cabin?: string;
};

const yymmdd = (d: string): string => {
  const [y, m, dd] = d.split('-');
  return y.slice(2) + m + dd;
};
const ddmmyyyy = (d: string, sep = ''): string => {
  const [y, m, dd] = d.split('-');
  return [dd, m, y].join(sep);
};

export function skyscanner({
  origin,
  destination,
  departDate,
  returnDate,
  pax = 1,
  cabin = 'economy',
}: LinkInput): string {
  const dep = yymmdd(departDate);
  const ret = returnDate ? yymmdd(returnDate) : '';
  const path = `/transport/flights/${origin.toLowerCase()}/${destination.toLowerCase()}/${dep}${ret ? '/' + ret : ''}`;
  const qs = new URLSearchParams({
    adults: String(pax),
    cabinclass: cabin.toLowerCase(),
    currency: 'INR',
  });
  return `https://www.skyscanner.co.in${path}/?${qs.toString()}`;
}

export function googleFlights({
  origin,
  destination,
  departDate,
  returnDate,
}: LinkInput): string {
  const q = returnDate
    ? `Flights from ${origin} to ${destination} on ${departDate} returning ${returnDate}`
    : `Flights from ${origin} to ${destination} on ${departDate}`;
  return `https://www.google.com/travel/flights?q=${encodeURIComponent(q)}`;
}

export function kayak({
  origin,
  destination,
  departDate,
  returnDate,
  pax = 1,
}: LinkInput): string {
  const path = returnDate
    ? `${origin}-${destination}/${departDate}/${returnDate}`
    : `${origin}-${destination}/${departDate}`;
  return `https://www.kayak.co.in/flights/${path}/${pax}adults`;
}

// Best-effort: Goibibo public URL format is undocumented.
export function goibibo({
  origin,
  destination,
  departDate,
  returnDate,
  pax = 1,
}: LinkInput): string {
  const dep = ddmmyyyy(departDate);
  const trip = returnDate ? 'R' : 'O';
  return `https://www.goibibo.com/flights/air-${origin.toLowerCase()}-${destination.toLowerCase()}-${dep}--E-${pax}-0-0-${trip}/`;
}

// Best-effort: MakeMyTrip URL format is undocumented.
export function makeMyTrip({
  origin,
  destination,
  departDate,
  returnDate,
  pax = 1,
  cabin = 'E',
}: LinkInput): string {
  const dep = ddmmyyyy(departDate, '/');
  const trip = returnDate ? 'R' : 'O';
  const params = new URLSearchParams({
    itinerary: `${origin}-${destination}-${dep}`,
    tripType: trip,
    paxType: `A-${pax}_C-0_I-0`,
    intl: 'true',
    cabinClass: cabin,
  });
  return `https://www.makemytrip.com/flight/search?${params.toString()}`;
}

// Best-effort: EaseMyTrip URL format is undocumented.
export function easeMyTrip({
  origin,
  destination,
  departDate,
  returnDate,
  pax = 1,
}: LinkInput): string {
  const dep = ddmmyyyy(departDate, '-');
  const ret = returnDate ? ddmmyyyy(returnDate, '-') : '';
  const params = new URLSearchParams({
    srccity: origin,
    deptcity: destination,
    intl: 'true',
    depdate: dep,
    adt: String(pax),
    chd: '0',
    inf: '0',
    cbn: '0',
  });
  if (ret) params.set('rtndate', ret);
  return `https://flight.easemytrip.com/FlightList/Index?${params.toString()}`;
}

export type BookingLink = { name: string; url: string };

export function allBookingLinks(input: LinkInput): BookingLink[] {
  return [
    { name: 'Skyscanner', url: skyscanner(input) },
    { name: 'Google Flights', url: googleFlights(input) },
    { name: 'Kayak', url: kayak(input) },
    { name: 'Goibibo', url: goibibo(input) },
    { name: 'MakeMyTrip', url: makeMyTrip(input) },
    { name: 'EaseMyTrip', url: easeMyTrip(input) },
  ];
}

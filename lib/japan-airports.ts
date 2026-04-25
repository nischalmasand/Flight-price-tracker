// Seven Japan IATAs covering the major arrival points from BLR.
export const JAPAN_AIRPORTS = [
  { code: 'NRT', city: 'Tokyo', name: 'Narita Intl.' },
  { code: 'HND', city: 'Tokyo', name: 'Haneda' },
  { code: 'KIX', city: 'Osaka', name: 'Kansai Intl.' },
  { code: 'ITM', city: 'Osaka', name: 'Itami' },
  { code: 'CTS', city: 'Sapporo', name: 'New Chitose' },
  { code: 'FUK', city: 'Fukuoka', name: 'Fukuoka' },
  { code: 'OKA', city: 'Okinawa', name: 'Naha' },
] as const;

export type JapanAirportCode = (typeof JAPAN_AIRPORTS)[number]['code'];

export const JAPAN_CODES: readonly JapanAirportCode[] =
  JAPAN_AIRPORTS.map((a) => a.code);

export function airportLabel(code: string): string {
  const found = JAPAN_AIRPORTS.find((a) => a.code === code);
  return found ? `${found.city} · ${found.name}` : code;
}

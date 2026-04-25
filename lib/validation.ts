import { z } from 'zod';

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'expected YYYY-MM-DD');
const iata = z.string().length(3).toUpperCase();
const cabin = z.enum(['ECONOMY', 'PREMIUM_ECONOMY', 'BUSINESS', 'FIRST']);
const tripType = z.enum(['one_way', 'round_trip']);

export const SearchInput = z.object({
  label: z.string().trim().min(1).max(80),
  origin: iata.default('BLR'),
  destinations: z.array(iata).min(1, 'pick at least one destination'),
  tripType,
  departFrom: isoDate,
  departTo: isoDate,
  returnFrom: isoDate.nullable().optional(),
  returnTo: isoDate.nullable().optional(),
  pax: z.number().int().min(1).max(9).default(1),
  cabin: cabin.default('ECONOMY'),
  currency: z.string().length(3).default('INR'),
  thresholdInr: z.number().int().positive().nullable().optional(),
  dropPct: z.number().int().min(1).max(90).default(10),
  enabled: z.boolean().default(true),
});

export const SearchPatch = SearchInput.partial();

export type SearchInputT = z.infer<typeof SearchInput>;
export type SearchPatchT = z.infer<typeof SearchPatch>;

export const LookupInput = z.object({
  origin: iata.default('BLR'),
  destinations: z.array(iata).min(1),
  departDate: isoDate,
  returnDate: isoDate.optional(),
  pax: z.number().int().min(1).max(9).default(1),
  cabin: cabin.default('ECONOMY'),
});
export type LookupInputT = z.infer<typeof LookupInput>;

export const LoginInput = z.object({
  password: z.string().min(1),
});

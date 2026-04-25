import {
  pgTable,
  serial,
  text,
  timestamp,
  integer,
  boolean,
  jsonb,
} from 'drizzle-orm/pg-core';

// Saved search — one row per "BLR → Japan, May 12 ± 3, round-trip" intent.
export const searches = pgTable('searches', {
  id: serial('id').primaryKey(),
  label: text('label').notNull(),
  origin: text('origin').notNull().default('BLR'),
  destinations: text('destinations')
    .array()
    .notNull()
    .default([] as unknown as string[]),
  tripType: text('trip_type').notNull(), // 'one_way' | 'round_trip'
  departFrom: text('depart_from').notNull(), // YYYY-MM-DD
  departTo: text('depart_to').notNull(),
  returnFrom: text('return_from'),
  returnTo: text('return_to'),
  pax: integer('pax').notNull().default(1),
  cabin: text('cabin').notNull().default('ECONOMY'),
  currency: text('currency').notNull().default('INR'),
  thresholdInr: integer('threshold_inr'),
  dropPct: integer('drop_pct').notNull().default(10),
  enabled: boolean('enabled').notNull().default(true),
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// Cheapest offer at a point in time, per (search, destination).
export const priceSnapshots = pgTable('price_snapshots', {
  id: serial('id').primaryKey(),
  searchId: integer('search_id')
    .notNull()
    .references(() => searches.id, { onDelete: 'cascade' }),
  fetchedAt: timestamp('fetched_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
  totalInr: integer('total_inr').notNull(),
  airline: text('airline').notNull(),
  stops: integer('stops').notNull().default(0),
  departDate: text('depart_date').notNull(),
  returnDate: text('return_date'),
  destination: text('destination').notNull(),
  deepLink: text('deep_link').notNull(),
  raw: jsonb('raw'),
});

// Sent-alert log used for 24h dedupe per (search, channel, reason).
export const alerts = pgTable('alerts', {
  id: serial('id').primaryKey(),
  searchId: integer('search_id')
    .notNull()
    .references(() => searches.id, { onDelete: 'cascade' }),
  snapshotId: integer('snapshot_id')
    .notNull()
    .references(() => priceSnapshots.id, { onDelete: 'cascade' }),
  channel: text('channel').notNull(), // 'email' | 'telegram'
  reason: text('reason').notNull(), // 'threshold' | 'new_low' | 'drop_pct'
  sentAt: timestamp('sent_at', { withTimezone: true }).notNull().defaultNow(),
});

// User-starred specific flight offers — denormalized so they survive when
// the originating priceSnapshots row is pruned. A favorite is a "moment in
// time" pin — the price/airline frozen the moment the user starred it.
export const favoriteFlights = pgTable('favorite_flights', {
  id: serial('id').primaryKey(),
  searchId: integer('search_id').references(() => searches.id, {
    onDelete: 'set null',
  }),
  label: text('label'), // optional user note, e.g. "morning ANA via NRT"
  totalInr: integer('total_inr').notNull(),
  airline: text('airline').notNull(), // 2-letter IATA carrier code
  flightNo: text('flight_no'), // populated when the fetcher knew it
  stops: integer('stops').notNull().default(0),
  departDate: text('depart_date').notNull(),
  returnDate: text('return_date'),
  origin: text('origin').notNull(),
  destination: text('destination').notNull(),
  deepLink: text('deep_link').notNull(),
  starredAt: timestamp('starred_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// Ingested deal posts from RSS / Reddit / Nitter.
export const dealPosts = pgTable('deal_posts', {
  id: serial('id').primaryKey(),
  sourceType: text('source_type').notNull(), // 'reddit' | 'airline' | 'aviation' | 'news' | 'nitter'
  sourceName: text('source_name').notNull(),
  title: text('title').notNull(),
  summary: text('summary'),
  url: text('url').notNull().unique(),
  postedAt: timestamp('posted_at', { withTimezone: true }),
  capturedAt: timestamp('captured_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
  tags: text('tags')
    .array()
    .notNull()
    .default([] as unknown as string[]),
  relevant: boolean('relevant').notNull().default(false),
  seen: boolean('seen').notNull().default(false),
});

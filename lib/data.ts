import { desc, eq } from 'drizzle-orm';
import { db, schema } from './db/client';

export async function listSearches() {
  return db
    .select()
    .from(schema.searches)
    .orderBy(desc(schema.searches.createdAt));
}

export async function getSearch(id: number) {
  const rows = await db
    .select()
    .from(schema.searches)
    .where(eq(schema.searches.id, id))
    .limit(1);
  return rows[0] ?? null;
}

export async function getLatestSnapshot(searchId: number) {
  const rows = await db
    .select()
    .from(schema.priceSnapshots)
    .where(eq(schema.priceSnapshots.searchId, searchId))
    .orderBy(desc(schema.priceSnapshots.fetchedAt))
    .limit(1);
  return rows[0] ?? null;
}

export async function getHistory(searchId: number, limit = 90) {
  return db
    .select()
    .from(schema.priceSnapshots)
    .where(eq(schema.priceSnapshots.searchId, searchId))
    .orderBy(desc(schema.priceSnapshots.fetchedAt))
    .limit(limit);
}

export async function listFavorites() {
  return db
    .select()
    .from(schema.favoriteFlights)
    .orderBy(desc(schema.favoriteFlights.starredAt));
}

export async function getFavorite(id: number) {
  const rows = await db
    .select()
    .from(schema.favoriteFlights)
    .where(eq(schema.favoriteFlights.id, id))
    .limit(1);
  return rows[0] ?? null;
}

export async function getDealPosts(opts: { relevant?: boolean } = {}) {
  if (opts.relevant !== undefined) {
    return db
      .select()
      .from(schema.dealPosts)
      .where(eq(schema.dealPosts.relevant, opts.relevant))
      .orderBy(desc(schema.dealPosts.capturedAt))
      .limit(80);
  }
  return db
    .select()
    .from(schema.dealPosts)
    .orderBy(desc(schema.dealPosts.capturedAt))
    .limit(80);
}

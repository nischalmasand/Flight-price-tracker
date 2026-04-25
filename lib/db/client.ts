import { drizzle, type NeonHttpDatabase } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';
import * as schemaImport from './schema';

let _db: NeonHttpDatabase<typeof schemaImport> | null = null;

function getDb(): NeonHttpDatabase<typeof schemaImport> {
  if (_db) return _db;
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL is not set');
  const sql = neon(url);
  _db = drizzle(sql, { schema: schemaImport });
  return _db;
}

// Lazy proxy: defers neon() until first method call so `next build` works
// with no DATABASE_URL in env (Neon's driver validates URL eagerly).
export const db = new Proxy({} as NeonHttpDatabase<typeof schemaImport>, {
  get(_t, prop, recv) {
    const inner = getDb();
    const v = Reflect.get(inner as object, prop, recv);
    return typeof v === 'function' ? v.bind(inner) : v;
  },
});

export * as schema from './schema';

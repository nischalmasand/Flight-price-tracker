import { config } from 'dotenv';
import type { Config } from 'drizzle-kit';

// Next.js loads .env.local automatically at runtime, but drizzle-kit runs
// as a standalone CLI and doesn't know about it. Load .env.local first,
// then fall back to .env so either layout works.
config({ path: '.env.local' });
config({ path: '.env' });

export default {
  schema: './lib/db/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url:
      process.env.DATABASE_URL ??
      'postgres://placeholder@localhost/placeholder',
  },
  strict: true,
} satisfies Config;

import { and, eq, gt } from 'drizzle-orm';
import { db, schema } from '../db/client';
import { sendEmail, type AlertPayload } from './email';
import { sendTelegram } from './telegram';
import type { AlertReason } from './rules';

type Channel = 'email' | 'telegram';
const CHANNELS: Channel[] = ['email', 'telegram'];
const DEDUPE_MS = 24 * 60 * 60 * 1000;

async function alreadySent(
  searchId: number,
  channel: Channel,
  reason: AlertReason,
): Promise<boolean> {
  const cutoff = new Date(Date.now() - DEDUPE_MS);
  const rows = await db
    .select({ id: schema.alerts.id })
    .from(schema.alerts)
    .where(
      and(
        eq(schema.alerts.searchId, searchId),
        eq(schema.alerts.channel, channel),
        eq(schema.alerts.reason, reason),
        gt(schema.alerts.sentAt, cutoff),
      ),
    )
    .limit(1);
  return rows.length > 0;
}

// Caller passes the snapshot details once + the list of reasons that fired.
// The dispatcher overrides `reason` per-iteration when constructing the
// per-channel payload, so the input doesn't carry one itself.
export type DispatchInput = Omit<AlertPayload, 'reason'> & {
  searchId: number;
  snapshotId: number;
  reasons: AlertReason[];
};

// Send each (channel × reason) pair, skipping ones already sent in the
// last 24h. Logs per-channel failures but never throws — the cron must
// finish.
export async function dispatchAlerts(input: DispatchInput): Promise<void> {
  const { reasons, searchId, snapshotId, ...payload } = input;

  for (const reason of reasons) {
    for (const channel of CHANNELS) {
      if (await alreadySent(searchId, channel, reason)) continue;
      try {
        const p: AlertPayload = { ...payload, reason };
        if (channel === 'email') await sendEmail(p);
        else await sendTelegram(p);

        await db
          .insert(schema.alerts)
          .values({ searchId, snapshotId, channel, reason });
      } catch (err) {
        console.warn('[alerts] dispatch failed', channel, reason, err);
      }
    }
  }
}

import { Resend } from 'resend';
import { fmtInr } from '../format';
import { REASON_COPY, type AlertReason } from './rules';

export type AlertPayload = {
  reason: AlertReason;
  label: string;
  totalInr: number;
  destination: string;
  deepLink: string;
  departDate: string;
  returnDate?: string | null;
};

export async function sendEmail(payload: AlertPayload): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ALERT_EMAIL_FROM;
  const to = process.env.ALERT_EMAIL_TO;
  if (!apiKey || !from || !to) {
    console.warn('[email] Resend env not set, skipping send');
    return;
  }

  const { reason, label, totalInr, destination, deepLink, departDate, returnDate } = payload;
  const dates = returnDate ? `${departDate} → ${returnDate}` : departDate;
  const subject = `${REASON_COPY[reason]} — ${fmtInr(totalInr)} BLR → ${destination}`;

  const html = `<!doctype html>
<html><body style="margin:0;background:#fafaf7;padding:40px 16px;">
  <div style="max-width:480px;margin:0 auto;background:#ffffff;border:1px solid #ece7df;border-radius:10px;padding:28px;font-family:'Archivo','Helvetica Neue',system-ui,sans-serif;color:#161412;">
    <p style="font-family:'Geist Mono',ui-monospace,monospace;font-size:10.5px;font-weight:600;letter-spacing:0.16em;text-transform:uppercase;color:#857d72;margin:0 0 12px;">
      <span style="color:#e8541c;">●</span>&nbsp;${REASON_COPY[reason]}
    </p>
    <h1 style="font-size:22px;font-weight:700;letter-spacing:-0.02em;margin:0 0 8px;">${label}</h1>
    <p style="font-family:'Geist Mono',ui-monospace,monospace;font-size:36px;font-weight:700;color:#e8541c;letter-spacing:-0.025em;margin:16px 0;">${fmtInr(totalInr)}</p>
    <p style="font-family:'Geist Mono',ui-monospace,monospace;font-size:13px;color:#4a443d;margin:0 0 24px;">BLR → ${destination} · ${dates}</p>
    <a href="${deepLink}" style="display:inline-block;background:#e8541c;color:#ffffff;text-decoration:none;font-weight:700;font-size:13.5px;padding:10px 16px;border-radius:6px;">Book on Skyscanner</a>
    <p style="font-family:'Geist Mono',ui-monospace,monospace;font-size:11px;color:#857d72;margin:24px 0 0;">Sent by JapTrack — your personal flight watcher.</p>
  </div>
</body></html>`;

  const resend = new Resend(apiKey);
  await resend.emails.send({ from, to, subject, html });
}

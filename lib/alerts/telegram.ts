import { fmtInr } from '../format';
import { REASON_COPY } from './rules';
import type { AlertPayload } from './email';

export async function sendTelegram(payload: AlertPayload): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    console.warn('[telegram] env not set, skipping send');
    return;
  }

  const { reason, label, totalInr, destination, deepLink, departDate, returnDate } = payload;
  const dates = returnDate ? `${departDate} → ${returnDate}` : departDate;

  const text = [
    `*${REASON_COPY[reason]}*`,
    label,
    `\`${fmtInr(totalInr)}\` · BLR → ${destination}`,
    dates,
  ].join('\n');

  const body = {
    chat_id: chatId,
    text,
    parse_mode: 'Markdown',
    disable_web_page_preview: true,
    reply_markup: {
      inline_keyboard: [[{ text: 'Book on Skyscanner', url: deepLink }]],
    },
  };

  const res = await fetch(
    `https://api.telegram.org/bot${token}/sendMessage`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    },
  );

  if (!res.ok) {
    console.warn('[telegram] send failed', res.status, await res.text());
  }
}

import { site } from '@/data/site';
import type { CartLine, OrderTotals } from '@/types';

const { currency, gstRate } = site.order;

/** Formats a rupee amount without decimals — menu prices are whole rupees. */
export function money(amount: number) {
  return `${currency}${Math.round(amount).toLocaleString('en-IN')}`;
}

export function computeTotals(lines: CartLine[]): OrderTotals {
  const subtotal = lines.reduce((sum, l) => sum + l.item.price * l.qty, 0);
  const gst = Math.round(subtotal * gstRate);
  return { subtotal, gst, total: subtotal + gst };
}

/**
 * Builds the WhatsApp message the guest sends to the restaurant. This IS the
 * order ticket — the owner reads it on their phone, so it has to be readable
 * as plain text (WhatsApp bold uses *asterisks*).
 */
export function formatOrderMessage(
  lines: CartLine[],
  table: string,
  note: string,
  totals: OrderTotals
) {
  const heading = table.trim()
    ? `*New order — Table ${table.trim()}*`
    : '*New order — Takeaway*';

  const items = lines
    .map((l) => `${l.qty} × ${l.item.name} — ${money(l.item.price * l.qty)}`)
    .join('\n');

  const summary = [
    `Subtotal: ${money(totals.subtotal)}`,
    `GST (${Math.round(gstRate * 100)}%): ${money(totals.gst)}`,
    `*Total: ${money(totals.total)}*`,
  ].join('\n');

  return [heading, '', items, '', summary, note.trim() ? `\nNote: ${note.trim()}` : '']
    .join('\n')
    .trim();
}

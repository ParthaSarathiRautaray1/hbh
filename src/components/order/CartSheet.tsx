import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiTrash2 } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { useCart } from '@/providers/CartProvider';
import { computeTotals, formatOrderMessage, money } from '@/lib/order';
import { whatsappHref } from '@/lib/whatsapp';
import { QtyStepper } from '@/components/order/QtyStepper';
import { site } from '@/data/site';

interface CartSheetProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Bottom-sheet checkout: review lines, confirm the table, add a note, then
 * hand the ticket to the restaurant over WhatsApp.
 */
export function CartSheet({ open, onClose }: CartSheetProps) {
  const { lines, table, tableSource, setTable, clear, count } = useCart();
  const [note, setNote] = useState('');
  const [sent, setSent] = useState(false);
  const totals = computeTotals(lines);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Close on Escape, like any modal.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  // An emptied cart has nothing to check out.
  useEffect(() => {
    if (open && count === 0) onClose();
  }, [open, count, onClose]);

  const href = whatsappHref(formatOrderMessage(lines, table, note, totals, tableSource));

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-ink/80"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Your order"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="fixed inset-x-0 bottom-0 z-50 flex max-h-[88vh] flex-col rounded-t-3xl border-t border-white/10 bg-charcoal"
          >
            <header className="flex items-center justify-between border-b border-white/8 px-5 py-4">
              <h2 className="font-display text-xl text-cream">Your Order</h2>
              <button
                onClick={onClose}
                aria-label="Close order summary"
                className="grid h-10 w-10 place-items-center rounded-full glass text-cream"
              >
                <FiX size={20} />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              <ul className="space-y-3">
                {lines.map((l) => (
                  <li key={l.item.id} className="flex items-center gap-3 rounded-2xl glass p-3">
                    <img
                      src={l.item.image}
                      alt=""
                      loading="lazy"
                      className="h-14 w-14 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-cream">{l.item.name}</p>
                      <p className="text-xs text-muted">
                        {money(l.item.price)} each · {money(l.item.price * l.qty)}
                      </p>
                    </div>
                    <QtyStepper id={l.item.id} name={l.item.name} />
                  </li>
                ))}
              </ul>

              {/* Table number — pre-filled from the QR code, editable if the
                  guest opened the menu without scanning. */}
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs uppercase tracking-wide text-muted">Table number</span>
                  <input
                    value={table}
                    onChange={(e) => setTable(e.target.value, 'manual')}
                    inputMode="numeric"
                    placeholder="e.g. 7 — leave blank for takeaway"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-ink px-4 py-3 text-sm text-cream placeholder:text-muted/60 focus:border-gold focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="text-xs uppercase tracking-wide text-muted">Note (optional)</span>
                  <input
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Less spicy, no onion…"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-ink px-4 py-3 text-sm text-cream placeholder:text-muted/60 focus:border-gold focus:outline-none"
                  />
                </label>
              </div>

              {/* Bill */}
              <dl className="mt-5 space-y-2 rounded-2xl glass p-4 text-sm">
                <div className="flex justify-between text-muted">
                  <dt>Subtotal</dt>
                  <dd className="tabular-nums text-cream/90">{money(totals.subtotal)}</dd>
                </div>
                <div className="flex justify-between text-muted">
                  <dt>GST ({Math.round(site.order.gstRate * 100)}%)</dt>
                  <dd className="tabular-nums text-cream/90">{money(totals.gst)}</dd>
                </div>
                <div className="flex justify-between border-t border-white/10 pt-2 font-display text-lg">
                  <dt className="text-cream">Total</dt>
                  <dd className="tabular-nums text-gradient-gold">{money(totals.total)}</dd>
                </div>
              </dl>

              <p className="mt-3 text-center text-xs leading-relaxed text-muted">
                Sending opens WhatsApp with your order. Pay at the counter — this
                bill is an estimate until confirmed by our staff.
              </p>
            </div>

            <footer
              className="flex items-center gap-3 border-t border-white/8 px-5 py-4"
              style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}
            >
              <button
                onClick={clear}
                aria-label="Clear order"
                className="grid h-12 w-12 shrink-0 place-items-center rounded-full glass text-muted transition-colors hover:text-spice"
              >
                <FiTrash2 size={18} />
              </button>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setSent(true)}
                className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] text-sm font-semibold uppercase tracking-wide text-ink transition-transform active:scale-[0.98]"
              >
                <FaWhatsapp size={20} /> Send order · {money(totals.total)}
              </a>
            </footer>

            {/* Once the hand-off happened, offer a clean slate for the next guest. */}
            {sent && (
              <div className="border-t border-white/8 px-5 py-3 text-center">
                <button
                  onClick={() => {
                    clear();
                    setNote('');
                    setSent(false);
                    onClose();
                  }}
                  className="text-xs uppercase tracking-wide text-gold underline-offset-4 hover:underline"
                >
                  Order sent — start a new order
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

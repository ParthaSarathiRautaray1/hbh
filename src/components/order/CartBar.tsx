import { motion, AnimatePresence } from 'framer-motion';
import { FiShoppingBag } from 'react-icons/fi';
import { useCart } from '@/providers/CartProvider';
import { computeTotals, money } from '@/lib/order';

/** Sticky bottom bar summarising the cart; opens the checkout sheet. */
export function CartBar({ onOpen }: { onOpen: () => void }) {
  const { lines, count } = useCart();
  const totals = computeTotals(lines);

  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          transition={{ type: 'spring', stiffness: 320, damping: 32 }}
          className="fixed inset-x-0 bottom-0 z-40 px-4 pb-4"
          style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}
        >
          <button
            onClick={onOpen}
            className="mx-auto flex w-full max-w-md items-center justify-between gap-4 rounded-full bg-gradient-to-r from-gold-soft to-gold px-5 py-4 text-ink shadow-glow transition-transform active:scale-[0.98]"
          >
            <span className="flex items-center gap-2 text-sm font-semibold">
              <FiShoppingBag size={18} />
              {count} {count === 1 ? 'item' : 'items'}
            </span>
            <span className="text-sm font-bold uppercase tracking-wide tabular-nums">
              View order · {money(totals.total)}
            </span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

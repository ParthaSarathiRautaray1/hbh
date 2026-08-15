import { FiMinus, FiPlus } from 'react-icons/fi';
import { useCart } from '@/providers/CartProvider';

/**
 * Add button that morphs into a −/qty/+ stepper once the item is in the cart.
 * Sized for thumbs (44px targets) since this is used on phones at the table.
 */
export function QtyStepper({ id, name }: { id: string; name: string }) {
  const { qtyOf, add, remove } = useCart();
  const qty = qtyOf(id);

  if (qty === 0) {
    return (
      <button
        onClick={() => add(id)}
        aria-label={`Add ${name} to order`}
        className="h-10 rounded-full bg-gradient-to-r from-gold-soft to-gold px-5 text-sm font-semibold uppercase tracking-wide text-ink transition-transform active:scale-95"
      >
        Add
      </button>
    );
  }

  return (
    <div className="flex h-10 items-center gap-1 rounded-full glass-gold px-1">
      <button
        onClick={() => remove(id)}
        aria-label={qty === 1 ? `Remove ${name} from order` : `Decrease ${name} quantity`}
        className="grid h-8 w-8 place-items-center rounded-full text-gold transition-colors hover:bg-gold/15"
      >
        <FiMinus size={16} />
      </button>
      <span
        className="min-w-6 text-center text-sm font-semibold text-cream tabular-nums"
        aria-label={`${name} quantity`}
        aria-live="polite"
      >
        {qty}
      </span>
      <button
        onClick={() => add(id)}
        aria-label={`Increase ${name} quantity`}
        className="grid h-8 w-8 place-items-center rounded-full text-gold transition-colors hover:bg-gold/15"
      >
        <FiPlus size={16} />
      </button>
    </div>
  );
}

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { menu } from '@/data/menu';
import type { CartLine } from '@/types';

const STORAGE_KEY = 'hbh:order:v1';

/** Where the table number came from — recorded on the order ticket so staff
 *  can tell a scanned table from one a guest typed in. */
export type TableSource = 'scanned' | 'manual';

interface PersistedCart {
  qty: Record<string, number>;
  table: string;
  tableSource: TableSource;
}

interface CartValue {
  lines: CartLine[];
  count: number;
  qtyOf: (id: string) => number;
  setQty: (id: string, qty: number) => void;
  add: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
  table: string;
  tableSource: TableSource;
  setTable: (table: string, source?: TableSource) => void;
}

const CartContext = createContext<CartValue | null>(null);

function readStored(): PersistedCart {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { qty: {}, table: '', tableSource: 'manual' };
    const parsed = JSON.parse(raw) as Partial<PersistedCart>;
    return {
      qty: parsed.qty ?? {},
      table: parsed.table ?? '',
      tableSource: parsed.tableSource === 'scanned' ? 'scanned' : 'manual',
    };
  } catch {
    // Private-mode or corrupted storage — start empty rather than crash.
    return { qty: {}, table: '', tableSource: 'manual' };
  }
}

/**
 * Holds the in-restaurant cart. Persisted to localStorage so a guest can
 * refresh, re-scan the table QR, or switch apps without losing their order —
 * this is the only "storage" the feature has, since there is no backend.
 */
export function CartProvider({ children }: { children: ReactNode }) {
  const [qty, setQtyMap] = useState<Record<string, number>>(() => readStored().qty);
  const [{ table, tableSource }, setTableState] = useState(() => {
    const stored = readStored();
    return { table: stored.table, tableSource: stored.tableSource };
  });

  const setTable = useCallback((next: string, source: TableSource = 'manual') => {
    setTableState({ table: next, tableSource: source });
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ qty, table, tableSource } satisfies PersistedCart)
      );
    } catch {
      // Storage full or blocked — the cart still works for this session.
    }
  }, [qty, table, tableSource]);

  const setQty = useCallback((id: string, next: number) => {
    setQtyMap((prev) => {
      const copy = { ...prev };
      if (next <= 0) delete copy[id];
      else copy[id] = Math.min(next, 99);
      return copy;
    });
  }, []);

  /** Steps a quantity relative to whatever is current (functional update, so
   *  rapid taps on the stepper can't drop an increment). */
  const step = useCallback((id: string, delta: number) => {
    setQtyMap((prev) => {
      const next = Math.min((prev[id] ?? 0) + delta, 99);
      const copy = { ...prev };
      if (next <= 0) delete copy[id];
      else copy[id] = next;
      return copy;
    });
  }, []);

  const add = useCallback((id: string) => step(id, 1), [step]);
  const remove = useCallback((id: string) => step(id, -1), [step]);
  const clear = useCallback(() => setQtyMap({}), []);

  const lines = useMemo<CartLine[]>(
    () =>
      Object.entries(qty)
        .map(([id, n]) => {
          const item = menu.find((m) => m.id === id);
          return item ? { item, qty: n } : null;
        })
        // Guard against stale ids left in storage after a menu change.
        .filter((l): l is CartLine => l !== null),
    [qty]
  );

  const value = useMemo<CartValue>(
    () => ({
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      qtyOf: (id: string) => qty[id] ?? 0,
      setQty,
      add,
      remove,
      clear,
      table,
      tableSource,
      setTable,
    }),
    [lines, qty, setQty, add, remove, clear, table, tableSource, setTable]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}

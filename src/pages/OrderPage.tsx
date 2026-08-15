import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiSearch, FiMaximize } from 'react-icons/fi';
import { FaLeaf, FaPepperHot } from 'react-icons/fa';
import { menu, menuCategories } from '@/data/menu';
import { site } from '@/data/site';
import { money } from '@/lib/order';
import { useCart } from '@/providers/CartProvider';
import { QtyStepper } from '@/components/order/QtyStepper';
import { CartBar } from '@/components/order/CartBar';
import { CartSheet } from '@/components/order/CartSheet';
import type { MenuCategory } from '@/types';

type Filter = 'All' | MenuCategory;
const filters: Filter[] = ['All', ...menuCategories];

/**
 * The QR-code destination: `/order?table=7`. A guest browses the live menu,
 * builds an order, and sends it to the restaurant over WhatsApp — no backend.
 */
export default function OrderPage() {
  const [params] = useSearchParams();
  const { setTable, table } = useCart();
  const [active, setActive] = useState<Filter>('All');
  const [query, setQuery] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  // The table number comes from the QR code; remember it for the session.
  // `entry=manual` marks a number the guest typed on the scan page instead.
  const tableParam = params.get('table');
  const entry = params.get('entry');
  useEffect(() => {
    if (tableParam) setTable(tableParam, entry === 'manual' ? 'manual' : 'scanned');
  }, [tableParam, entry, setTable]);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return menu.filter((m) => {
      if (active !== 'All' && m.category !== active) return false;
      if (vegOnly && !m.isVeg) return false;
      if (q && !`${m.name} ${m.description}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [active, query, vegOnly]);

  return (
    <div className="min-h-screen bg-ink pb-32">
      <Helmet>
        <title>{`Order — ${site.name}`}</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-white/8 bg-ink/95 backdrop-blur-md">
        <div className="container-luxe py-4">
          <div className="flex items-center justify-between gap-3">
            <Link
              to="/"
              className="flex items-center gap-2 text-sm text-cream/70 transition-colors hover:text-gold"
            >
              <FiArrowLeft /> <span className="hidden sm:inline">{site.name}</span>
            </Link>
            {table ? (
              <span className="rounded-full glass-gold px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-gold">
                Table {table}
              </span>
            ) : (
              // No table yet — offer the scanner rather than a dead label.
              <Link
                to="/scan"
                className="flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs uppercase tracking-wide text-muted transition-colors hover:text-gold"
              >
                <FiMaximize size={13} /> Scan table QR
              </Link>
            )}
          </div>

          <h1 className="mt-3 font-display text-2xl text-cream sm:text-3xl">
            Order at the <span className="text-gradient-gold">Table</span>
          </h1>

          {/* Search + veg filter */}
          <div className="mt-3 flex gap-2">
            <div className="relative flex-1">
              <FiSearch className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search dishes…"
                aria-label="Search dishes"
                className="w-full rounded-full border border-white/10 bg-charcoal py-2.5 pl-10 pr-4 text-sm text-cream placeholder:text-muted/70 focus:border-gold focus:outline-none"
              />
            </div>
            <button
              onClick={() => setVegOnly((v) => !v)}
              aria-pressed={vegOnly}
              className={`flex shrink-0 items-center gap-2 rounded-full border px-4 text-xs font-semibold uppercase tracking-wide transition-colors ${
                vegOnly
                  ? 'border-green-500 bg-green-500/15 text-green-400'
                  : 'border-white/10 text-muted'
              }`}
            >
              <FaLeaf size={12} /> Veg
            </button>
          </div>

          {/* Category chips */}
          <div className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                aria-pressed={active === f}
                className={`shrink-0 rounded-full px-4 py-2 text-sm transition-colors ${
                  active === f
                    ? 'bg-gradient-to-r from-gold-soft to-gold font-semibold text-ink'
                    : 'glass text-cream/70'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Items */}
      <main className="container-luxe pt-5">
        {items.length === 0 ? (
          <p className="py-16 text-center text-sm text-muted">
            Nothing matches that search. Try another dish or category.
          </p>
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <motion.li
                key={item.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="flex gap-3 rounded-2xl glass p-3"
              >
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <span
                    className={`absolute left-1.5 top-1.5 grid h-4 w-4 place-items-center rounded-sm border bg-ink/70 ${
                      item.isVeg ? 'border-green-500 text-green-500' : 'border-spice text-spice'
                    }`}
                    aria-label={item.isVeg ? 'Vegetarian' : 'Non-vegetarian'}
                  >
                    {item.isVeg ? (
                      <FaLeaf size={8} />
                    ) : (
                      <span className="h-1.5 w-1.5 rounded-full bg-spice" />
                    )}
                  </span>
                </div>

                <div className="flex min-w-0 flex-1 flex-col">
                  <h2 className="font-display text-base leading-tight text-cream">{item.name}</h2>
                  <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-muted">
                    {item.description}
                  </p>
                  <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                    <span className="flex items-center gap-2">
                      <span className="font-display text-base text-gradient-gold">
                        {money(item.price)}
                      </span>
                      {!!item.spiceLevel && (
                        <span
                          className="flex gap-0.5 text-spice"
                          aria-label={`Spice level ${item.spiceLevel} of 3`}
                        >
                          {Array.from({ length: item.spiceLevel }).map((_, i) => (
                            <FaPepperHot key={i} size={10} />
                          ))}
                        </span>
                      )}
                    </span>
                    <QtyStepper id={item.id} name={item.name} />
                  </div>
                </div>
              </motion.li>
            ))}
          </ul>
        )}
      </main>

      <CartBar onOpen={() => setSheetOpen(true)} />
      <CartSheet open={sheetOpen} onClose={() => setSheetOpen(false)} />
    </div>
  );
}

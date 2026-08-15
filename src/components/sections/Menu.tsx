import { useMemo, useState } from 'react';
import { AnimatePresence, motion, LayoutGroup } from 'framer-motion';
import { FaLeaf, FaPepperHot } from 'react-icons/fa';
import { FiShoppingBag } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { menu, menuCategories } from '@/data/menu';
import type { MenuCategory } from '@/types';

type Filter = 'All' | MenuCategory;
const filters: Filter[] = ['All', ...menuCategories];

function SpiceMeter({ level = 0 }: { level?: number }) {
  if (!level) return null;
  return (
    <span className="flex items-center gap-0.5 text-spice" aria-label={`Spice level ${level} of 3`}>
      {Array.from({ length: level }).map((_, i) => (
        <FaPepperHot key={i} size={11} />
      ))}
    </span>
  );
}

export function Menu() {
  const [active, setActive] = useState<Filter>('All');

  const items = useMemo(
    () => (active === 'All' ? menu : menu.filter((m) => m.category === active)),
    [active]
  );

  return (
    <section id="menu" className="relative py-24 md:py-32">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Our Menu"
          title="A Royal Feast Awaits"
          description="Explore our full spread — filter by category to find your next favourite."
        />

        {/* Dining in? The same menu, orderable — this is where the table QR
            codes land. */}
        <div className="mt-8 flex justify-center">
          <Link
            to="/scan"
            className="inline-flex items-center gap-2 rounded-full glass-gold px-6 py-3 text-sm font-semibold uppercase tracking-wide text-gold transition-colors hover:bg-[rgba(212,175,55,0.12)]"
          >
            <FiShoppingBag size={16} /> Scan table QR to order
          </Link>
        </div>

        {/* Filter chips */}
        <div className="mt-12 flex flex-wrap justify-center gap-3" role="tablist" aria-label="Menu categories">
          <LayoutGroup>
            {filters.map((f) => {
              const isActive = active === f;
              return (
                <button
                  key={f}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(f)}
                  className={`relative rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                    isActive ? 'text-ink' : 'text-cream/70 hover:text-cream'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="menu-pill"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-gold-soft to-gold"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{f}</span>
                </button>
              );
            })}
          </LayoutGroup>
        </div>

        {/* Items grid */}
        <motion.div layout className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="group flex gap-4 overflow-hidden rounded-2xl glass p-3 transition-colors hover:border-gold/30"
              >
                <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    width={224}
                    height={224}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <span
                    className={`absolute left-2 top-2 grid h-5 w-5 place-items-center rounded-sm border bg-ink/70 ${
                      item.isVeg ? 'border-green-500 text-green-500' : 'border-spice text-spice'
                    }`}
                    aria-label={item.isVeg ? 'Vegetarian' : 'Non-vegetarian'}
                  >
                    {item.isVeg ? <FaLeaf size={9} /> : <span className="h-2 w-2 rounded-full bg-spice" />}
                  </span>
                </div>

                <div className="flex flex-1 flex-col py-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-lg leading-tight text-cream">{item.name}</h3>
                    <span className="shrink-0 font-display text-lg text-gradient-gold">₹{item.price}</span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">{item.description}</p>
                  <div className="mt-auto flex items-center gap-3 pt-2">
                    <SpiceMeter level={item.spiceLevel} />
                    {item.tags?.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-gold/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-gold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

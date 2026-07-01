import { FiClock } from 'react-icons/fi';
import { Reveal } from '@/components/ui/Reveal';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { todaysSpecial } from '@/data/menu';

export function TodaysSpecial() {
  const saving = todaysSpecial.originalPrice - todaysSpecial.price;

  return (
    <section className="relative py-12 md:py-20">
      <div className="container-luxe">
        <div className="relative overflow-hidden rounded-luxe border border-gold/20 bg-gradient-to-br from-coal to-charcoal">
          {/* Glow accents */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold/15 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-spice/15 blur-[100px]" />

          <div className="grid items-center gap-8 lg:grid-cols-2">
            {/* Image */}
            <div className="relative h-64 overflow-hidden lg:h-full lg:min-h-[420px]">
              <img
                src={todaysSpecial.image}
                alt={todaysSpecial.name}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-charcoal lg:bg-gradient-to-l" />
              <span className="absolute left-5 top-5 animate-pulse rounded-full bg-spice px-3 py-1 text-xs font-bold uppercase tracking-wider text-cream">
                Limited · Today Only
              </span>
            </div>

            {/* Copy */}
            <div className="relative p-8 md:p-12">
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
                  Today’s Special
                </span>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="mt-3 font-display text-4xl text-cream md:text-5xl">
                  {todaysSpecial.name}
                </h2>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
                  {todaysSpecial.description}
                </p>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="mt-6 flex items-center gap-4">
                  <span className="font-display text-4xl text-gradient-gold">₹{todaysSpecial.price}</span>
                  <span className="text-xl text-muted line-through">₹{todaysSpecial.originalPrice}</span>
                  <span className="rounded-full bg-green-500/15 px-3 py-1 text-sm font-semibold text-green-400">
                    Save ₹{saving}
                  </span>
                </div>
              </Reveal>

              <Reveal delay={0.25}>
                <div className="mt-6 flex flex-wrap items-center gap-5">
                  <MagneticButton href="#contact" variant="primary">
                    Order Now
                  </MagneticButton>
                  <span className="flex items-center gap-2 text-sm text-muted">
                    <FiClock className="text-gold" /> {todaysSpecial.available}
                  </span>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

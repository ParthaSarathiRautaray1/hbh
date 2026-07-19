import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { signatureDishes } from '@/data/menu';

export function SignatureDishes() {
  return (
    <section className="relative py-24 md:py-32">
      {/* Ambient backdrop accent */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-spice/10 blur-[120px]" />

      <div className="container-luxe relative">
        <SectionHeading
          eyebrow="Signature Dishes"
          title="The Dishes We're Famous For"
          description="Hand-picked favourites that define the Vicky&rsquo;s Restaurant experience."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {signatureDishes.map((dish, i) => (
            <motion.article
              key={dish.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="group relative overflow-hidden rounded-luxe border border-white/10"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-7">
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
                  {dish.tagline}
                </span>
                <h3 className="mt-2 font-display text-2xl text-cream">{dish.name}</h3>
                <p className="mt-2 max-h-0 overflow-hidden text-sm leading-relaxed text-cream/70 opacity-0 transition-all duration-500 group-hover:max-h-32 group-hover:opacity-100">
                  {dish.description}
                </p>
                <p className="mt-4 font-display text-xl text-gradient-gold">₹{dish.price}</p>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <MagneticButton href="#menu" variant="ghost">
            View Full Menu
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}

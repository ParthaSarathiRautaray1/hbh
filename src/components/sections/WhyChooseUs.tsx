import { motion } from 'framer-motion';
import {
  GiCookingPot,
  GiHotSpices,
  GiRiceCooker,
  GiCrown,
  GiHerbsBundle,
  GiPartyPopper,
} from 'react-icons/gi';
import type { IconType } from 'react-icons';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { whyChooseUs } from '@/data/site';

/**
 * Explicit icon registry. We import each icon by name (instead of the whole
 * `react-icons/gi` namespace) so the bundler tree-shakes the thousands of
 * unused icons — keeping the bundle small.
 */
const iconRegistry: Record<string, IconType> = {
  GiCookingPot,
  GiHotSpices,
  GiRiceCooker,
  GiCrown,
  GiHerbsBundle,
  GiPartyPopper,
};

const getIcon = (name: string): IconType => iconRegistry[name] ?? GiCookingPot;

export function WhyChooseUs() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Crafted Without Compromise"
          description="Six reasons our guests keep coming back, generation after generation."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((feature, i) => {
            const Icon = getIcon(feature.icon);
            return (
              <motion.article
                key={feature.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-luxe glass p-8 transition-colors hover:border-gold/30"
              >
                {/* Hover glow */}
                <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

                <span className="mb-5 inline-grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-gold/20 to-transparent text-gold ring-1 ring-gold/30">
                  <Icon size={28} />
                </span>
                <h3 className="text-xl text-cream">{feature.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{feature.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

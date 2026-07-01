import { lazy, Suspense, useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { site } from '@/data/site';
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery';

// Code-split the 3D reveal so it never blocks first paint.
const FoodBoxScene = lazy(() => import('@/components/three/FoodBoxScene'));

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  // Mouse/scroll parallax on the imagery.
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  // Fires once as the section scrolls into view — the cue for the chef to lift the lid.
  const opened = useInView(ref, { once: true, margin: '-15% 0px -15% 0px' });

  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="container-luxe">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* 3D reveal: the chef lifts the crate lid and the ingredients spring out */}
          <div ref={ref} className="relative">
            <motion.div
              style={{ y }}
              className="relative h-[460px] w-full overflow-hidden rounded-luxe bg-ink md:h-[560px]"
            >
              <Suspense fallback={<div className="h-full w-full bg-gradient-to-b from-charcoal to-ink" />}>
                <FoodBoxScene opened={opened} reducedMotion={reduce} />
              </Suspense>
            </motion.div>

            {/* Floating owner card */}
            <Reveal delay={0.2}>
              <div className="absolute -bottom-8 left-4 right-4 flex items-center gap-4 rounded-2xl glass p-5 md:left-8 md:right-auto md:max-w-xs">
                <img
                  src={site.owner.avatar}
                  alt={site.owner.name}
                  loading="lazy"
                  className="h-16 w-16 rounded-full object-cover ring-2 ring-gold/50"
                />
                <div>
                  <p className="font-display text-lg text-cream">{site.owner.name}</p>
                  <p className="text-xs uppercase tracking-wider text-gold">{site.owner.title}</p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Story */}
          <div>
            <SectionHeading
              align="left"
              eyebrow="Our Story"
              title="A Legacy Cooked in Tradition"
            />
            <div className="mt-6 space-y-5 text-base leading-relaxed text-muted">
              <Reveal>
                <p>
                  It began in 1994 with a single coal-fired handi and a recipe handed down from the
                  royal kitchens of the Nizams. Three decades later, Hyderabadi Biryani House remains
                  devoted to one belief: that great biryani cannot be rushed.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  Every pot is layered by hand, sealed with dough, and slow-cooked over embers —
                  the authentic <em className="text-cream not-italic">dum</em> method. From our 21-spice
                  blend ground each dawn to two-year-aged basmati, nothing is left to chance.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <blockquote className="border-l-2 border-gold pl-5 font-display text-xl italic text-cream/90">
                  “We don’t just serve biryani. We serve the soul of Hyderabad.”
                  <footer className="mt-2 text-sm not-italic text-gold">— {site.owner.name}</footer>
                </blockquote>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

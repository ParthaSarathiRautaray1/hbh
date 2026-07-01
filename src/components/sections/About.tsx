import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { site } from '@/data/site';

const aboutImg =
  'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80';

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  // Mouse/scroll parallax on the imagery.
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="container-luxe">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* Imagery with parallax + owner card */}
          <div ref={ref} className="relative">
            <div className="overflow-hidden rounded-luxe">
              <motion.img
                src={aboutImg}
                alt="Chef plating a royal Hyderabadi biryani"
                style={{ y }}
                loading="lazy"
                className="h-[460px] w-full scale-110 object-cover md:h-[560px]"
              />
            </div>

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

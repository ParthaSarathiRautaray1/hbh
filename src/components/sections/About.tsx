import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { site } from '@/data/site';
import { ChefBoxReveal } from './ChefBoxReveal';

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24 md:py-32">
      <div className="container-luxe">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* Animated chef-box reveal: dishes tumble out and settle in place. */}
          <div className="order-last lg:order-first">
            <ChefBoxReveal />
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

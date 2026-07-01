import { Counter } from '@/components/ui/Counter';
import { Reveal } from '@/components/ui/Reveal';
import { stats } from '@/data/content';

export function Stats() {
  return (
    <section className="relative border-y border-white/10 bg-charcoal py-20">
      <div className="container-luxe">
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.id} delay={i * 0.1} className="text-center">
              <p className="font-display text-5xl text-gradient-gold md:text-6xl">
                <Counter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </p>
              <p className="mt-3 text-sm uppercase tracking-[0.2em] text-muted">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

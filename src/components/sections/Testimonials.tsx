import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectCoverflow } from 'swiper/modules';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { testimonials } from '@/data/content';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1 text-gold" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <FaStar key={i} size={14} className={i < rating ? 'opacity-100' : 'opacity-25'} />
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="reviews" className="relative overflow-hidden py-24 md:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/5 blur-[140px]" />

      <div className="container-luxe relative">
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved by Thousands"
          description="Don’t take our word for it — hear from the guests who keep coming back."
        />
      </div>

      <div className="mt-16">
        <Swiper
          modules={[Autoplay, Pagination, EffectCoverflow]}
          effect="coverflow"
          grabCursor
          centeredSlides
          loop
          slidesPerView="auto"
          spaceBetween={24}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          coverflowEffect={{ rotate: 0, stretch: 0, depth: 120, modifier: 2.2, slideShadows: false }}
          className="!px-6 !pb-14"
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.id} className="!w-[330px] sm:!w-[420px]">
              <figure className="flex h-full flex-col rounded-luxe glass p-8">
                <FaQuoteLeft className="text-3xl text-gold/40" />
                <blockquote className="mt-5 flex-1 font-display text-xl leading-relaxed text-cream/90">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-7 flex items-center gap-4 border-t border-white/10 pt-5">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    loading="lazy"
                    className="h-12 w-12 rounded-full object-cover ring-2 ring-gold/40"
                  />
                  <div className="flex-1">
                    <p className="font-semibold text-cream">{t.name}</p>
                    <p className="text-xs text-muted">{t.role}</p>
                  </div>
                  <Stars rating={t.rating} />
                </figcaption>
              </figure>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <style>{`
        .swiper-pagination-bullet { background: var(--color-muted); opacity: 0.4; }
        .swiper-pagination-bullet-active { background: var(--color-gold); opacity: 1; width: 22px; border-radius: 9999px; }
      `}</style>
    </section>
  );
}

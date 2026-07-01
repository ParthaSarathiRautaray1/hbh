import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiPlay } from 'react-icons/fi';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { gallery } from '@/data/content';
import type { GalleryItem } from '@/types';

const spanClasses: Record<NonNullable<GalleryItem['span']>, string> = {
  tall: 'row-span-2',
  wide: 'sm:col-span-2',
  normal: '',
};

export function Gallery() {
  const [active, setActive] = useState<GalleryItem | null>(null);

  return (
    <section id="gallery" className="relative py-24 md:py-32">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Gallery"
          title="A Feast for the Eyes"
          description="Step inside our world of flavour, fire, and fine dining."
        />

        <div className="mt-16 grid auto-rows-[200px] grid-cols-2 gap-4 md:grid-cols-4">
          {gallery.map((item, i) => (
            <motion.button
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-5%' }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              onClick={() => setActive(item)}
              className={`group relative overflow-hidden rounded-2xl ${spanClasses[item.span ?? 'normal']}`}
              aria-label={`Open ${item.alt}`}
            >
              <img
                src={item.type === 'video' ? item.poster : item.src}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1.1s] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-ink/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              {item.type === 'video' && (
                <span className="absolute inset-0 grid place-items-center">
                  <span className="grid h-14 w-14 place-items-center rounded-full glass-gold text-gold transition-transform group-hover:scale-110">
                    <FiPlay size={22} />
                  </span>
                </span>
              )}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[90] grid place-items-center bg-ink/90 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={active.alt}
          >
            <button
              className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full glass text-cream hover:text-gold"
              onClick={() => setActive(null)}
              aria-label="Close"
            >
              <FiX size={24} />
            </button>
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] w-full max-w-4xl overflow-hidden rounded-luxe"
            >
              {active.type === 'video' ? (
                <video src={active.src} poster={active.poster} controls autoPlay className="h-full w-full" />
              ) : (
                <img src={active.src} alt={active.alt} className="h-full w-full object-contain" />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowDown } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { site } from '@/data/site';
import { whatsappHref, whatsappMessages } from '@/lib/whatsapp';
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery';

// The 3D scene is heavy — code-split it so the rest of the page paints first.
const BiryaniScene = lazy(() => import('@/components/three/BiryaniScene'));

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: 0.6 + i * 0.12, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export function Hero() {
  const reduce = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);

  // Only run the WebGL render loop while the hero is on screen — freeing the
  // GPU/main thread (and eliminating scroll jank) once the user scrolls past.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '100px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="home" className="relative h-screen min-h-[640px] w-full overflow-hidden">
      {/* WebGL background */}
      <div className="absolute inset-0">
        <Suspense fallback={<div className="h-full w-full bg-ink" />}>
          <BiryaniScene reducedMotion={reduce} active={inView} />
        </Suspense>
      </div>

      {/* Readability gradient over the canvas */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/40 via-transparent to-ink" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-transparent" />

      {/* Hero content */}
      <div className="container-luxe relative z-10 flex h-full flex-col justify-center">
        <motion.span
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mb-5 inline-flex w-fit items-center gap-2 rounded-full glass-gold-blur px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-gold"
        >
          ★ {site.tagline}
        </motion.span>

        <h1 className="max-w-3xl font-display text-5xl leading-[1.05] text-cream sm:text-6xl md:text-7xl lg:text-8xl">
          <motion.span custom={1} variants={fadeUp} initial="hidden" animate="visible" className="block">
            The Royal Taste
          </motion.span>
          <motion.span custom={2} variants={fadeUp} initial="hidden" animate="visible" className="block">
            of <span className="text-gradient-gold">Hyderabad</span>
          </motion.span>
        </h1>

        <motion.p
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-6 max-w-xl text-base leading-relaxed text-cream/75 md:text-lg"
        >
          Slow-cooked dum biryani, royal Nizami kebabs, and a 30-year legacy of flavour —
          served in an immersive fine-dining experience.
        </motion.p>

        <motion.div
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-9 flex flex-wrap gap-4"
        >
          <MagneticButton href="#menu" variant="primary">
            Explore Menu
          </MagneticButton>
          <MagneticButton
            href={whatsappHref(whatsappMessages.order)}
            target="_blank"
            variant="ghost"
            className="!text-[#25D366] !border-[#25D366]/40 hover:!bg-[rgba(37,211,102,0.12)]"
          >
            <FaWhatsapp size={18} /> Order on WhatsApp
          </MagneticButton>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-cream/60"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <FiArrowDown />
        </motion.span>
      </motion.a>
    </section>
  );
}

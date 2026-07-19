import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type Variants,
} from 'framer-motion';
import { GiChefToque } from 'react-icons/gi';
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery';
import { site } from '@/data/site';

/**
 * Creative "3D" About visual: a chef's tiffin box whose lid springs open on
 * scroll-in, then the dishes tumble out one by one and settle into a scattered
 * arrangement around it — each dish keeps a gentle infinite float, and the
 * whole scene tilts subtly toward the cursor for a parallax depth effect.
 *
 * Everything is transform-only (GPU-composited) and honours reduced-motion.
 */

interface Dish {
  src: string;
  label: string;
  /** Final resting offset from the box centre, in design pixels. */
  x: number;
  y: number;
  rotate: number;
  size: number;
  /** Parallax depth multiplier (larger = moves more with the cursor). */
  depth: number;
}

const u = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=240&h=240&q=80`;

const dishes: Dish[] = [
  { src: u('photo-1563379091339-03b21ab4a4f8'), label: 'Mutton Dum Biryani', x: -150, y: -110, rotate: -10, size: 118, depth: 1.4 },
  { src: u('photo-1599487488170-d11ec9c172f0'), label: 'Malai Kebab', x: 150, y: -80, rotate: 9, size: 100, depth: 1.9 },
  { src: u('photo-1546833999-b9f581a1996d'), label: 'Haleem', x: -168, y: 78, rotate: 8, size: 92, depth: 1.6 },
  { src: u('photo-1551024601-bec78aea704b'), label: 'Qubani Meetha', x: 165, y: 96, rotate: -8, size: 96, depth: 2.1 },
  { src: u('photo-1571934811356-5cc061b6821f'), label: 'Irani Chai', x: 8, y: 168, rotate: 6, size: 84, depth: 1.2 },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { delayChildren: 0.35, staggerChildren: 0.16 } },
};

const lidVariants: Variants = {
  hidden: { rotateX: 0 },
  visible: {
    // Hinged at its bottom edge (see transformOrigin), the lid stands up and
    // leans back ~58° — so the printed "HBH" face stays turned toward the
    // viewer and clearly readable instead of foreshortening into a flat strip.
    rotateX: -58,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

// Dishes start hidden inside the box centre, then spring out to their slot.
const dishVariants: Variants = {
  hidden: { x: 0, y: 0, scale: 0.2, opacity: 0, rotate: 0 },
  visible: (d: Dish) => ({
    x: d.x,
    y: d.y,
    scale: 1,
    opacity: 1,
    rotate: d.rotate,
    transition: { type: 'spring', stiffness: 120, damping: 12, mass: 0.7 },
  }),
};

export function ChefBoxReveal() {
  const reduce = usePrefersReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);

  // Cursor-driven tilt (parallax). Springs give it weight.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 120, damping: 18 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 120, damping: 18 });

  const handlePointer = (e: React.PointerEvent) => {
    if (reduce || !wrapRef.current) return;
    const r = wrapRef.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const resetPointer = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div
      ref={wrapRef}
      onPointerMove={handlePointer}
      onPointerLeave={resetPointer}
      className="relative mx-auto flex h-[460px] w-full max-w-[420px] items-center justify-center"
      style={{ perspective: 1100 }}
    >
      {/* Ambient glow behind the scene */}
      <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-gold/15 blur-[90px]" />

      {/* Tilting stage. On very small screens it scales down so the flung-out
          dishes never overflow the column. */}
      <motion.div
        style={reduce ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative scale-[0.72] sm:scale-90 lg:scale-100"
        variants={containerVariants}
        initial={reduce ? 'visible' : 'hidden'}
        whileInView="visible"
        viewport={{ once: true, margin: '-15%' }}
      >
        {/* ---- The box ---- */}
        <div className="relative" style={{ transformStyle: 'preserve-3d' }}>
          {/* Lid. Centring lives on this static wrapper so Framer's animated
              transform (which it writes to `transform`) doesn't clobber it. */}
          <div
            className="absolute -top-16 left-1/2 -translate-x-1/2"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Hinged at the bottom edge (where it meets the box), so it opens
                upward and back like a real box lid. */}
            <motion.div
              variants={lidVariants}
              style={{ transformOrigin: 'center bottom', transformStyle: 'preserve-3d' }}
              className="flex h-16 w-44 flex-col items-center justify-center gap-1.5 rounded-xl border border-gold/40 bg-gradient-to-b from-coal to-charcoal shadow-lg"
            >
              <span className="text-base font-bold uppercase tracking-[0.4em] text-gold">
                VICKY
              </span>
              <span className="h-px w-12 bg-gold/40" />
            </motion.div>
          </div>

          {/* Box body */}
          <div className="relative grid h-28 w-40 place-items-center overflow-hidden rounded-xl border border-gold/40 bg-gradient-to-br from-charcoal to-ink shadow-2xl">
            <div className="absolute inset-x-3 top-2 h-px bg-gold/20" />
            <GiChefToque className="text-4xl text-gold" />
            <span className="mt-1 text-[10px] uppercase tracking-[0.25em] text-muted">
              Chef’s Box
            </span>
            {/* Inner glow spilling from the open box */}
            <div className="pointer-events-none absolute -top-2 left-1/2 h-10 w-32 -translate-x-1/2 rounded-full bg-gold/25 blur-xl" />
          </div>
        </div>

        {/* ---- Dishes flung out of the box ---- */}
        {dishes.map((dish, i) => (
          <motion.div
            key={dish.label}
            custom={dish}
            variants={dishVariants}
            style={reduce ? undefined : { z: dish.depth * 30 }}
            className="absolute left-1/2 top-1/2"
          >
            <div
              style={{ width: dish.size, height: dish.size, marginLeft: -dish.size / 2, marginTop: -dish.size / 2 }}
            >
              {/* Inner element carries the perpetual float so it composes with
                  the entrance transform on the parent. */}
              <motion.div
                animate={reduce ? undefined : { y: [0, -9, 0] }}
                transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
                className="group h-full w-full"
              >
                <img
                  src={dish.src}
                  alt={dish.label}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full rounded-full object-cover shadow-xl ring-2 ring-gold/40"
                />
                <span className="pointer-events-none absolute inset-x-0 -bottom-6 text-center text-[10px] font-medium text-cream/70 opacity-0 transition-opacity group-hover:opacity-100">
                  {dish.label}
                </span>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Owner / chef chip — sits below the dishes so nothing overlaps it. */}
      <div className="absolute -bottom-8 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3 rounded-full glass px-4 py-2">
        <img
          src={site.owner.avatar}
          alt={site.owner.name}
          loading="lazy"
          decoding="async"
          className="h-9 w-9 rounded-full object-cover ring-2 ring-gold/50"
        />
        <div className="pr-1">
          <p className="text-xs font-semibold text-cream">{site.owner.name}</p>
          <p className="text-[10px] uppercase tracking-wider text-gold">{site.owner.title}</p>
        </div>
      </div>
    </div>
  );
}

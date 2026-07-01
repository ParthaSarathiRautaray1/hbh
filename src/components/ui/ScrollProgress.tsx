import { motion, useScroll, useSpring } from 'framer-motion';

/** A thin gold bar fixed to the top of the viewport tracking scroll progress. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-gold-deep via-gold to-gold-soft"
      aria-hidden
    />
  );
}

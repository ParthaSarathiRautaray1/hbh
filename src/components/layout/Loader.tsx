import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { site } from '@/data/site';

/**
 * Branded loading screen with an animated count and a curtain reveal. It
 * stays on screen for a short minimum so the brand registers, then lifts
 * to reveal the hero. Calls `onComplete` when finished.
 */
export function Loader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 1900;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      setProgress(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setDone(true), 250);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center gap-6 px-6 text-center"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.4em] text-gold">
              {site.tagline}
            </span>
            <h1 className="text-4xl text-cream md:text-6xl">
              Vicky&rsquo;s <span className="text-gradient-gold">Restaurant</span>
            </h1>

            <div className="mt-4 h-px w-56 overflow-hidden bg-white/10">
              <motion.div
                className="h-full bg-gradient-to-r from-gold-deep to-gold-soft"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="font-display text-2xl text-muted tabular-nums">{progress}%</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

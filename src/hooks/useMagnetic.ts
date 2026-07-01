import { useRef, useCallback } from 'react';
import { usePrefersReducedMotion } from './useMediaQuery';

interface MagneticOptions {
  /** How far the element travels toward the cursor (0–1). */
  strength?: number;
}

/**
 * Magnetic hover effect: the element subtly follows the cursor while hovered
 * and springs back on leave. Returns a ref and the handlers to spread onto a
 * DOM element. Disabled when the user prefers reduced motion.
 */
export function useMagnetic<T extends HTMLElement>({ strength = 0.4 }: MagneticOptions = {}) {
  const ref = useRef<T>(null);
  const reduce = usePrefersReducedMotion();

  const onMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (reduce || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const x = e.clientX - (rect.left + rect.width / 2);
      const y = e.clientY - (rect.top + rect.height / 2);
      ref.current.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
    },
    [reduce, strength]
  );

  const onMouseLeave = useCallback(() => {
    if (ref.current) ref.current.style.transform = 'translate(0px, 0px)';
  }, []);

  return { ref, onMouseMove, onMouseLeave };
}

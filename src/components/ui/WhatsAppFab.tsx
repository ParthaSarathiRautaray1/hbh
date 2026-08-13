import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { whatsappHref, whatsappMessages } from '@/lib/whatsapp';
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery';

/**
 * Floating WhatsApp call-to-action. Stays out of the way over the hero and
 * fades in once the guest starts scrolling, so it never competes with the
 * hero's own buttons.
 */
export function WhatsAppFab() {
  const reduce = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={whatsappHref(whatsappMessages.order)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Order on WhatsApp"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="group fixed bottom-6 right-6 z-30 flex items-center gap-3 rounded-full bg-[#25D366] py-3 pl-3 pr-3 text-ink shadow-[0_10px_35px_-8px_rgba(37,211,102,0.6)] transition-all duration-300 hover:pr-5 md:bottom-8 md:right-8"
        >
          {/* Pulse halo — purely decorative, skipped for reduced motion. */}
          {!reduce && (
            <span className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30" />
          )}

          <span className="relative grid h-9 w-9 place-items-center">
            <FaWhatsapp size={26} />
          </span>
          <span className="relative max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold tracking-wide transition-all duration-300 group-hover:max-w-[10rem] md:group-hover:max-w-[10rem]">
            Order on WhatsApp
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}

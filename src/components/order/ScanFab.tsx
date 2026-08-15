import { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMaximize, FiX } from 'react-icons/fi';
import { QrViewfinder } from '@/components/order/QrViewfinder';

/**
 * Floating "scan to order" button. Tapping it opens the camera immediately in
 * a full-screen sheet — the tap doubles as the user gesture browsers want
 * before granting camera access — and a successful scan lands on the menu.
 */
export function ScanFab() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleTable = useCallback(
    (table: string) => {
      setOpen(false);
      navigate(table ? `/order?table=${encodeURIComponent(table)}` : '/order');
    },
    [navigate]
  );

  return (
    <>
      <motion.button
        onClick={() => setOpen(true)}
        aria-label="Scan table QR code to order"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="group fixed bottom-24 right-6 z-30 flex items-center gap-3 rounded-full bg-gradient-to-r from-gold-soft to-gold py-3 pl-3 pr-3 text-ink shadow-glow transition-all duration-300 hover:pr-5 md:bottom-28 md:right-8"
      >
        <span className="grid h-9 w-9 place-items-center">
          <FiMaximize size={22} />
        </span>
        <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold tracking-wide transition-all duration-300 group-hover:max-w-[9rem]">
          Scan to order
        </span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Scan table QR code"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex flex-col bg-ink/95 backdrop-blur-md"
          >
            <header className="container-luxe flex items-center justify-between py-4">
              <h2 className="font-display text-lg text-cream">Scan your table code</h2>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close scanner"
                className="grid h-11 w-11 place-items-center rounded-full glass text-cream"
              >
                <FiX size={20} />
              </button>
            </header>

            <div className="container-luxe max-w-md">
              {/* `active` is tied to the sheet, so closing it releases the camera. */}
              <QrViewfinder onTable={handleTable} active={open} />
              <p className="mt-4 text-center text-sm leading-relaxed text-muted">
                Point the camera at the QR code on your table.
              </p>
              <button
                onClick={() => handleTable('')}
                className="mx-auto mt-4 block text-xs uppercase tracking-wide text-gold underline-offset-4 hover:underline"
              >
                Skip — order takeaway
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

import { useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import { FiCamera, FiAlertCircle } from 'react-icons/fi';
import { useQrScanner, type ScannerStatus } from '@/hooks/useQrScanner';
import { parseTableCode } from '@/lib/tableCode';

const messages: Record<Exclude<ScannerStatus, 'starting' | 'scanning'>, string> = {
  denied:
    'Camera access was blocked. Allow camera for this site in your browser settings, or enter your table number below.',
  unsupported:
    'This browser can’t open the camera here (it needs a secure HTTPS page). Enter your table number below instead.',
  'no-camera': 'No camera found on this device. Enter your table number below.',
  error: 'The camera could not be started. Try again, or enter your table number below.',
};

interface QrViewfinderProps {
  /** Called with the table number ('' = takeaway) once a valid code is read. */
  onTable: (table: string) => void;
  /** Set false to release the camera (e.g. while the overlay is closed). */
  active?: boolean;
  className?: string;
}

/**
 * Live camera viewfinder that reads our table codes. Shared by the `/scan`
 * page and the floating scan button, so both behave identically.
 */
export function QrViewfinder({ onTable, active = true, className = '' }: QrViewfinderProps) {
  const [rejected, setRejected] = useState(false);

  const handleScan = useCallback(
    (value: string) => {
      const table = parseTableCode(value);
      if (table === null) {
        // Someone else's QR code — say so and keep the camera running.
        setRejected(true);
        return;
      }
      navigator.vibrate?.(60);
      onTable(table);
    },
    [onTable]
  );

  const { videoRef, status, retry } = useQrScanner(handleScan, active);
  const live = status === 'starting' || status === 'scanning';

  return (
    <div className={className}>
      <div className="relative aspect-square overflow-hidden rounded-3xl border border-white/10 bg-charcoal">
        <video
          ref={videoRef}
          muted
          playsInline
          className={`h-full w-full object-cover ${live ? '' : 'hidden'}`}
        />

        {live && (
          <>
            {/* Framing bracket + sweeping scan line */}
            <div className="pointer-events-none absolute inset-8 rounded-2xl border-2 border-gold/70" />
            <motion.div
              aria-hidden
              animate={{ top: ['2rem', 'calc(100% - 2rem)', '2rem'] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-x-8 h-0.5 bg-gold shadow-glow"
            />
            {status === 'starting' && (
              <div className="absolute inset-0 grid place-items-center bg-ink/70 text-sm text-muted">
                Starting camera…
              </div>
            )}
          </>
        )}

        {!live && (
          <div className="absolute inset-0 grid place-items-center px-6 text-center">
            <div>
              <FiCamera className="mx-auto text-muted" size={34} />
              <p className="mt-3 text-sm leading-relaxed text-muted">{messages[status]}</p>
              {status !== 'unsupported' && status !== 'no-camera' && (
                <button
                  onClick={retry}
                  className="mt-4 rounded-full glass-gold px-5 py-2.5 text-xs font-semibold uppercase tracking-wide text-gold"
                >
                  Try again
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {rejected && live && (
        <p className="mt-3 flex items-start gap-2 rounded-xl border border-spice/30 bg-spice/10 p-3 text-xs leading-relaxed text-cream/80">
          <FiAlertCircle className="mt-0.5 shrink-0 text-spice" />
          That code isn’t one of our table codes. Try the QR on your table, or enter the number
          below.
        </p>
      )}
    </div>
  );
}

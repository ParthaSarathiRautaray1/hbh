import { useCallback, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiCamera, FiAlertCircle } from 'react-icons/fi';
import { useQrScanner, type ScannerStatus } from '@/hooks/useQrScanner';
import { parseTableCode } from '@/lib/tableCode';
import { site } from '@/data/site';

const messages: Record<Exclude<ScannerStatus, 'starting' | 'scanning'>, string> = {
  denied:
    'Camera access was blocked. Allow camera for this site in your browser settings, or enter your table number below.',
  unsupported:
    'This browser can’t open the camera here (it needs a secure HTTPS page). Enter your table number below instead.',
  'no-camera': 'No camera found on this device. Enter your table number below.',
  error: 'The camera could not be started. Try again, or enter your table number below.',
};

/**
 * In-app QR scanner. Most guests just point their phone camera at the table
 * sticker and land on `/order` directly — this page is for guests who are
 * already on the site and want to attach themselves to a table.
 */
export default function ScanPage() {
  const navigate = useNavigate();
  const [rejected, setRejected] = useState(false);
  const [manual, setManual] = useState('');

  const goToOrder = useCallback(
    (table: string) => {
      navigate(table ? `/order?table=${encodeURIComponent(table)}` : '/order');
    },
    [navigate]
  );

  const handleScan = useCallback(
    (value: string) => {
      const table = parseTableCode(value);
      if (table === null) {
        // Someone else's QR code — say so and keep the camera running.
        setRejected(true);
        return;
      }
      // A short buzz confirms the hit on phones that support it.
      navigator.vibrate?.(60);
      goToOrder(table);
    },
    [goToOrder]
  );

  const { videoRef, status, retry } = useQrScanner(handleScan);
  const live = status === 'starting' || status === 'scanning';

  return (
    <div className="min-h-screen bg-ink">
      <Helmet>
        <title>{`Scan table QR — ${site.name}`}</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <header className="container-luxe flex items-center justify-between py-4">
        <Link
          to="/"
          className="flex items-center gap-2 text-sm text-cream/70 transition-colors hover:text-gold"
        >
          <FiArrowLeft /> <span className="hidden sm:inline">{site.name}</span>
        </Link>
        <Link to="/order" className="text-sm text-gold underline-offset-4 hover:underline">
          Skip
        </Link>
      </header>

      <main className="container-luxe max-w-md pb-16">
        <h1 className="font-display text-2xl text-cream sm:text-3xl">
          Scan your <span className="text-gradient-gold">table code</span>
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Point the camera at the QR code on your table to start an order.
        </p>

        {/* Viewfinder */}
        <div className="relative mt-6 aspect-square overflow-hidden rounded-3xl border border-white/10 bg-charcoal">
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
                initial={{ top: '2rem' }}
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

        {/* Manual fallback — always available, never a dead end. */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            goToOrder(manual.trim());
          }}
          className="mt-6"
        >
          <label htmlFor="table" className="text-xs uppercase tracking-wide text-muted">
            Or enter your table number
          </label>
          <div className="mt-2 flex gap-2">
            <input
              id="table"
              value={manual}
              onChange={(e) => setManual(e.target.value.replace(/\D/g, '').slice(0, 3))}
              inputMode="numeric"
              placeholder="e.g. 7"
              className="w-full rounded-full border border-white/10 bg-charcoal px-5 py-3 text-sm text-cream placeholder:text-muted/70 focus:border-gold focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-gradient-to-r from-gold-soft to-gold px-6 text-sm font-semibold uppercase tracking-wide text-ink"
            >
              Go
            </button>
          </div>
          <p className="mt-2 text-xs text-muted">
            Ordering takeaway? Leave it blank and tap Go.
          </p>
        </form>
      </main>
    </div>
  );
}

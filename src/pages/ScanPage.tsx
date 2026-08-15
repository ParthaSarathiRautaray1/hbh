import { useCallback, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FiArrowLeft } from 'react-icons/fi';
import { QrViewfinder } from '@/components/order/QrViewfinder';
import { site } from '@/data/site';

/**
 * In-app QR scanner. Most guests just point their phone camera at the table
 * sticker and land on `/order` directly — this page is for guests who are
 * already on the site and want to attach themselves to a table.
 */
export default function ScanPage() {
  const navigate = useNavigate();
  const [manual, setManual] = useState('');

  const goToOrder = useCallback(
    (table: string, scanned: boolean) => {
      const params = new URLSearchParams();
      if (table) params.set('table', table);
      // `entry=manual` tells the order page the number wasn't scanned, so the
      // ticket can say so.
      if (!scanned) params.set('entry', 'manual');
      const query = params.toString();
      navigate(query ? `/order?${query}` : '/order');
    },
    [navigate]
  );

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

        <QrViewfinder className="mt-6" onTable={(table) => goToOrder(table, true)} />

        {/* Manual fallback — always available, never a dead end. */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            goToOrder(manual.trim(), false);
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
          <p className="mt-2 text-xs text-muted">Ordering takeaway? Leave it blank and tap Go.</p>
        </form>
      </main>
    </div>
  );
}

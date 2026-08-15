import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FiArrowLeft, FiPrinter, FiAlertTriangle } from 'react-icons/fi';
import { site } from '@/data/site';

const MAX_TABLES = 60;

interface Card {
  /** Empty string = the takeaway / no-table code. */
  table: string;
  url: string;
  dataUrl: string;
}

/** Builds the URL a single sticker encodes. */
function tableUrl(base: string, table: string) {
  const root = base.replace(/\/+$/, '');
  return table ? `${root}/order?table=${table}` : `${root}/order`;
}

/**
 * Owner tool: renders printable table QR stickers.
 *
 * Deliberately not linked from the site — the owner opens `/qr`, sets the
 * table count, and prints. Codes are generated in the browser, so nothing is
 * uploaded anywhere.
 */
export default function QrPage() {
  // Prefer the address the owner is actually looking at — if they open `/qr`
  // on the live site, the codes point at the live site whatever `site.url`
  // says. Falls back to the configured URL on localhost / plain HTTP.
  const [base, setBase] = useState<string>(() => {
    const origin = window.location.origin;
    return /^https:\/\//i.test(origin) ? origin : site.url;
  });
  const [tables, setTables] = useState(12);
  const [includeTakeaway, setIncludeTakeaway] = useState(true);
  const [cards, setCards] = useState<Card[]>([]);
  const [busy, setBusy] = useState(true);

  // Printing localhost/LAN URLs would produce stickers that only work on the
  // dev machine — warn rather than silently hand the owner dead codes.
  const localBase = /localhost|127\.0\.0\.1|^https?:\/\/192\.168|^http:\/\//i.test(base.trim());

  const targets = useMemo(() => {
    const list = Array.from({ length: Math.min(Math.max(tables, 0), MAX_TABLES) }, (_, i) =>
      String(i + 1)
    );
    return includeTakeaway ? [...list, ''] : list;
  }, [tables, includeTakeaway]);

  useEffect(() => {
    let cancelled = false;
    setBusy(true);

    (async () => {
      const QRCode = await import('qrcode');
      const next = await Promise.all(
        targets.map(async (table) => {
          const url = tableUrl(base.trim() || site.url, table);
          const dataUrl = await QRCode.toDataURL(url, {
            width: 640,
            margin: 1,
            errorCorrectionLevel: 'M',
            color: { dark: '#0a0a0a', light: '#ffffff' },
          });
          return { table, url, dataUrl };
        })
      );
      if (!cancelled) {
        setCards(next);
        setBusy(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [targets, base]);

  return (
    <div className="min-h-screen bg-ink print:bg-white">
      <Helmet>
        <title>{`Table QR codes — ${site.name}`}</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      {/* Controls — hidden when printing */}
      <div className="print:hidden">
        <header className="container-luxe flex items-center justify-between py-4">
          <Link
            to="/"
            className="flex items-center gap-2 text-sm text-cream/70 transition-colors hover:text-gold"
          >
            <FiArrowLeft /> <span className="hidden sm:inline">{site.name}</span>
          </Link>
          <button
            onClick={() => window.print()}
            disabled={busy || cards.length === 0}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-soft to-gold px-6 py-2.5 text-sm font-semibold uppercase tracking-wide text-ink disabled:opacity-50"
          >
            <FiPrinter size={16} /> Print
          </button>
        </header>

        <div className="container-luxe pb-6">
          <h1 className="font-display text-2xl text-cream sm:text-3xl">
            Table <span className="text-gradient-gold">QR codes</span>
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            Each code opens the ordering menu with its table number already filled in. Print,
            cut along the cards, and stick one on each table. Codes never expire — menu and
            price changes need no reprinting.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <label className="block">
              <span className="text-xs uppercase tracking-wide text-muted">Website address</span>
              <input
                value={base}
                onChange={(e) => setBase(e.target.value)}
                placeholder="https://your-domain.com"
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-charcoal px-4 py-3 text-sm text-cream placeholder:text-muted/60 focus:border-gold focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="text-xs uppercase tracking-wide text-muted">
                Number of tables (max {MAX_TABLES})
              </span>
              <input
                type="number"
                min={1}
                max={MAX_TABLES}
                value={tables}
                onChange={(e) => setTables(Number(e.target.value))}
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-charcoal px-4 py-3 text-sm text-cream focus:border-gold focus:outline-none"
              />
            </label>

            <label className="flex items-center gap-3 self-end rounded-xl border border-white/10 bg-charcoal px-4 py-3">
              <input
                type="checkbox"
                checked={includeTakeaway}
                onChange={(e) => setIncludeTakeaway(e.target.checked)}
                className="h-4 w-4 accent-[#d4af37]"
              />
              <span className="text-sm text-cream/80">
                Add a takeaway code (counter / packaging)
              </span>
            </label>
          </div>

          {localBase && (
            <p className="mt-4 flex items-start gap-2 rounded-xl border border-spice/30 bg-spice/10 p-3 text-xs leading-relaxed text-cream/80">
              <FiAlertTriangle className="mt-0.5 shrink-0 text-spice" />
              That address looks like a local or insecure one. Stickers printed with it will only
              work on this network — use your live <strong>https://</strong> domain before
              printing for the restaurant.
            </p>
          )}

          <p className="mt-4 text-xs text-muted">
            {busy ? 'Generating codes…' : `${cards.length} cards ready — 4 per A4 page.`}
          </p>
        </div>
      </div>

      {/* Printable sheet */}
      <div className="container-luxe grid grid-cols-2 gap-4 pb-16 print:max-w-none print:gap-0 print:p-0">
        {cards.map((card) => (
          <article
            key={card.table || 'takeaway'}
            className="qr-card flex break-inside-avoid flex-col items-center rounded-2xl border border-white/10 bg-white p-5 text-center print:rounded-none print:border-black/20"
          >
            <p className="font-display text-lg leading-tight text-[#0a0a0a]">{site.name}</p>
            <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9a7b1f]">
              Scan to order
            </p>

            <img
              src={card.dataUrl}
              alt={card.table ? `QR code for table ${card.table}` : 'QR code for takeaway orders'}
              className="mt-3 aspect-square w-full max-w-[220px]"
            />

            <p className="mt-2 font-display text-2xl text-[#0a0a0a]">
              {card.table ? `Table ${card.table}` : 'Takeaway'}
            </p>
            <p className="mt-1 text-[10px] leading-snug text-[#555]">
              Point your phone camera at the code — browse the menu, build your order, and send it
              to us. Pay at the counter.
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}

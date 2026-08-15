# Hyderabadi Biryani House 🍛

An award-quality, fully responsive single-page website for a premium restaurant —
dark luxury theme, gold accents, glassmorphism, a cinematic WebGL hero, and
buttery-smooth scroll-driven motion. **No backend, no database, 100% free stack,
deployable on Vercel's free tier.**

## ✨ Highlights

- **Cinematic 3D hero** — a procedurally generated copper *handi* with saffron
  rice, rising steam, drifting golden spice motes, cinematic lighting, and
  cursor-driven camera parallax (React Three Fiber + drei).
- **Full restaurant experience** — Loader, sticky Navbar, Hero, About & Owner
  story, Why Choose Us, Signature Dishes, filterable interactive Menu, Today's
  Special, Gallery (with video lightbox), Testimonials carousel, animated
  Stats, Google Maps, business info, EmailJS contact form, and footer.
- **Motion** — Lenis smooth scroll synced with GSAP ScrollTrigger, Framer
  Motion reveals, magnetic buttons, image zoom, scroll progress bar, and a
  branded loading animation. Honors `prefers-reduced-motion`.
- **Production-ready** — TypeScript strict mode, modular components, lazy-loaded
  3D bundle, SEO meta + JSON-LD structured data, accessible (WCAG) markup.

## 🧱 Tech Stack

React 19 · Vite 6 · TypeScript · Tailwind CSS v4 · Framer Motion · GSAP +
ScrollTrigger · React Three Fiber · Three.js · @react-three/drei · Lenis ·
Swiper · React Hook Form · Zod · React Helmet Async · React Icons · Web3Forms.

## 🚀 Getting Started

```bash
npm install        # uses .npmrc → legacy-peer-deps for react-helmet-async on React 19
npm run dev        # start the dev server
npm run build      # type-check + production build → dist/
npm run preview    # preview the production build locally
```

## ✉️ Contact Form (Web3Forms — free)

The form sends email straight to the owner's inbox with no backend and no
account/dashboard required:

1. Go to [web3forms.com](https://web3forms.com) and enter the **owner's email**
   in the "Create your Access Key" box. That inbox receives every submission.
2. They email you an **Access Key** instantly.
3. Copy `.env.example` → `.env` and fill in:

   ```env
   VITE_WEB3FORMS_ACCESS_KEY=...
   ```

   The key is public by design and safe to ship. Free tier: 250 submissions/
   month, unlimited forms. Until it's set, the form validates and shows a
   friendly "not configured yet" message instead of silently failing.

## 🛠️ Customizing Content

Everything is placeholder data, centralized for easy editing — no component code
required for typical changes:

| What                         | File                       |
| ---------------------------- | -------------------------- |
| Name, contact, hours, owner, social, "Why Choose Us" | `src/data/site.ts` |
| Menu items, categories, signature dishes, today's special | `src/data/menu.ts` |
| Testimonials, stats, gallery | `src/data/content.ts`      |
| Colors, fonts, design tokens | `src/index.css` (`@theme`) |

Swap the Unsplash placeholder image URLs for your own photos (drop them in
`public/` and reference `/your-image.jpg`).

## ▲ Deploy to Vercel

1. Push this repo to GitHub.
2. Import it in Vercel — framework **Vite** is auto-detected (`vercel.json`
   included).
3. Add the `VITE_WEB3FORMS_ACCESS_KEY` variable under **Project → Settings →
   Environment Variables**.
4. Deploy. Done. ✅

## 📱 Table ordering (QR menu)

Guests scan a QR sticker on the table, browse the live menu, build an order,
and send it to the restaurant's WhatsApp. There is **no backend** — the order
travels as a formatted WhatsApp message to `site.whatsapp`.

- Route: `/order?table=<number>` (the number is optional — without it the order
  is marked *Takeaway*).
- `/scan` opens an in-app QR scanner for guests already browsing the site: it
  reads the table sticker and forwards to `/order?table=<n>`. It uses the
  native `BarcodeDetector` where available and lazy-loads `jsqr` (~47 KB gz)
  only as a fallback. **Camera access needs HTTPS** — it works on the deployed
  site and on `localhost`, but not over a plain-HTTP LAN address, where the
  page falls back to manual table entry.
- **`/qr` generates the stickers.** Open it, set the website address and how
  many tables, and print — 4 cards per A4 page with cut guides, one QR per
  table plus an optional takeaway code. Codes are generated in the browser;
  nothing is uploaded. The route is intentionally unlinked from the site.
- Each sticker encodes only a URL (`https://<your-domain>/order?table=7`), so
  menu and price changes never require reprinting. Only a domain change does.
- The cart lives in `localStorage`, so a refresh or app-switch keeps the order.
- GST rate and currency live in `site.order` in `src/data/site.ts`.

**Limitation:** the app cannot verify payment (that needs a server). The bill
shown is an estimate; guests pay at the counter and staff confirm the order.

## 📁 Structure

```
src/
├── components/
│   ├── layout/      Loader, Navbar, Footer
│   ├── sections/    Hero, About, Menu, Gallery, Contact, … (one per section)
│   ├── three/       BiryaniScene, Handi, Steam, Particles (WebGL)
│   ├── order/       QtyStepper, CartBar, CartSheet (table ordering)
│   ├── ui/          MagneticButton, AnimatedText, SectionHeading, Counter, …
│   └── Seo.tsx
├── data/            site, menu, content (all editable placeholder data)
├── hooks/           useMediaQuery, useMagnetic, useQrScanner
├── lib/             web3forms config, whatsapp links, order totals, QR parsing
├── pages/           OrderPage (/order), ScanPage (/scan), QrPage (/qr)
├── providers/       SmoothScroll (Lenis + GSAP), CartProvider (cart state)
└── types/           shared TypeScript types
```

---

Built with passion. Royal flavours since 1994.

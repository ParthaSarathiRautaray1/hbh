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

## 📁 Structure

```
src/
├── components/
│   ├── layout/      Loader, Navbar, Footer
│   ├── sections/    Hero, About, Menu, Gallery, Contact, … (one per section)
│   ├── three/       BiryaniScene, Handi, Steam, Particles (WebGL)
│   ├── ui/          MagneticButton, AnimatedText, SectionHeading, Counter, …
│   └── Seo.tsx
├── data/            site, menu, content (all editable placeholder data)
├── hooks/           useMediaQuery, useMagnetic
├── lib/             emailjs config
├── providers/       SmoothScroll (Lenis + GSAP)
└── types/           shared TypeScript types
```

---

Built with passion. Royal flavours since 1994.

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt4, HiX } from 'react-icons/hi';
import { FaWhatsapp } from 'react-icons/fa';
import { navLinks, site } from '@/data/site';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { whatsappHref, whatsappMessages } from '@/lib/whatsapp';

/**
 * Sticky navbar that turns into a frosted-glass bar after scrolling, with a
 * full-screen animated mobile menu.
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? 'glass-blur py-3 shadow-lg shadow-black/30' : 'bg-transparent py-5'
        }`}
      >
        <nav className="container-luxe flex items-center justify-between" aria-label="Primary">
          <a href="#home" className="flex items-center gap-2 font-display text-xl font-semibold text-cream">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-gold-soft to-gold-deep text-ink">
              {site.shortName}
            </span>
            <span className="hidden sm:inline">{site.name}</span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="group relative text-sm font-medium text-cream/80 transition-colors hover:text-gold"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={whatsappHref(whatsappMessages.order)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Order on WhatsApp"
              title="Order on WhatsApp"
              className="grid h-11 w-11 place-items-center rounded-full border border-[#25D366]/40 text-[#25D366] transition-colors hover:bg-[rgba(37,211,102,0.12)]"
            >
              <FaWhatsapp size={20} />
            </a>
            <MagneticButton href="#contact" variant="primary">
              Reserve a Table
            </MagneticButton>
          </div>

          {/* Mobile toggle */}
          <button
            className="grid h-11 w-11 place-items-center rounded-full glass text-cream lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <HiX size={22} /> : <HiMenuAlt4 size={22} />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-ink/95 backdrop-blur-xl lg:hidden"
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i + 0.1 }}
                className="font-display text-3xl text-cream hover:text-gold"
              >
                {link.label}
              </motion.a>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col items-center gap-4"
            >
              <MagneticButton href="#contact" variant="primary">
                Reserve a Table
              </MagneticButton>
              <a
                href={whatsappHref(whatsappMessages.order)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/40 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-[#25D366]"
              >
                <FaWhatsapp size={18} /> Order on WhatsApp
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

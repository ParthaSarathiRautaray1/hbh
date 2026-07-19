import { FaInstagram, FaFacebookF, FaYoutube } from 'react-icons/fa';
import { SiZomato } from 'react-icons/si';
import { navLinks, site } from '@/data/site';

const socials = [
  { icon: FaInstagram, href: site.social.instagram, label: 'Instagram' },
  { icon: FaFacebookF, href: site.social.facebook, label: 'Facebook' },
  { icon: FaYoutube, href: site.social.youtube, label: 'YouTube' },
  { icon: SiZomato, href: site.social.zomato, label: 'Zomato' },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-charcoal">
      <div className="container-luxe py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-3xl text-cream">
              Vicky&rsquo;s <span className="text-gradient-gold">Restaurant</span>
            </h3>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">{site.description}</p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-full glass text-cream/80 transition-all hover:scale-110 hover:text-gold"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">Explore</h4>
            <ul className="mt-5 space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-muted transition-colors hover:text-cream">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">Visit Us</h4>
            <address className="mt-5 space-y-3 text-sm not-italic text-muted">
              <p>
                {site.address.line1}, {site.address.line2}
                <br />
                {site.address.city}, {site.address.state} {site.address.zip}
              </p>
              <p>
                <a href={site.phoneHref} className="transition-colors hover:text-cream">
                  {site.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${site.email}`} className="transition-colors hover:text-cream">
                  {site.email}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-center text-xs text-muted md:flex-row md:text-left">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p>Crafted with passion · Royal flavours since 1994</p>
        </div>
      </div>
    </footer>
  );
}

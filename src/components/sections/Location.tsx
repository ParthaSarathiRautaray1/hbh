import { FiMapPin, FiClock, FiPhone } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { site } from '@/data/site';
import { whatsappHref, whatsappMessages } from '@/lib/whatsapp';

export function Location() {
  // Keyless Google Maps embed — uses the public maps endpoint (free, no API key).
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    site.mapQuery
  )}&t=&z=14&ie=UTF8&iwloc=&output=embed`;


  return (
    <section id="location" className="relative py-24 md:py-32">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Visit Us"
          title="Find Your Seat at the Table"
          description="We’re in the heart of the city, ready to welcome you with royal hospitality."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-5">
          {/* Map */}
          <Reveal className="lg:col-span-3">
            <div className="overflow-hidden rounded-luxe border border-white/10">
              <iframe
                title={`Map showing ${site.name}`}
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[360px] w-full grayscale-[0.4] contrast-110 lg:h-[480px]"
              />
            </div>
          </Reveal>

          {/* Business info */}
          <div className="flex flex-col gap-5 lg:col-span-2">
            <Reveal delay={0.1}>
              <div className="flex gap-4 rounded-2xl glass p-6">
                <FiMapPin className="mt-1 shrink-0 text-gold" size={22} />
                <div>
                  <h3 className="font-display text-lg text-cream">Address</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {site.address.line1}, {site.address.line2}
                    <br />
                    {site.address.city}, {site.address.state} {site.address.zip}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="flex gap-4 rounded-2xl glass p-6">
                <FiClock className="mt-1 shrink-0 text-gold" size={22} />
                <div className="flex-1">
                  <h3 className="font-display text-lg text-cream">Opening Hours</h3>
                  <ul className="mt-2 space-y-1.5 text-sm text-muted">
                    {site.hours.map((h) => (
                      <li key={h.day} className="flex justify-between gap-4">
                        <span>{h.day}</span>
                        <span className="text-cream/80">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="flex flex-wrap gap-3">
                <MagneticButton href={site.phoneHref} variant="ghost" className="!px-6">
                  <FiPhone /> Call Us
                </MagneticButton>
                <MagneticButton
                  href={whatsappHref(whatsappMessages.reserve)}
                  target="_blank"
                  variant="primary"
                  className="!px-6"
                >
                  <FaWhatsapp size={18} /> WhatsApp
                </MagneticButton>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

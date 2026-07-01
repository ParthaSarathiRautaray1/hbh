import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSend, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { web3formsConfig, isContactConfigured } from '@/lib/web3forms';
import { site } from '@/data/site';

// --- Validation schema -----------------------------------------------------
const contactSchema = z.object({
  from_name: z.string().min(2, 'Please enter your name'),
  from_email: z.string().email('Please enter a valid email'),
  phone: z
    .string()
    .min(7, 'Please enter a valid phone number')
    .regex(/^[+\d\s()-]+$/, 'Please enter a valid phone number'),
  message: z.string().min(10, 'Tell us a little more (min. 10 characters)'),
});

type ContactForm = z.infer<typeof contactSchema>;
type Status = 'idle' | 'sending' | 'success' | 'error';

const fieldClass =
  'w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-cream placeholder:text-muted/60 transition-colors focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/40';

export function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactForm>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (data: ContactForm) => {
    setStatus('sending');

    // Guard: if the access key isn't configured yet, don't pretend it sent.
    if (!isContactConfigured) {
      console.warn(
        'Web3Forms is not configured. Set VITE_WEB3FORMS_ACCESS_KEY. See .env.example.'
      );
      setStatus('error');
      return;
    }

    try {
      const res = await fetch(web3formsConfig.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: web3formsConfig.accessKey,
          subject: `New Enquiry from ${data.from_name} — ${site.name}`,
          from_name: site.name,
          // Field names Web3Forms recognises for the email body.
          name: data.from_name,
          email: data.from_email,
          phone: data.phone,
          message: data.message,
        }),
      });
      const json = await res.json();
      if (json.success) {
        setStatus('success');
        reset();
      } else {
        console.error('Web3Forms error:', json);
        setStatus('error');
      }
    } catch (err) {
      console.error('Contact form submit failed:', err);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-spice/10 blur-[120px]" />

      <div className="container-luxe relative">
        <div className="grid gap-14 lg:grid-cols-2">
          {/* Left: invitation */}
          <div>
            <SectionHeading
              align="left"
              eyebrow="Get in Touch"
              title="Reserve Your Royal Experience"
              description="Booking a table, planning an event, or just craving biryani? Send us a message and we’ll respond within the hour."
            />
            <Reveal delay={0.2}>
              <div className="mt-10 space-y-4 text-sm text-muted">
                <p>
                  <span className="text-gold">Call:</span>{' '}
                  <a href={site.phoneHref} className="hover:text-cream">
                    {site.phone}
                  </a>
                </p>
                <p>
                  <span className="text-gold">Email:</span>{' '}
                  <a href={`mailto:${site.email}`} className="hover:text-cream">
                    {site.email}
                  </a>
                </p>
                <p className="max-w-sm leading-relaxed">
                  {site.address.line1}, {site.address.line2}, {site.address.city}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right: form */}
          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="rounded-luxe glass p-7 md:p-9"
            >
              <div className="grid gap-5">
                <div>
                  <label htmlFor="from_name" className="mb-2 block text-sm text-cream/80">
                    Full Name
                  </label>
                  <input
                    id="from_name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    aria-invalid={!!errors.from_name}
                    className={fieldClass}
                    {...register('from_name')}
                  />
                  {errors.from_name && (
                    <p className="mt-1.5 text-xs text-spice">{errors.from_name.message}</p>
                  )}
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="from_email" className="mb-2 block text-sm text-cream/80">
                      Email
                    </label>
                    <input
                      id="from_email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      aria-invalid={!!errors.from_email}
                      className={fieldClass}
                      {...register('from_email')}
                    />
                    {errors.from_email && (
                      <p className="mt-1.5 text-xs text-spice">{errors.from_email.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className="mb-2 block text-sm text-cream/80">
                      Phone
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+91 ..."
                      aria-invalid={!!errors.phone}
                      className={fieldClass}
                      {...register('phone')}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-spice">{errors.phone.message}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-sm text-cream/80">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Reservation date, party size, special requests…"
                    aria-invalid={!!errors.message}
                    className={`${fieldClass} resize-none`}
                    {...register('message')}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-spice">{errors.message.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="group mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-soft to-gold px-8 py-3.5 text-sm font-semibold uppercase tracking-wide text-ink shadow-glow transition-all hover:shadow-[0_0_55px_-8px_rgba(212,175,55,0.7)] disabled:opacity-60"
                >
                  {status === 'sending' ? (
                    'Sending…'
                  ) : (
                    <>
                      Send Message
                      <FiSend className="transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </button>

                {/* Status messages (assertive for screen readers) */}
                <AnimatePresence mode="wait">
                  {status === 'success' && (
                    <motion.p
                      key="ok"
                      role="status"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2 text-sm text-green-400"
                    >
                      <FiCheckCircle /> Thank you! Your message is on its way — we’ll be in touch soon.
                    </motion.p>
                  )}
                  {status === 'error' && (
                    <motion.p
                      key="err"
                      role="alert"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2 text-sm text-spice"
                    >
                      <FiAlertCircle />
                      {isContactConfigured
                        ? 'Something went wrong. Please try again or call us directly.'
                        : 'The form is not configured yet. Add your Web3Forms access key (see .env.example).'}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

import { AnimatedText } from './AnimatedText';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

/** Consistent eyebrow + animated title + optional description block. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  className = '',
}: SectionHeadingProps) {
  const isCenter = align === 'center';
  return (
    <div
      className={`flex flex-col gap-4 ${isCenter ? 'items-center text-center mx-auto max-w-2xl' : 'items-start text-left'} ${className}`}
    >
      <Reveal>
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
          <span className="h-px w-8 bg-gold/60" aria-hidden />
          {eyebrow}
        </span>
      </Reveal>
      <AnimatedText
        text={title}
        as="h2"
        className="text-4xl leading-tight md:text-5xl lg:text-6xl text-cream"
      />
      {description && (
        <Reveal delay={0.1}>
          <p className="max-w-xl text-base leading-relaxed text-muted md:text-lg">{description}</p>
        </Reveal>
      )}
    </div>
  );
}

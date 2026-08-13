import { type ReactNode } from 'react';
import { useMagnetic } from '@/hooks/useMagnetic';

type Variant = 'primary' | 'ghost';

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  ariaLabel?: string;
  /** Set to `_blank` for links that leave the site (e.g. WhatsApp). */
  target?: '_blank';
}

const variants: Record<Variant, string> = {
  primary:
    'bg-gradient-to-r from-gold-soft to-gold text-ink shadow-glow hover:shadow-[0_0_55px_-8px_rgba(212,175,55,0.7)]',
  ghost:
    'glass-gold text-gold hover:bg-[rgba(212,175,55,0.12)]',
};

/**
 * A button (or anchor) with a magnetic cursor-follow effect and a luxe
 * gold treatment. The inner span moves with the magnetic transform so the
 * label tracks the cursor smoothly.
 */
export function MagneticButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
  disabled,
  ariaLabel,
  target,
}: MagneticButtonProps) {
  const { ref, onMouseMove, onMouseLeave } = useMagnetic<HTMLSpanElement>({ strength: 0.35 });

  const base =
    'group relative inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold tracking-wide uppercase transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none';

  const inner = (
    <span
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="inline-flex items-center gap-2 transition-transform duration-300 ease-out will-change-transform"
    >
      {children}
    </span>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={target === '_blank' ? 'noopener noreferrer' : undefined}
        aria-label={ariaLabel}
        className={`${base} ${variants[variant]} ${className}`}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {inner}
    </button>
  );
}

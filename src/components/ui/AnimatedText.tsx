import { motion } from 'framer-motion';
import { type ElementType } from 'react';

interface AnimatedTextProps {
  text: string;
  /** Render as h1/h2/p etc. */
  as?: ElementType;
  className?: string;
  /** Stagger delay between words (seconds). */
  delay?: number;
  once?: boolean;
}

const container = {
  hidden: {},
  visible: (stagger: number) => ({
    transition: { staggerChildren: stagger },
  }),
};

const word = {
  hidden: { y: '110%', opacity: 0 },
  visible: {
    y: '0%',
    opacity: 1,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
  },
};

/**
 * Reveals text word-by-word with a masked upward slide — the classic
 * editorial/Awwwards headline reveal. Each word sits in an overflow-hidden
 * wrapper so it appears to rise from behind a line.
 */
export function AnimatedText({
  text,
  as: Tag = 'h2',
  className = '',
  delay = 0.08,
  once = true,
}: AnimatedTextProps) {
  const words = text.split(' ');
  const MotionTag = motion(Tag);

  return (
    <MotionTag
      className={className}
      variants={container}
      custom={delay}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: '-10%' }}
      aria-label={text}
    >
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom" aria-hidden>
          <motion.span variants={word} className="inline-block">
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}

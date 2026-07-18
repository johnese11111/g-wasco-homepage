'use client';

import { type ReactNode } from 'react';
import { motion, type Variants } from 'framer-motion';
import { fadeUp, viewportOnce } from '@/lib/animations';

interface RevealProps {
  children: ReactNode;
  variants?: Variants;
  className?: string;
  delay?: number;
  as?: 'div' | 'section' | 'span' | 'p' | 'h1' | 'h2' | 'h3' | 'li';
}

/**
 * Reveal — scroll-triggered fade/slide-in for editorial content.
 * Defaults to fadeUp; pass `variants` to override.
 */
export function Reveal({
  children,
  variants = fadeUp,
  className,
  delay = 0,
  as = 'div',
}: RevealProps) {
  const MotionTag = motion[as] as typeof motion.div;
  return (
    <MotionTag
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      transition={{ delay }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}

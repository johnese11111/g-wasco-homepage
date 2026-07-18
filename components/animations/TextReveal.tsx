'use client';

import { useRef, useState, type ReactNode } from 'react';
import { motion, useInView } from 'framer-motion';
import { wordReveal, staggerContainer, viewportOnce } from '@/lib/animations';

interface TextRevealProps {
  text: string;
  className?: string;
  /** Split granularity: 'words' splits on spaces. */
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  stagger?: number;
  delay?: number;
}

/**
 * TextReveal — word-by-word editorial reveal for large display headings.
 * Each word rises into place behind a mask, staggered.
 */
export function TextReveal({
  text,
  className,
  as = 'h2',
  stagger = 0.08,
  delay = 0,
}: TextRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, viewportOnce);
  const MotionTag = motion[as] as typeof motion.h2;
  const words = text.split(' ');

  return (
    <MotionTag
      ref={ref}
      variants={staggerContainer(stagger, delay)}
      initial="hidden"
      animate={inView ? 'show' : 'hidden'}
      className={className}
      aria-label={text}
    >
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom">
          <motion.span variants={wordReveal} className="inline-block">
            {word}
            {i < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}

/** Line-by-line reveal for multi-line headings. Pass an array of lines. */
export function LinesReveal({
  lines,
  className,
  as = 'h2',
  stagger = 0.14,
  delay = 0,
}: {
  lines: string[];
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  stagger?: number;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, viewportOnce);
  const MotionTag = motion[as] as typeof motion.h2;
  return (
    <MotionTag
      ref={ref}
      variants={staggerContainer(stagger, delay)}
      initial="hidden"
      animate={inView ? 'show' : 'hidden'}
      className={className}
    >
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden">
          <motion.span variants={wordReveal} className="block">
            {line}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}

/** Wrapper for arbitrary children that should reveal as a block. */
export function RevealBlock({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, viewportOnce);
  return (
    <div ref={ref} className="overflow-hidden">
      <motion.div
        variants={wordReveal}
        initial="hidden"
        animate={inView ? 'show' : 'hidden'}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
}

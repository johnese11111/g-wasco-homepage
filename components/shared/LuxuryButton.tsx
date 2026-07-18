'use client';

import { forwardRef, type ReactNode } from 'react';
import Link from 'next/link';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { Magnetic } from '@/components/animations/Magnetic';

const buttonVariants = cva(
  'group relative inline-flex items-center justify-center gap-2.5 whitespace-nowrap font-sans font-medium uppercase tracking-[0.18em] transition-all duration-700 ease-luxury focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E0E0E] disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        // Solid gold — primary CTA
        gold: 'bg-gold text-[#0E0E0E] hover:bg-gold-soft',
        // Outline gold — secondary
        outline: 'border border-white/15 text-foreground hover:border-gold hover:text-gold',
        // Ghost — minimal
        ghost: 'text-foreground/80 hover:text-gold',
        // Dark — on cream backgrounds
        dark: 'bg-[#0E0E0E] text-cream hover:bg-[#232323]',
      },
      size: {
        sm: 'h-10 px-5 text-[0.7rem]',
        md: 'h-12 px-7 text-xs',
        lg: 'h-14 px-9 text-xs',
        xl: 'h-16 px-10 text-[0.8rem]',
      },
      shape: {
        rect: 'rounded-none',
        pill: 'rounded-full',
      },
    },
    defaultVariants: {
      variant: 'gold',
      size: 'md',
      shape: 'rect',
    },
  },
);

type ButtonBaseProps = VariantProps<typeof buttonVariants> & {
  children: ReactNode;
  className?: string;
  /** Apply magnetic hover effect (desktop pointer). */
  magnetic?: boolean;
};

type ButtonAsButton = ButtonBaseProps & {
  as?: 'button';
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

type ButtonAsLink = ButtonBaseProps & {
  as: 'link';
  href: string;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>;

export type LuxuryButtonProps = ButtonAsButton | ButtonAsLink;

/**
 * LuxuryButton — the canonical CTA for G-WASCO.
 * Supports `as="link"` (next/link) and `as="button"`. Optional magnetic hover.
 */
export const LuxuryButton = forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  LuxuryButtonProps
>(function LuxuryButton(props, ref) {
  const { variant, size, shape, className, children, magnetic = true, ...rest } = props;

  const content = (
    <>
      <span className="relative z-10 flex items-center gap-2.5">{children}</span>
      {/* Sheen sweep on hover */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-all duration-1000 ease-luxury group-hover:translate-x-full group-hover:opacity-100"
      />
    </>
  );

  const classes = cn(buttonVariants({ variant, size, shape }), className);

  const inner = props.as === 'link' ? (
    <Link
      ref={ref as React.Ref<HTMLAnchorElement>}
      href={(props as ButtonAsLink).href}
      className={classes}
      {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
    >
      {content}
    </Link>
  ) : (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      className={classes}
      {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {content}
    </button>
  );

  if (magnetic) {
    return <Magnetic strength={0.25}>{inner}</Magnetic>;
  }
  return inner;
});

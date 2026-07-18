import Link from 'next/link';
import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  /** Show the full wordmark alongside the monogram. */
  showWordmark?: boolean;
  /** Tone adapts to background. */
  tone?: 'light' | 'dark';
}

/**
 * Logo — G-WASCO monogram + wordmark.
 * The monogram is a minimal geometric mark evoking a furniture joint/profile.
 */
export function Logo({ className, showWordmark = true, tone = 'light' }: LogoProps) {
  const textColor = tone === 'light' ? 'text-foreground' : 'text-[#0E0E0E]';
  const subColor = tone === 'light' ? 'text-muted-foreground' : 'text-[#0E0E0E]/60';

  return (
    <Link
      href="/"
      aria-label="G-WASCO Furniture & Interior Decoration — home"
      className={cn('group flex items-center gap-3', className)}
    >
      <span className="relative inline-flex h-9 w-9 items-center justify-center">
        <svg
          viewBox="0 0 40 40"
          className="h-9 w-9"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden
        >
          {/* Outer frame — the room */}
          <rect
            x="1.5"
            y="1.5"
            width="37"
            height="37"
            stroke="currentColor"
            strokeWidth="1"
            className={cn(textColor, 'opacity-90')}
          />
          {/* Stylised armchair profile in gold */}
          <path
            d="M11 28V18.5C11 16.5 12.5 15 14.5 15H25.5C27.5 15 29 16.5 29 18.5V28"
            stroke="#C9A45D"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M11 28H29"
            stroke="#C9A45D"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M14 22H26"
            stroke="#C9A45D"
            strokeWidth="1"
            strokeLinecap="round"
            className="opacity-60"
          />
        </svg>
      </span>
      {showWordmark ? (
        <span className="flex flex-col leading-none">
          <span className={cn('font-serif text-lg tracking-tight', textColor)}>G-WASCO</span>
          <span
            className={cn(
              'mt-1 font-sans text-[0.55rem] uppercase tracking-luxury',
              subColor,
            )}
          >
            Furniture & Interiors
          </span>
        </span>
      ) : null}
    </Link>
  );
}

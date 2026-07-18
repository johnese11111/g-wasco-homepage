import { type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface EyebrowProps {
  children: ReactNode;
  className?: string;
  /** Optional index number shown before the label (e.g. "01 —"). */
  index?: string;
}

/**
 * Eyebrow — small uppercase tracked label used above section titles.
 */
export function Eyebrow({ children, className, index }: EyebrowProps) {
  return (
    <span className={cn('eyebrow flex items-center gap-3', className)}>
      {index ? (
        <span className="font-sans text-[0.7rem] text-gold/70 tabular-nums">{index}</span>
      ) : null}
      <span>{children}</span>
    </span>
  );
}

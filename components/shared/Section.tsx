import { type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SectionProps {
  children: ReactNode;
  className?: string;
  /** 'tight' = py-20/28, default = py-24/32/40 (breathes more) */
  spacing?: 'default' | 'tight' | 'none';
  /** Background tint for alternating sections. */
  tone?: 'ink' | 'ink-50' | 'ink-100' | 'cream';
  id?: string;
}

const toneMap: Record<NonNullable<SectionProps['tone']>, string> = {
  ink: 'bg-[#0E0E0E]',
  'ink-50': 'bg-[#181818]',
  'ink-100': 'bg-[#232323]',
  cream: 'bg-[#F8F8F5] text-[#0E0E0E]',
};

const spacingMap: Record<NonNullable<SectionProps['spacing']>, string> = {
  default: 'section',
  tight: 'section-tight',
  none: '',
};

/**
 * Section — the canonical section wrapper for the whole site.
 * Applies breathing-room spacing, optional background tone, and an id anchor.
 */
export function Section({
  children,
  className,
  spacing = 'default',
  tone = 'ink',
  id,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(toneMap[tone], spacingMap[spacing], 'relative', className)}
    >
      {children}
    </section>
  );
}

interface SectionHeaderProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
}

/**
 * SectionHeader — consistent eyebrow + display title + lead description block.
 */
export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-6',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <div className="max-w-3xl">{title}</div>
      {description ? (
        <p className={cn('lead max-w-xl', align === 'center' && 'mx-auto')}>{description}</p>
      ) : null}
    </div>
  );
}

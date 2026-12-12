import Link from 'next/link';
import type { ReactNode } from 'react';

type Props = {
  href: string;
  variant?: 'primary' | 'ghost';
  children: ReactNode;
  className?: string;
};

const STYLES = {
  primary: 'bg-accent text-white shadow-[0_8px_24px_-8px_rgba(99,102,241,0.7)] hover:bg-[#7476f3]',
  ghost: 'border border-hairline bg-white/[0.03] text-ink hover:bg-white/[0.08]',
};

/** Pill button rendered as a link. External links open in a new tab. */
export function DeskButton({ href, variant = 'primary', children, className = '' }: Props) {
  const cls = `inline-flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${STYLES[variant]} ${className}`;
  if (/^(https?:|mailto:)/.test(href)) {
    return (
      <a href={href} className={cls} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';

type Variant = 'solid' | 'outline' | 'lime' | 'paper';

type Props = {
  href: string;
  variant?: Variant;
  children: ReactNode;
  className?: string;
  arrow?: boolean;
};

const STYLES: Record<Variant, { body: string; dot: string }> = {
  solid: { body: 'bg-forest text-paper hover:bg-ink', dot: 'bg-lime text-forest' },
  outline: { body: 'border border-hairline text-ink hover:bg-white', dot: 'bg-forest text-paper' },
  lime: { body: 'bg-lime text-forest hover:brightness-95', dot: 'bg-forest text-lime' },
  paper: { body: 'bg-paper text-forest hover:bg-white', dot: 'bg-forest text-lime' },
};

/** Pill link with an arrow dot. External and mailto links open safely. */
export function Button({ href, variant = 'solid', children, className = '', arrow = true }: Props) {
  const s = STYLES[variant];
  const cls = `group inline-flex items-center gap-3 whitespace-nowrap rounded-full py-2 pl-5 ${arrow ? 'pr-2' : 'pr-5'} text-sm font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${s.body} ${className}`;
  const inner = (
    <>
      {children}
      {arrow && (
        <span aria-hidden="true" className={`grid h-8 w-8 place-items-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5 ${s.dot}`}>
          <ArrowRight className="h-4 w-4" />
        </span>
      )}
    </>
  );
  if (/^(https?:|mailto:)/.test(href)) {
    return (
      <a href={href} data-magnetic className={cls} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} data-magnetic className={cls}>
      {inner}
    </Link>
  );
}

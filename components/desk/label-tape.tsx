import type { ReactNode } from 'react';

/** Mono "label tape" caption chip. */
export function LabelTape({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-[3px] border border-hairline bg-white/[0.04] px-2 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-muted ${className}`}
    >
      {children}
    </span>
  );
}

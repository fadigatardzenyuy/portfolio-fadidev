import type { ReactNode } from 'react';

/** Small mono section label, e.g. "— Selected work". */
export function SectionLabel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted ${className}`}>
      <span aria-hidden="true" className="h-px w-5 bg-current" />
      {children}
    </span>
  );
}

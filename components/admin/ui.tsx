import type { ReactNode } from 'react';

/** Dashboard surfaces: a cool canvas so white panels and green data read clearly (the public site keeps its cream). */
export const CANVAS = 'bg-[#F2F4F2]';
export const PANEL = 'rounded-[14px] border border-[#E1E6E2] bg-white';
export const RULE = 'border-[#ECEFEC]';
export const TH = 'pb-2 text-left text-[12px] font-medium text-muted';
export const NUM = 'text-right tabular-nums';

/** A titled panel. `aside` sits on the right of the title row (a link, a note). */
export function Panel({ title, aside, children, className = '', flush = false }: { title: string; aside?: ReactNode; children: ReactNode; className?: string; flush?: boolean }) {
  return (
    <section aria-label={title} className={`${PANEL} min-w-0 ${className}`}>
      <header className={`flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b ${RULE} px-5 py-3.5`}>
        <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-ink">{title}</h2>
        {aside && <div className="text-[13px] text-muted">{aside}</div>}
      </header>
      <div className={flush ? '' : 'p-5'}>{children}</div>
    </section>
  );
}

export const Empty = ({ children = 'No data yet.' }: { children?: ReactNode }) => <p className="py-2 text-[14px] text-muted">{children}</p>;

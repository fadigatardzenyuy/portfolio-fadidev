import type { ReactNode } from 'react';
import { Button } from '@/components/site/button';

/** Inner-page header: big headline left, intro + Start a project right (reference layout). */
export function PageHeader({ title, intro, children }: { title: ReactNode; intro: string; children?: ReactNode }) {
  return (
    <header className="grid gap-8 px-5 pt-32 md:px-8 md:pt-40 lg:grid-cols-[1.25fr_1fr] lg:items-end">
      <h1 data-reveal-words className="font-display text-[clamp(48px,6.6vw,104px)] font-semibold leading-[0.93] tracking-[-0.055em] text-ink">{title}</h1>
      <div className="lg:pb-3">
        <p className="max-w-[48ch] text-[19px] leading-relaxed text-ink/80">{intro}</p>
        <Button href="/contact" className="mt-7">
          Start a project
        </Button>
        {children}
      </div>
    </header>
  );
}

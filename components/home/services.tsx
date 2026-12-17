'use client';

import { ServiceVisual } from '@/components/site/service-visual';
import Link from 'next/link';
import { useState } from 'react';
import { SERVICES } from '@/lib/services';
import { COPY } from '@/lib/copy';

const pad = (n: number) => String(n).padStart(2, '0');

/** Big service rows; the active row turns forest and a sticky preview swaps to its image (desktop). */
export function Services() {
  const [active, setActive] = useState(0);

  return (
    <section aria-labelledby="services-heading" className="px-5 pt-28 md:px-8 md:pt-36">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2 id="services-heading" data-reveal-words className="font-display text-[clamp(44px,6.4vw,96px)] font-semibold leading-none tracking-[-0.05em] text-ink">
          Five things I do well
        </h2>
        <div className="max-w-[420px] md:text-right">
          <p className="text-[17px] leading-relaxed text-muted">{COPY.servicesBlurb}</p>
          <Link href="/services" className="mt-2 inline-block text-[15px] font-semibold text-ink underline underline-offset-4 hover:text-leaf">
            All services
          </Link>
        </div>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-[1.75fr_1fr]">
        <ul>
          {SERVICES.map((s, i) => {
            const on = active === i;
            return (
              <li
                key={s.slug}
                data-reveal
                tabIndex={0}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`rounded-[18px] px-3 py-5 outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-forest md:px-5 md:py-6 ${
                  on ? 'lg:bg-forest lg:text-paper' : 'text-ink'
                }`}
              >
                <div className="grid items-center gap-x-6 gap-y-2 lg:grid-cols-[auto_minmax(0,1.35fr)_minmax(0,1fr)]">
                  <span className={`font-mono text-[13px] ${on ? 'lg:text-lime' : 'text-muted'}`}>{pad(i + 1)}</span>
                  <h3 className="font-display text-[clamp(34px,3.15vw,56px)] font-semibold leading-[0.95] tracking-[-0.055em] lg:whitespace-nowrap">{s.title}</h3>
                  <p className={`max-w-[34ch] text-[16px] leading-relaxed ${on ? 'lg:text-paper/80' : 'text-muted'}`}>{s.desc}</p>
                </div>
                {/* Touch / narrow screens: image inline under each row. */}
                <div data-inline-preview className="mt-4 rounded-[14px] bg-paper-dark p-3 lg:hidden">
                  <ServiceVisual image={s.image} photo={s.photo} sizes="100vw" photoClassName="aspect-[4/3] w-full" />
                </div>
              </li>
            );
          })}
        </ul>

        <div aria-hidden="true" className="hidden lg:block">
          <div className="sticky top-28 grid aspect-[4/5] place-items-center overflow-hidden rounded-[24px] bg-lime p-6">
            {SERVICES.map((s, i) => (
              <div
                key={s.slug}
                className={`col-start-1 row-start-1 w-full transition-all duration-500 ${s.photo ? 'h-full ' : ''}${
                  active === i ? 'scale-100 opacity-100' : 'pointer-events-none scale-[0.96] opacity-0'
                }`}
              >
                <ServiceVisual image={s.image} photo={s.photo} sizes="35vw" />
              </div>
            ))}
            <span className="absolute bottom-7 left-7 rounded-full bg-white px-3 py-1.5 font-mono text-xs text-ink">
              {pad(active + 1)} / {pad(SERVICES.length)}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

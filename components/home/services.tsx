'use client';

import { ServiceVisual } from '@/components/site/service-visual';
import Image from 'next/image';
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
                className={`px-1 py-5 outline-none max-lg:border-b max-lg:border-hairline lg:rounded-[18px] lg:px-5 lg:py-6 ${i === 0 ? 'max-lg:border-t ' : ''} transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-forest ${
                  on ? 'lg:bg-forest lg:text-paper' : 'text-ink'
                }`}
              >
                <div className="grid grid-cols-[64px_minmax(0,1fr)] items-center gap-x-5 gap-y-2 lg:grid-cols-[auto_minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-x-6">
                  <span className={`hidden font-mono text-[13px] lg:inline ${on ? 'lg:text-lime' : 'text-muted'}`}>{pad(i + 1)}</span>
                  {/* Phones: a small thumbnail beside the title, like the reference. */}
                  <div data-thumb aria-hidden="true" className="relative h-16 w-16 overflow-hidden rounded-[12px] bg-paper-dark ring-1 ring-hairline lg:hidden">
                    <Image src={s.image} alt="" fill sizes="64px" className="object-cover" style={{ objectPosition: s.photo?.position ?? 'left top' }} />
                  </div>
                  <h3 className="font-display text-[clamp(34px,3.15vw,56px)] font-semibold leading-[0.95] tracking-[-0.055em] lg:whitespace-nowrap">{s.title}</h3>
                  <p className={`max-w-[34ch] text-[16px] leading-relaxed max-lg:hidden ${on ? 'lg:text-paper/80' : 'text-muted'}`}>{s.desc}</p>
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

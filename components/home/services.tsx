'use client';

import Image from 'next/image';
import { useState } from 'react';
import { SERVICES } from '@/lib/services';
import { SectionLabel } from '@/components/site/section-label';

const pad = (n: number) => String(n).padStart(2, '0');

/** Big service rows; the active row inverts and a sticky preview swaps to its image (desktop). */
export function Services() {
  const [active, setActive] = useState(0);

  return (
    <section aria-labelledby="services-heading" className="px-5 pt-28 md:px-10 md:pt-36">
      <SectionLabel>Services</SectionLabel>
      <h2 id="services-heading" className="mt-4 font-display text-[clamp(36px,5vw,72px)] font-semibold leading-none tracking-[-0.045em] text-forest">
        What I do
      </h2>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        <ul className="border-t border-hairline">
          {SERVICES.map((s, i) => {
            const on = active === i;
            return (
              <li
                key={s.title}
                tabIndex={0}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`group border-b border-hairline px-3 py-5 outline-none transition-colors duration-300 md:rounded-[18px] md:px-5 ${
                  on ? 'md:bg-forest md:text-paper' : 'text-ink'
                } focus-visible:ring-2 focus-visible:ring-forest`}
              >
                <div className="flex items-baseline gap-4 md:gap-6">
                  <span className={`font-mono text-xs ${on ? 'md:text-lime' : 'text-muted'}`}>{pad(i + 1)}</span>
                  <h3 className="font-display text-[clamp(32px,5.5vw,80px)] font-semibold leading-[0.95] tracking-[-0.05em]">
                    {s.title}
                  </h3>
                </div>
                <p className={`mt-2 pl-9 font-mono text-xs md:pl-12 ${on ? 'md:text-paper/70' : 'text-muted'}`}>
                  {s.tools.join(' · ')}
                </p>
                {/* Touch / narrow screens: image inline under each row. */}
                <div data-inline-preview className="relative mt-4 aspect-[16/10] overflow-hidden rounded-[14px] bg-paper-dark lg:hidden">
                  <Image src={s.image} alt="" fill sizes="100vw" className="object-cover object-top" />
                </div>
              </li>
            );
          })}
        </ul>

        <div aria-hidden="true" className="hidden lg:block">
          <div className="sticky top-28 aspect-[4/5] overflow-hidden rounded-[24px] bg-lime p-4">
            {SERVICES.map((s, i) => (
              <div
                key={s.title}
                className={`absolute inset-4 overflow-hidden rounded-[16px] transition-all duration-500 ${
                  active === i ? 'scale-100 opacity-100' : 'scale-[0.97] opacity-0'
                }`}
              >
                <Image src={s.image} alt="" fill sizes="35vw" className="object-cover object-top" />
              </div>
            ))}
            <span className="absolute bottom-6 left-6 rounded-full bg-paper px-3 py-1 font-mono text-xs text-forest">
              {pad(active + 1)} / {pad(SERVICES.length)}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

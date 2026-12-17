'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { COPY, FAQ } from '@/lib/copy';

export function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section aria-labelledby="faq-heading" className="px-5 pt-28 md:px-8 md:pt-36">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.25fr]">
        <div>
          <h2 id="faq-heading" data-reveal-words className="font-display text-[clamp(44px,5.6vw,84px)] font-semibold leading-[0.95] tracking-[-0.05em] text-ink">
            Questions,
            <br />
            answered
          </h2>
          <div className="mt-10 flex max-w-[430px] items-start gap-4 rounded-[18px] border border-hairline bg-white p-3 pr-6">
            <Image src="/badge/hero.jpg" alt="" width={76} height={76} className="h-[76px] w-[76px] shrink-0 rounded-xl object-cover object-[50%_20%]" />
            <div className="py-1">
              <p className="text-[15px] leading-snug text-ink">{COPY.faqBlurb}</p>
              <Link href="/contact" className="mt-2 inline-block text-[15px] font-medium text-ink underline underline-offset-4 hover:text-leaf">
                Write to me
              </Link>
            </div>
          </div>
        </div>

        <ul className="border-t border-ink/70">
          {FAQ.map((item, i) => {
            const isOpen = open === i;
            const id = `faq-${i}`;
            return (
              <li key={item.q} data-reveal className="border-b border-hairline">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={id}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-[clamp(18px,1.6vw,22px)] font-medium tracking-[-0.02em] text-ink"
                >
                  {item.q}
                  <span
                    aria-hidden="true"
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors ${
                      isOpen ? 'bg-forest text-lime' : 'border border-hairline bg-white text-ink'
                    }`}
                  >
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                <div id={id} hidden={!isOpen} className="max-w-[60ch] pb-7 text-[16px] leading-relaxed text-muted">
                  {item.a}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

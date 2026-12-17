import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BADGE, CONTACT } from '@/lib/profile';
import { COPY } from '@/lib/copy';

/** Zigzag line pattern for the CTA card. */
function Zigzag() {
  return (
    <svg aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] w-full text-lime/25" preserveAspectRatio="none">
      <defs>
        <pattern id="cta-zigzag" width="44" height="22" patternUnits="userSpaceOnUse">
          <path d="M0 18 L11 6 L22 18 L33 6 L44 18" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </pattern>
        <linearGradient id="cta-zigzag-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="white" stopOpacity="0" />
          <stop offset="1" stopColor="white" />
        </linearGradient>
        <mask id="cta-zigzag-mask">
          <rect width="100%" height="100%" fill="url(#cta-zigzag-fade)" />
        </mask>
      </defs>
      <rect width="100%" height="100%" fill="url(#cta-zigzag)" mask="url(#cta-zigzag-mask)" />
    </svg>
  );
}

export function Cta() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="px-3 pt-28 md:px-8 md:pt-36">
      <div className="grid gap-3 lg:grid-cols-[1.2fr_0.85fr]">
        <div className="relative flex flex-col overflow-hidden rounded-[28px] bg-forest p-8 text-paper md:min-h-[520px] md:p-12">
          <h2 id="contact-heading" data-reveal-words className="relative font-display text-[clamp(44px,5.6vw,88px)] font-semibold leading-[0.95] tracking-[-0.05em]">
            {COPY.ctaTitleLead} <span className="text-lime">{COPY.ctaTitleAccent}</span>
          </h2>
          <div className="relative mt-auto flex flex-wrap items-center gap-6 pt-8 md:pt-12">
            <Link href="/contact" className="group flex items-center gap-3 rounded-full bg-lime py-1.5 pl-5 pr-1.5 text-[15px] font-semibold text-forest">
              Start a project
              <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-full bg-forest text-lime transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
            <a href={`mailto:${CONTACT.email}`} className="text-[15px] font-semibold underline underline-offset-4 hover:text-lime">
              {CONTACT.email}
            </a>
          </div>
          <p className="relative mt-6 flex items-center gap-2 font-mono text-[13px] text-paper/80">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-lime" />
            {BADGE.availability}
          </p>
          <Zigzag />
        </div>
        <div className="relative min-h-[420px] overflow-hidden rounded-[28px] bg-lime">
          <Image src="/badge/hero-cutout.png" alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-contain object-bottom" />
        </div>
      </div>
    </section>
  );
}

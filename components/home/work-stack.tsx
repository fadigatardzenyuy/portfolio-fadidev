'use client';

import Image from 'next/image';

import Link from 'next/link';
import { useRef } from 'react';
import { DESKTOP, gsap, useGSAP } from '@/components/motion/gsap';
import type { Project } from '@/lib/projects';
import { Button } from '@/components/site/button';
import { LaptopShot } from '@/components/site/laptop-shot';
import { COPY } from '@/lib/copy';

const pad = (n: number) => String(n).padStart(2, '0');

// Card backgrounds cycle so stacked cards read as separate sheets.
const THEMES = [
  { card: 'bg-white text-ink', muted: 'text-muted', chip: 'border-hairline', stat: 'text-leaf', rule: 'border-hairline', tint: 'bg-forest/55' },
  { card: 'bg-paper-dark text-ink', muted: 'text-muted', chip: 'border-ink/15', stat: 'text-leaf', rule: 'border-ink/15', tint: 'bg-lime/45' },
  { card: 'bg-forest text-paper', muted: 'text-paper/65', chip: 'border-paper/20', stat: 'text-lime', rule: 'border-paper/15', tint: 'bg-ink/45' },
];

export function WorkStack({ projects, heading = 'Selected work' }: { projects: Project[]; heading?: string }) {
  const total = pad(projects.length);
  const listRef = useRef<HTMLDivElement>(null);

  // Like the reference: each card shrinks slightly as the next one slides over it (desktop only).
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(DESKTOP, () => {
        const cards = gsap.utils.toArray<HTMLElement>(listRef.current?.querySelectorAll('article') ?? []);
        cards.slice(0, -1).forEach((card, i) => {
          gsap.set(card, { transformOrigin: 'top center' });
          gsap.to(card, {
            scale: 0.93,
            ease: 'none',
            scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 120px', scrub: true },
          });
          // ...and darkens, so the incoming card reads as on top.
          gsap.to(card.querySelector('[data-card-dim]'), {
            opacity: 0.55,
            ease: 'none',
            scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 120px', scrub: true },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: listRef },
  );

  return (
    <section id="work" aria-labelledby="work-heading" className="px-3 pt-24 md:px-6 md:pt-32">
      <div className="flex flex-col gap-6 px-2 md:flex-row md:items-end md:justify-between">
        <h2 id="work-heading" data-reveal-words className="font-display text-[clamp(44px,6.4vw,96px)] font-semibold leading-none tracking-[-0.05em] text-ink">
          {heading}
          <sup className="ml-1 align-super font-mono text-[0.22em] font-normal tracking-normal text-muted">({total})</sup>
        </h2>
        <div className="max-w-[420px] md:text-right">
          <p className="text-[17px] leading-relaxed text-muted">{COPY.workBlurb}</p>
          <Link href="/projects" className="mt-2 inline-block text-[15px] font-semibold text-ink underline underline-offset-4 hover:text-leaf">
            All {projects.length} projects
          </Link>
        </div>
      </div>

      <div ref={listRef} className="mt-10 flex flex-col gap-6 md:gap-0">
        {projects.map((p, i) => {
          const t = THEMES[i % THEMES.length];
          return (
            <article
              key={p.slug}
              // Sticky offset for the desktop stack only; on phones cards sit in normal flow.
              style={{ '--stack-top': `calc(88px + ${i * 14}px)` } as React.CSSProperties}
              className={`relative grid md:sticky md:top-[var(--stack-top)] motion-reduce:!static motion-reduce:!top-auto overflow-hidden rounded-[24px] border border-hairline shadow-[0_-12px_40px_-20px_rgba(20,55,43,0.35)] md:mb-10 md:min-h-[78vh] md:grid-cols-[1fr_1.4fr] ${t.card}`}
            >
              <div className="flex flex-col p-6 md:p-10">
                <div className={`flex justify-between font-mono text-xs ${t.muted}`}>
                  <span>
                    {pad(i + 1)} / {total}
                  </span>
                  <span data-platform>{p.stack[0]}</span>
                </div>
                <h3 className="mt-12 font-display text-[clamp(44px,5vw,76px)] font-semibold leading-[0.95] tracking-[-0.055em] md:mt-auto">
                  {p.title}
                </h3>
                <p className={`mt-2 font-mono text-[13px] ${t.muted}`}>
                  {p.category}
                  {p.client && p.client !== 'Client Project' ? `, ${p.client}` : ''}, {p.year}
                </p>
                <p className="mt-6 max-w-[46ch] text-[18px] leading-relaxed">{p.tagline}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <li key={s} className={`rounded-full border px-3 py-1 text-[13px] ${t.chip}`}>
                      {s}
                    </li>
                  ))}
                </ul>
                <div className={`mt-10 flex flex-wrap items-end justify-between gap-5 border-t pt-6 ${t.rule}`}>
                  <p data-stat>
                    <span className={`block font-display text-[56px] font-semibold leading-none tracking-[-0.05em] ${t.stat}`} data-count={p.keyCapabilities?.length ?? 0}>
                      {p.keyCapabilities?.length ?? 0}
                    </span>
                    <span className={`mt-1 block font-mono text-[12px] ${t.muted}`}>features, designed and built</span>
                  </p>
                  <Button href={`/projects/${p.slug}`} variant={i % 3 === 2 ? 'lime' : 'solid'}>
                    View case study
                  </Button>
                </div>
              </div>
              <Link
                href={`/projects/${p.slug}`}
                data-cursor="View case"
                aria-label={`${p.title} case study`}
                tabIndex={-1}
                className="group relative m-2.5 block overflow-hidden rounded-[20px] bg-ink max-md:order-first md:min-h-[260px]"
              >
                {/* Full-bleed backdrop: the same screenshot, blurred and tinted, fills the panel edge to edge. */}
                <Image
                  data-shot-backdrop
                  src={p.coverImage}
                  alt=""
                  fill
                  sizes="40vw"
                  className="scale-125 object-cover opacity-80 blur-2xl"
                />
                <div aria-hidden="true" className={`absolute inset-0 ${THEMES[i % THEMES.length].tint}`} />
                {/* Like the reference: the live site on a laptop, centred on the blurred backdrop. */}
                <div className="relative px-5 pb-10 pt-9 md:absolute md:inset-0 md:flex md:items-center md:justify-center md:px-[8%] md:py-[6%]">
                  <LaptopShot
                    src={p.laptopImage ?? p.coverImage}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="max-w-[760px] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 group-hover:scale-[1.02]"
                  />
                </div>
              </Link>
              <div data-card-dim aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 bg-ink opacity-0" />
            </article>
          );
        })}
      </div>
    </section>
  );
}

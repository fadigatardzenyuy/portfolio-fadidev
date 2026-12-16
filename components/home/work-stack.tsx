'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/lib/projects';
import { Button } from '@/components/site/button';
import { SectionLabel } from '@/components/site/section-label';

const pad = (n: number) => String(n).padStart(2, '0');

// Card backgrounds cycle so stacked cards read as separate sheets.
const THEMES = [
  { card: 'bg-white text-ink', muted: 'text-muted', chip: 'border-hairline' },
  { card: 'bg-paper-dark text-ink', muted: 'text-muted', chip: 'border-hairline' },
  { card: 'bg-forest text-paper', muted: 'text-paper/70', chip: 'border-paper/20' },
];

export function WorkStack({ projects, heading = 'Selected work' }: { projects: Project[]; heading?: string }) {
  const reduced = useReducedMotion() ?? false;
  const total = pad(projects.length);

  return (
    <section id="work" aria-labelledby="work-heading" className="px-3 pt-24 md:px-6 md:pt-32">
      <div className="flex items-end justify-between gap-6 px-2 md:px-4">
        <div>
          <SectionLabel>Work</SectionLabel>
          <h2 id="work-heading" className="mt-4 font-display text-[clamp(40px,6vw,88px)] font-semibold leading-none tracking-[-0.045em] text-forest">
            {heading}
            <sup className="ml-2 align-super font-mono text-[0.25em] font-normal tracking-normal text-muted">({total})</sup>
          </h2>
        </div>
      </div>

      <div className="mt-10 flex flex-col gap-6 md:gap-0">
        {projects.map((p, i) => {
          const t = THEMES[i % THEMES.length];
          return (
            <article
              key={p.slug}
              style={reduced ? undefined : { top: `calc(88px + ${i * 14}px)` }}
              className={`${reduced ? 'relative' : 'md:sticky'} grid overflow-hidden rounded-[24px] border border-hairline shadow-[0_-12px_40px_-20px_rgba(20,55,43,0.35)] md:mb-10 md:min-h-[78vh] md:grid-cols-[1fr_1.4fr] ${t.card}`}
            >
              <div className="flex flex-col p-6 md:p-10">
                <div className={`flex justify-between font-mono text-xs ${t.muted}`}>
                  <span>
                    {pad(i + 1)} / {total}
                  </span>
                  <span>{p.status}</span>
                </div>
                <h3 className="mt-10 font-display text-[clamp(40px,5vw,72px)] font-semibold leading-[0.95] tracking-[-0.05em] md:mt-auto">
                  {p.title}
                </h3>
                <p className={`mt-2 font-mono text-xs ${t.muted}`}>
                  {p.category} · {p.year}
                </p>
                <p className="mt-5 max-w-[46ch] text-[17px] leading-relaxed">{p.tagline}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <li key={s} className={`rounded-full border px-3 py-1 text-xs ${t.chip}`}>
                      {s}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap items-center gap-4 md:mt-10">
                  <Button href={`/projects/${p.slug}`} variant={i % 3 === 2 ? 'lime' : 'solid'}>
                    View case study
                  </Button>
                  {p.href && (
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-semibold underline decoration-lime decoration-2 underline-offset-[6px]"
                    >
                      Live site <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
              <Link
                href={`/projects/${p.slug}`}
                data-cursor="View case"
                aria-label={`${p.title} case study`}
                tabIndex={-1}
                className="relative m-2 block min-h-[240px] overflow-hidden rounded-[18px] bg-paper-dark md:m-3"
              >
                <Image
                  src={p.coverImage}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 58vw, 100vw"
                  className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03]"
                />
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}

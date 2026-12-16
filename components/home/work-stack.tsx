'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/lib/projects';
import { Button } from '@/components/site/button';
import { COPY } from '@/lib/copy';

const pad = (n: number) => String(n).padStart(2, '0');

// Card backgrounds cycle so stacked cards read as separate sheets.
const THEMES = [
  { card: 'bg-white text-ink', muted: 'text-muted', chip: 'border-hairline', stat: 'text-leaf', rule: 'border-hairline' },
  { card: 'bg-paper-dark text-ink', muted: 'text-muted', chip: 'border-ink/15', stat: 'text-leaf', rule: 'border-ink/15' },
  { card: 'bg-forest text-paper', muted: 'text-paper/65', chip: 'border-paper/20', stat: 'text-lime', rule: 'border-paper/15' },
];

export function WorkStack({ projects, heading = 'Selected work' }: { projects: Project[]; heading?: string }) {
  const reduced = useReducedMotion() ?? false;
  const total = pad(projects.length);

  return (
    <section id="work" aria-labelledby="work-heading" className="px-3 pt-24 md:px-6 md:pt-32">
      <div className="flex flex-col gap-6 px-2 md:flex-row md:items-end md:justify-between">
        <h2 id="work-heading" className="font-display text-[clamp(44px,6.4vw,96px)] font-semibold leading-none tracking-[-0.05em] text-ink">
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
                  <span>{p.category}</span>
                </div>
                <h3 className="mt-12 font-display text-[clamp(44px,5vw,76px)] font-semibold leading-[0.95] tracking-[-0.055em] md:mt-auto">
                  {p.title}
                </h3>
                <p className={`mt-2 flex flex-wrap items-center gap-x-3 font-mono text-[13px] ${t.muted}`}>
                  <span>
                    {p.client ? `${p.client}, ` : ''}
                    {p.year} · {p.status}
                  </span>
                  {p.href && (
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 font-sans text-[13px] font-semibold underline underline-offset-4 hover:opacity-80"
                    >
                      Live site <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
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
                    <span className={`block font-display text-[56px] font-semibold leading-none tracking-[-0.05em] ${t.stat}`}>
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

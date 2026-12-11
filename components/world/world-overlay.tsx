'use client';

import Link from 'next/link';
import { useLenis } from 'lenis/react';
import type { MouseEvent } from 'react';
import type { Stop } from '@/lib/world/stops';
import { PROJECTS } from '@/lib/projects';

export const PITCH = 'Abdul Fadiga — UI/UX-focused full-stack developer. Available for roles & freelance.';

export const sectionId = (stop: Stop) => (stop.kind === 'project' ? stop.slug! : stop.kind);

const stopLabel = (stop: Stop) =>
  stop.kind === 'intro'
    ? 'Intro'
    : stop.kind === 'contact'
      ? 'Contact'
      : (PROJECTS.find((p) => p.slug === stop.slug)?.title ?? stop.slug!);

type Props = { active: number; stops: Stop[] };

export function WorldOverlay({ active, stops }: Props) {
  const lenis = useLenis();
  const firstProject = stops.find((s) => s.kind === 'project');

  const jump = (hash: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (!lenis) return; // plain anchor fallback
    e.preventDefault();
    lenis.scrollTo(hash, { duration: 1.6 });
  };

  return (
    <div data-world-overlay className="pointer-events-none fixed inset-0 z-20">
      <div aria-hidden className="absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-black/45 to-transparent" />
      <header className="pointer-events-auto relative flex items-start justify-between gap-6 px-5 pt-5 md:px-10 md:pt-8">
        <div className="max-w-md">
          <Link href="/" className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/60 hover:text-white">
            FadidevStudio
          </Link>
          <h1 className="mt-3 text-lg font-medium leading-snug text-white md:text-2xl [text-shadow:0_2px_24px_rgba(0,0,0,0.6)]">
            {PITCH}
          </h1>
          <nav aria-label="Site" className="mt-3 flex gap-5 text-[11px] font-bold uppercase tracking-[0.2em] text-white/70 sm:hidden">
            {firstProject && (
              <a href={`#${sectionId(firstProject)}`} onClick={jump(`#${sectionId(firstProject)}`)}>Work</a>
            )}
            <Link href="/blog">Blog</Link>
            <Link href="/resume">Resume</Link>
          </nav>
        </div>
        <nav className="flex items-center gap-4 text-[11px] font-bold uppercase tracking-[0.2em] md:gap-7 md:text-xs">
          {firstProject && (
            <a href={`#${sectionId(firstProject)}`} onClick={jump(`#${sectionId(firstProject)}`)} className="hidden text-white/60 hover:text-white sm:inline">
              Work
            </a>
          )}
          <Link href="/blog" className="hidden text-white/60 hover:text-white sm:inline">Blog</Link>
          <Link href="/resume" className="hidden text-white/60 hover:text-white sm:inline">Resume</Link>
          <a
            href="#contact"
            onClick={jump('#contact')}
            className="whitespace-nowrap rounded-full bg-[#6366F1] px-4 py-2 text-white shadow-[0_0_30px_rgba(99,102,241,0.5)] transition hover:bg-[#7c7ff5]"
          >
            Hire me
          </a>
        </nav>
      </header>

      <ol className="pointer-events-auto absolute z-10 right-4 top-1/2 flex -translate-y-1/2 flex-col md:right-8" aria-label="Stops">
        {stops.map((stop, i) => (
          <li key={stop.id}>
            <a
              href={`#${sectionId(stop)}`}
              onClick={jump(`#${sectionId(stop)}`)}
              aria-current={i === active ? 'step' : undefined}
              aria-label={stopLabel(stop)}
              title={stopLabel(stop)}
              className="group flex h-6 w-10 items-center justify-end"
            >
              <span
                className={`block h-[2px] transition-all ${i === active ? 'w-8 bg-white' : 'w-4 bg-white/40 group-hover:bg-white/70'}`}
              />
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}

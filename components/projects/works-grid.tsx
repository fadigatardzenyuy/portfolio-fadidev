'use client';

import { LayoutGrid, List } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState, useSyncExternalStore } from 'react';

import { BrowserShot } from '@/components/site/browser-shot';
import { LaptopShot } from '@/components/site/laptop-shot';
import { COPY } from '@/lib/copy';
import type { Project } from '@/lib/projects';

const pad = (n: number) => String(n).padStart(2, '0');

/** URL-safe form of a project type, for ?type= links. */
export const typeSlug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

// The ?type= filter lives in the URL so a filtered view can be shared. Read through
// useSyncExternalStore: the server renders "All", the client switches without a hydration mismatch.
const URL_EVENT = 'works:url';
const subscribe = (cb: () => void) => {
  window.addEventListener('popstate', cb);
  window.addEventListener(URL_EVENT, cb);
  return () => {
    window.removeEventListener('popstate', cb);
    window.removeEventListener(URL_EVENT, cb);
  };
};
const readType = () => new URLSearchParams(window.location.search).get('type') ?? '';

function setTypeInUrl(slug: string) {
  const url = new URL(window.location.href);
  if (slug) url.searchParams.set('type', slug);
  else url.searchParams.delete('type');
  window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
  window.dispatchEvent(new Event(URL_EVENT));
}

const chip = (on: boolean) =>
  `flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-[15px] font-medium transition-colors ${
    on ? 'border-ink bg-ink text-paper' : 'border-hairline bg-white/60 text-ink hover:border-ink/40'
  }`;

/** The Works page, like the reference: count beside the title, intro, type filter, Grid / Index views. */
export function WorksGrid({ projects }: { projects: Project[] }) {
  const types = [...new Set(projects.map((p) => p.category))];
  const slug = useSyncExternalStore(subscribe, readType, () => '');
  const active = types.find((t) => typeSlug(t) === slug) ?? null;
  const shown = active ? projects.filter((p) => p.category === active) : projects;
  const [view, setView] = useState<'grid' | 'index'>('grid');

  return (
    <main className="px-5 pb-10 pt-32 md:px-8 md:pt-40">
      <header className="grid gap-8 border-b border-ink/70 pb-10 md:grid-cols-[1fr_minmax(0,420px)] md:items-end">
        <h1 className="font-display text-[clamp(88px,14vw,220px)] font-semibold leading-[0.8] tracking-[-0.065em] text-ink">
          Work
          <sup className="ml-2 align-top font-mono text-[clamp(14px,1.4vw,20px)] font-normal tracking-normal text-muted">({pad(shown.length)})</sup>
          <span className="sr-only">
            , showing {shown.length} {shown.length === 1 ? 'project' : 'projects'}
          </span>
        </h1>
        <div className="md:pb-3">
          <p className="text-[18px] leading-relaxed text-ink/85 md:text-[20px]">{COPY.workBlurb}</p>
          <Link href="/contact" className="mt-5 inline-block text-[16px] font-semibold text-ink underline underline-offset-[6px] hover:text-leaf">
            Talk about your project
          </Link>
        </div>
      </header>

      <div className="mt-6 flex flex-col gap-4 md:flex-row-reverse md:items-start md:justify-between">
        <div role="group" aria-label="View" className="flex shrink-0 self-start rounded-full border border-hairline bg-white/70 p-1">
          {(['grid', 'index'] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => setView(v)}
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-[15px] font-semibold transition-colors ${view === v ? 'bg-ink text-paper' : 'text-ink hover:bg-paper-dark'}`}
            >
              {v === 'grid' ? <LayoutGrid className="h-4 w-4" aria-hidden="true" /> : <List className="h-4 w-4" aria-hidden="true" />}
              {v === 'grid' ? 'Grid' : 'Index'}
            </button>
          ))}
        </div>

        <div className="flex min-w-0 items-center gap-4">
          <span className="hidden shrink-0 font-mono text-[13px] text-muted md:inline">Type</span>
          {/* Phones: one row that scrolls sideways, like the reference. */}
          <div role="group" aria-label="Filter by type" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
            {[null, ...types].map((t) => {
              const n = t ? projects.filter((p) => p.category === t).length : projects.length;
              const on = t === active;
              return (
                <button key={t ?? 'all'} type="button" aria-pressed={on} onClick={() => setTypeInUrl(t ? typeSlug(t) : '')} className={chip(on)}>
                  {t ?? 'All'}{' '}
                  <sup className={`font-mono text-[11px] ${on ? 'text-paper/70' : 'text-muted'}`}>{n}</sup>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {view === 'grid' ? <Grid projects={shown} /> : <Index projects={shown} />}
    </main>
  );
}

/** Staggered two-column grid of project cards. */
function Grid({ projects }: { projects: Project[] }) {
  return (
    <div className="mt-12 grid gap-x-10 gap-y-12 md:gap-y-20 md:mt-16 md:grid-cols-2">
      {projects.map((p, i) => {
        // Stagger like the reference: wide, then narrow and pushed down, alternating sides.
        const narrow = i % 4 === 1 || i % 4 === 2;
        const offset = i % 2 === 1 ? 'md:mt-32' : '';
        return (
          <article key={p.slug} data-reveal data-work-card className={`${offset} ${narrow ? 'md:mx-auto md:w-[78%]' : ''}`}>
            <Link href={`/projects/${p.slug}`} data-cursor="View case" className="group block" aria-label={`${p.title} — ${p.tagline}`}>
              <div className={`flex items-center overflow-hidden rounded-[22px] bg-gradient-to-b from-paper-dark to-[#dcd8cb] ${narrow ? 'px-4 pb-8 pt-10 sm:px-8 sm:pb-12 sm:pt-14' : 'px-4 pb-8 pt-10 sm:px-10 sm:pb-14 sm:pt-16'}`}>
                <LaptopShot
                  src={p.laptopImage ?? p.coverImage}
                  alt=""
                  sizes="(min-width: 768px) 45vw, 100vw"
                  className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:scale-[1.02]"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <h2 className="font-display text-[28px] font-semibold tracking-[-0.04em] text-ink">{p.title}</h2>
                <span className="font-mono text-[13px] text-muted">{p.stack[0]}</span>
              </div>
              <p className="mt-1 text-[16px] text-ink/80">
                <span data-stat-number className="font-semibold text-leaf">
                  {p.keyCapabilities?.length ?? 0}
                </span>{' '}
                features · {p.category}
              </p>
            </Link>
          </article>
        );
      })}
    </div>
  );
}

/** Index view: a table on desktop (rows dim until hovered, a preview follows the cursor), a compact list on phones. */
function Index({ projects }: { projects: Project[] }) {
  const [hover, setHover] = useState<Project | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  const follow = (e: React.MouseEvent) => {
    if (preview.current) preview.current.style.transform = `translate(${e.clientX + 24}px, ${e.clientY - 120}px)`;
  };

  return (
    <div className="mt-10 md:mt-14" onMouseMove={follow}>
      <div className="hidden grid-cols-[1.3fr_1fr_1.6fr_1fr_0.5fr] gap-6 border-b border-ink/70 pb-3 font-mono text-[13px] text-muted md:grid">
        <span>Project</span>
        <span>Type</span>
        <span>Summary</span>
        <span>Stack</span>
        <span>Features</span>
      </div>
      <ul className="group/list">
        {projects.map((p) => (
          <li key={p.slug} className="border-b border-hairline">
            <Link
              data-index-row
              href={`/projects/${p.slug}`}
              onMouseEnter={() => setHover(p)}
              onMouseLeave={() => setHover(null)}
              className="grid grid-cols-[72px_minmax(0,1fr)] gap-x-4 gap-y-3 py-5 transition-opacity duration-300 md:grid-cols-[1.3fr_1fr_1.6fr_1fr_0.5fr] md:items-center md:gap-6 md:py-6 md:group-hover/list:opacity-40 md:hover:!opacity-100"
            >
              <div className="relative h-[72px] w-[72px] overflow-hidden rounded-[12px] bg-paper-dark md:hidden">
                <Image src={p.coverImage} alt="" fill sizes="72px" className="object-cover object-left-top" />
              </div>
              <div className="self-center md:self-auto">
                <h2 className="font-display text-[26px] font-semibold leading-none tracking-[-0.045em] text-ink md:text-[clamp(28px,2.6vw,40px)]">{p.title}</h2>
                <p className="mt-1.5 text-[15px] text-muted md:hidden">{p.category}</p>
              </div>
              <span className="hidden text-[15px] text-ink/80 md:block">{p.category}</span>
              <p className="col-span-2 line-clamp-2 text-[15px] leading-relaxed text-muted md:col-span-1 md:text-ink/80">{p.tagline}</p>
              <span className="hidden text-[15px] text-ink/80 md:block">{p.stack.slice(0, 2).join(', ')}</span>
              <span className="hidden font-mono text-[14px] text-ink/80 md:block">{p.keyCapabilities?.length ?? 0}</span>
            </Link>
          </li>
        ))}
      </ul>

      {/* Desktop hover preview, following the cursor. */}
      <div
        ref={preview}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-40 hidden w-[380px] transition-opacity duration-200 md:block ${hover ? 'opacity-100' : 'opacity-0'}`}
      >
        {hover && <BrowserShot src={hover.coverImage} sizes="380px" />}
      </div>
    </div>
  );
}

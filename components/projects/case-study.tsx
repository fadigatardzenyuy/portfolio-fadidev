import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import Link from 'next/link';

import { BrowserShot } from '@/components/site/browser-shot';
import { LaptopShot } from '@/components/site/laptop-shot';
import { PhoneShot } from '@/components/site/phone-shot';
import { PROJECTS, type Project } from '@/lib/projects';

/** The project after this one, wrapping from last to first. */
export function nextProject(slug: string): Project {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  return PROJECTS[(i + 1) % PROJECTS.length];
}

const pad = (n: number) => String(n).padStart(2, '0');
const host = (href: string) => new URL(href).host.replace(/^www\./, '');

const STATEMENT = 'font-display text-[clamp(24px,2.5vw,40px)] font-semibold leading-[1.14] tracking-[-0.035em] text-ink';
const LABEL = 'font-display text-[clamp(26px,2.4vw,36px)] font-semibold tracking-[-0.045em] text-ink';

/** A story section: label on the left, a large statement on the right (stacked on phones), like the reference. */
function Story({ label, text, children }: { label: string; text: string; children?: React.ReactNode }) {
  return (
    <section className="mx-5 grid gap-6 pt-24 md:mx-8 md:grid-cols-[1fr_2fr] md:gap-10 md:pt-32">
      <h2 className={LABEL}>{label}</h2>
      <div>
        <p className={`max-w-[30ch] ${STATEMENT}`}>{text}</p>
        {children}
      </div>
    </section>
  );
}

/** Numbered rows for capabilities and highlights. */
function Points({ label, items }: { label: string; items?: string[] }) {
  if (!items?.length) return null;
  return (
    <section className="mx-5 grid gap-6 border-t border-hairline pt-10 md:mx-8 md:grid-cols-[1fr_2fr] md:gap-10">
      <h2 className={LABEL}>{label}</h2>
      <ol>
        {items.map((k, i) => (
          <li key={k} className="grid grid-cols-[36px_1fr] gap-3 border-b border-hairline py-4 text-[17px] leading-relaxed text-ink/85 first:pt-0">
            <span className="pt-1 font-mono text-[13px] text-muted">{pad(i + 1)}</span>
            {k}
          </li>
        ))}
      </ol>
    </section>
  );
}

export function CaseStudy({ project: p, next }: { project: Project; next: Project }) {
  const index = PROJECTS.findIndex((x) => x.slug === p.slug);
  const shots = p.screenshots?.length ? p.screenshots : [p.coverImage];
  const briefShot = shots[1];
  const liveShot = shots[2] ?? p.coverImage;
  const more = shots.slice(3);
  const features = p.keyCapabilities?.length ?? 0;
  const facts: { k: string; v: React.ReactNode; sub?: string }[] = [
    { k: 'Project', v: p.title, sub: p.category },
    { k: 'Client', v: p.client ?? 'Own product' },
    { k: 'Stack', v: p.stack.slice(0, 3).join(', ') },
    { k: 'Year', v: p.year, sub: p.status },
    {
      k: 'Live site',
      v: p.href ? (
        <a href={p.href} data-track="live_site" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-leaf">
          {host(p.href)}
        </a>
      ) : (
        'Not public yet'
      ),
    },
  ];

  return (
    <main className="pb-10 pt-28 md:pt-32">
      <header className="mx-5 md:mx-8">
        <div className="flex items-center justify-between text-[15px]">
          <Link href="/projects" className="font-medium text-ink underline underline-offset-[6px] hover:text-leaf">
            All work
          </Link>
          <span className="font-mono text-[13px] text-muted">
            {pad(index + 1)} / {pad(PROJECTS.length)}
          </span>
        </div>
        <h1 className="mt-12 font-display text-[clamp(64px,11vw,176px)] font-semibold leading-[0.85] tracking-[-0.065em] text-ink md:mt-16">{p.title}</h1>
        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <p className="max-w-[26ch] font-display text-[clamp(24px,2.6vw,38px)] font-semibold leading-[1.12] tracking-[-0.035em] text-ink">{p.tagline}</p>
          <p className="shrink-0 font-mono text-[13px] leading-relaxed text-muted md:text-right">
            {p.category}
            <br />
            {p.stack[0]} · {features} features
          </p>
        </div>
      </header>

      <div data-hero-shot className="mx-3 mt-10 rounded-[24px] bg-gradient-to-b from-paper-dark to-[#dcd8cb] px-4 pb-10 pt-12 sm:px-10 sm:pb-16 sm:pt-20 md:mx-8 md:mt-14 md:px-[12%] md:pb-20 md:pt-24">
        <LaptopShot src={p.laptopImage ?? p.coverImage} alt={`${p.title} on a laptop`} sizes="(min-width: 768px) 76vw, 100vw" priority />
      </div>

      <ul aria-label="Project facts" className="mx-5 mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-ink/70 pt-6 md:mx-8 md:grid-cols-5 md:gap-0">
        {facts.map((f, i) => (
          <li key={f.k} className={`${i === 0 ? 'col-span-2 md:col-span-1' : ''} ${i > 0 ? 'md:border-l md:border-hairline md:pl-6' : ''} md:pr-6`}>
            <span className="block font-mono text-[12px] text-muted">{f.k}</span>
            <span className="mt-2 block text-[17px] font-medium text-ink">{f.v}</span>
            {f.sub && <span className="mt-1 block text-[14px] text-muted">{f.sub}</span>}
            {f.k === 'Live site' && p.githubHref && (
              <a href={p.githubHref} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-[14px] text-muted hover:text-ink">
                <Github className="h-3.5 w-3.5" aria-hidden="true" /> Code
              </a>
            )}
          </li>
        ))}
      </ul>

      <Story label="The brief" text={p.problem}>
        {briefShot && (
          <div className="mt-10 rounded-[22px] bg-paper-dark p-3 sm:p-6 md:p-10">
            <BrowserShot src={briefShot} alt={`${p.title} screen`} sizes="(min-width: 768px) 60vw, 100vw" />
          </div>
        )}
      </Story>

      <Story label="My approach" text={p.approach} />

      <section className="mx-3 pt-24 md:mx-8 md:pt-32">
        <div className="mx-2 flex flex-col gap-3 md:mx-0 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-[clamp(44px,6.4vw,96px)] font-semibold leading-none tracking-[-0.055em] text-ink">The live site</h2>
          {p.href && (
            <a href={p.href} data-track="live_site" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[16px] font-semibold text-ink underline underline-offset-[6px] hover:text-leaf">
              Visit {host(p.href)} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
        <div className="mt-8 grid items-center gap-6 rounded-[24px] bg-[#E6EFD3] p-4 sm:p-8 md:grid-cols-[1fr_auto] md:gap-12 md:p-14">
          <BrowserShot src={liveShot} alt={`${p.title} on desktop`} sizes="(min-width: 768px) 65vw, 100vw" />
          {p.phoneImage && <PhoneShot src={p.phoneImage} alt={`${p.title} on a phone`} sizes="260px" className="mx-auto w-[58%] max-w-[260px] md:w-[240px]" />}
        </div>
      </section>

      <section className="mx-5 mt-24 grid gap-10 border-t border-ink/70 pt-8 md:mx-8 md:mt-32 md:grid-cols-2">
        <div>
          <span data-result-number data-count={features} className="block font-display text-[clamp(120px,16vw,240px)] font-semibold leading-[0.8] tracking-[-0.07em] text-leaf">
            {features}
          </span>
          <span className="mt-4 block font-mono text-[13px] text-muted">features, designed and built</span>
        </div>
        <div>
          <h2 className={LABEL}>The result</h2>
          <p className={`mt-5 ${STATEMENT}`}>{p.outcome}</p>
        </div>
      </section>

      <div className="mt-24 space-y-12 md:mt-32">
        <Points label="Key capabilities" items={p.keyCapabilities} />
        <Points label="Technical highlights" items={p.technicalHighlights} />
      </div>

      {more.length > 0 && (
        <section className="mx-3 pt-24 md:mx-8 md:pt-32">
          <div className="mx-2 flex flex-col gap-3 md:mx-0 md:flex-row md:items-end md:justify-between">
            <h2 className="font-display text-[clamp(44px,6.4vw,96px)] font-semibold leading-none tracking-[-0.055em] text-ink">More of the site</h2>
            <p className="text-[16px] text-ink/80">
              {more.length} more {more.length === 1 ? 'screen' : 'screens'} of the live site.
            </p>
          </div>
          <div data-gallery className="mt-8 grid gap-3 md:grid-cols-2">
            {more.map((src, i) => (
              <div key={src} className={`rounded-[22px] bg-paper-dark p-3 sm:p-6 md:p-8 ${more.length % 2 === 1 && i === 0 ? 'md:col-span-2' : ''}`}>
                <BrowserShot src={src} alt={`${p.title} screen ${i + 4}`} sizes={more.length % 2 === 1 && i === 0 ? '100vw' : '50vw'} />
              </div>
            ))}
          </div>
        </section>
      )}

      <Link
        href={`/projects/${next.slug}`}
        data-cursor="View case"
        aria-label={`Next project: ${next.title}`}
        className="group relative mx-3 mt-24 block overflow-hidden rounded-[28px] bg-forest text-paper md:mx-8 md:mt-32"
      >
        <div className="flex items-center justify-between px-6 pt-6 font-mono text-[13px] text-paper/70 md:px-10 md:pt-8">
          <span>Next project</span>
          <span>
            {pad(PROJECTS.findIndex((x) => x.slug === next.slug) + 1)} / {pad(PROJECTS.length)}
          </span>
        </div>
        <div className="flex items-end justify-between gap-6 px-6 pt-10 md:px-10 md:pt-16">
          <span className="font-display text-[clamp(48px,8vw,128px)] font-semibold leading-[0.9] tracking-[-0.06em]">{next.title}</span>
          <span aria-hidden="true" className="mb-2 grid h-14 w-14 shrink-0 place-items-center rounded-full bg-lime text-forest transition-transform group-hover:translate-x-1 md:h-16 md:w-16">
            <ArrowRight className="h-6 w-6" />
          </span>
        </div>
        <div className="mt-10 px-6 md:mt-14 md:px-16">
          <LaptopShot
            src={next.laptopImage ?? next.coverImage}
            sizes="(min-width: 768px) 70vw, 100vw"
            className="mx-auto max-w-[920px] translate-y-[12%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-[6%]"
          />
        </div>
      </Link>
    </main>
  );
}

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS, type Project } from '@/lib/projects';

/** The project after this one, wrapping from last to first. */
export function nextProject(slug: string): Project {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  return PROJECTS[(i + 1) % PROJECTS.length];
}

const pad = (n: number) => String(n).padStart(2, '0');

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-hairline py-10 md:grid-cols-[1fr_2fr] md:gap-10">
      <h2 className="font-display text-[clamp(28px,2.6vw,40px)] font-semibold tracking-[-0.045em] text-ink">{label}</h2>
      <div className="max-w-[62ch] text-[18px] leading-relaxed text-ink/80">{children}</div>
    </section>
  );
}

export function CaseStudy({ project: p, next }: { project: Project; next: Project }) {
  const gallery = p.screenshots?.length ? p.screenshots : [p.coverImage];
  const index = PROJECTS.findIndex((x) => x.slug === p.slug);
  const meta: [string, string][] = [
    ['Client', p.client ?? 'Personal product'],
    ['Year', p.year],
    ['Status', p.status],
    ['Category', p.category],
  ];

  return (
    <main className="pb-10 pt-28 md:pt-32">
      <header className="mx-3 overflow-hidden rounded-[28px] bg-forest px-6 pb-10 pt-8 text-paper md:mx-6 md:px-10 md:pb-14 md:pt-10">
        <div className="flex justify-between font-mono text-[13px] text-paper/65">
          <Link href="/projects" className="hover:text-lime">
            ← All work
          </Link>
          <span>
            {pad(index + 1)} / {pad(PROJECTS.length)}
          </span>
        </div>
        <h1 className="mt-16 font-display text-[clamp(56px,10vw,160px)] font-semibold leading-[0.88] tracking-[-0.06em]">{p.title}</h1>
        <p className="mt-6 max-w-[48ch] text-[clamp(18px,1.6vw,24px)] leading-snug text-paper/85">{p.tagline}</p>
        <div className="mt-10 grid gap-6 border-t border-paper/15 pt-6 md:grid-cols-[repeat(4,auto)_1fr] md:items-end md:gap-10">
          {meta.map(([k, v]) => (
            <div key={k}>
              <p className="font-mono text-[12px] text-paper/55">{k}</p>
              <p className="mt-1 text-[16px] font-medium">{v}</p>
            </div>
          ))}
          <div className="flex flex-wrap gap-3 md:justify-end">
            {p.href && (
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-sm font-semibold text-forest"
              >
                Live site <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {p.githubHref && (
              <a
                href={p.githubHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-paper/25 px-5 py-2.5 text-sm font-semibold"
              >
                <Github className="h-4 w-4" aria-hidden="true" /> Code
              </a>
            )}
          </div>
        </div>
      </header>

      <div data-gallery className="mx-3 mt-3 grid gap-3 md:mx-6 md:grid-cols-2">
        {gallery.map((src, i) => (
          <div key={src} className={`relative overflow-hidden rounded-[24px] bg-paper-dark ${i === 0 ? 'aspect-[16/9] md:col-span-2' : 'aspect-[4/3]'}`}>
            <Image src={src} alt={`${p.title} screenshot ${i + 1}`} fill sizes={i === 0 ? '100vw' : '50vw'} className="object-cover object-top" priority={i === 0} />
          </div>
        ))}
      </div>

      <div className="mx-5 mt-16 md:mx-8">
        <ul aria-label="Stack" className="mb-10 flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <li key={s} className="rounded-full border border-hairline bg-white px-3.5 py-1.5 text-[14px] text-ink">
              {s}
            </li>
          ))}
        </ul>
        <Row label="Overview">
          <p>{p.description}</p>
        </Row>
        <Row label="Problem">
          <p>{p.problem}</p>
        </Row>
        <Row label="Approach">
          <p>{p.approach}</p>
        </Row>
        {p.keyCapabilities?.length ? (
          <Row label="Key capabilities">
            <ul className="space-y-3">
              {p.keyCapabilities.map((k) => (
                <li key={k} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-leaf" />
                  {k}
                </li>
              ))}
            </ul>
          </Row>
        ) : null}
        {p.technicalHighlights?.length ? (
          <Row label="Technical highlights">
            <ul className="space-y-3">
              {p.technicalHighlights.map((k) => (
                <li key={k} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-leaf" />
                  {k}
                </li>
              ))}
            </ul>
          </Row>
        ) : null}
        <Row label="Outcome">
          <p>{p.outcome}</p>
        </Row>
      </div>

      <Link
        href={`/projects/${next.slug}`}
        data-cursor="View case"
        className="group mx-3 mt-16 flex items-center justify-between gap-6 rounded-[28px] bg-paper-dark px-6 py-10 md:mx-6 md:px-10 md:py-14"
      >
        <span>
          <span className="block font-mono text-[13px] text-muted">Next project</span>
          <span className="mt-2 block font-display text-[clamp(40px,6vw,96px)] font-semibold leading-none tracking-[-0.055em] text-ink">
            {next.title}
          </span>
        </span>
        <span
          aria-hidden="true"
          className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-forest text-lime transition-transform group-hover:translate-x-1"
        >
          <ArrowRight className="h-6 w-6" />
        </span>
      </Link>
    </main>
  );
}

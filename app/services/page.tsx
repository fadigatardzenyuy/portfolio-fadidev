import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Braces } from 'lucide-react';

import { PageHeader } from '@/components/site/page-header';
import { ServiceShowcase } from '@/components/site/service-showcase';
import { COPY, FAQ, PHASES } from '@/lib/copy';
import { BADGE, CONTACT } from '@/lib/profile';
import { getProjectBySlug, PROJECTS } from '@/lib/projects';
import { SERVICES } from '@/lib/services';
import { TECH_ICONS as ICONS } from '@/lib/tech-icons';
import { listJoin, stackUsage } from '@/lib/stack';

export const metadata: Metadata = {
  title: 'Services',
  description: 'UI/UX design, frontend engineering, full-stack products, design systems and mentoring, by Abdul Fadiga.',
  alternates: { canonical: '/services' },
};

const pad = (n: number) => String(n).padStart(2, '0');
const PANEL_BG = ['bg-[#C9DDF5]', 'bg-[#E9D9C2]', 'bg-[#C8E3D2]', 'bg-[#E6EFD3]', 'bg-paper-dark'];
const H2 = 'font-display text-[clamp(40px,5.6vw,84px)] font-semibold leading-none tracking-[-0.05em] text-ink';

export default function ServicesPage() {
  const total = pad(SERVICES.length);
  return (
    <main className="pb-10">
      <PageHeader title="Five services, one person." intro={COPY.servicesIntro} />

      <ul aria-label="Services at a glance" className="mx-5 mt-20 grid border-t border-ink/70 sm:grid-cols-2 md:mx-8 lg:grid-cols-5">
        {SERVICES.map((s, i) => (
          <li key={s.slug} className={`border-hairline py-5 lg:pr-5 ${i > 0 ? 'lg:border-l lg:pl-5' : ''}`}>
            <a href={`#${s.slug}`} className="group block">
              <span className="font-mono text-[13px] text-muted">{pad(i + 1)}</span>
              <span className="mt-2 block font-display text-[22px] font-semibold tracking-[-0.02em] text-ink group-hover:text-leaf">{s.title}</span>
              <span className="mt-1 block font-mono text-[12px] text-muted">{s.timing}</span>
            </a>
          </li>
        ))}
      </ul>

      {SERVICES.map((s, i) => {
        const project = s.project ? getProjectBySlug(s.project) : undefined;
        const label = `${pad(i + 1)} / ${total} · ${project?.title ?? s.photoLabel ?? s.title}`;
        return (
          <section
            key={s.slug}
            id={s.slug}
            aria-labelledby={`${s.slug}-title`}
            className="mx-5 grid scroll-mt-28 gap-8 border-hairline pt-16 md:mx-8 md:pt-24 lg:grid-cols-[1fr_1fr] lg:gap-16 [&+&]:mt-16 [&+&]:border-t lg:[&+&]:mt-24"
          >
            <ServiceShowcase
              label={label}
              bg={PANEL_BG[i % PANEL_BG.length]}
              project={project}
              photo={project ? undefined : { src: s.image, alt: s.photo?.alt ?? '', position: s.photo?.position }}
            />
            <div className="lg:self-center">
              <span className="font-mono text-[13px] text-muted">
                {pad(i + 1)} / {total}
              </span>
              <h2 id={`${s.slug}-title`} className="mt-4 font-display text-[clamp(44px,5.6vw,88px)] font-semibold leading-[0.95] tracking-[-0.055em] text-ink">
                {s.title}
              </h2>
              <p className="mt-5 max-w-[44ch] text-[19px] leading-relaxed text-ink/80">{s.desc}</p>

              <dl className="mt-8 grid border-t border-hairline sm:grid-cols-2">
                <div className="border-b border-hairline py-4 sm:border-b-0 sm:pr-6">
                  <dt className="font-mono text-[12px] text-muted">Timing</dt>
                  <dd className="mt-2 text-[16px] font-medium text-ink">{s.timing}</dd>
                </div>
                <div className="py-4 sm:border-l sm:border-hairline sm:pl-6">
                  <dt className="font-mono text-[12px] text-muted">Built on</dt>
                  <dd className="mt-2 text-[16px] font-medium text-ink">{s.tools.join(', ')}</dd>
                </div>
              </dl>

              <ul aria-label={`What you get with ${s.title}`} className="mt-4 grid gap-x-8 gap-y-3 border-t border-hairline pt-6 sm:grid-cols-2">
                {s.deliverables.map((d) => (
                  <li key={d} className="flex gap-3 text-[16px] leading-snug text-ink/85">
                    <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-leaf" />
                    {d}
                  </li>
                ))}
              </ul>

              <Link
                href="/contact"
                aria-label={`Ask about ${s.title}`}
                className="group mt-8 inline-flex items-center gap-3 rounded-full bg-ink py-1.5 pl-5 pr-1.5 text-[15px] font-semibold text-paper hover:bg-forest"
              >
                Ask about {s.title.toLowerCase().replace('ui/ux', 'UI/UX')}
                <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-full bg-lime text-forest transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </div>
          </section>
        );
      })}

      <section aria-labelledby="stack" className="px-5 pt-28 md:px-8 md:pt-36">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 id="stack" className={H2}>
            Built on what you can run
          </h2>
          <p className="max-w-[380px] text-[17px] leading-relaxed text-muted md:text-right">{COPY.stackBlurb}</p>
        </div>
        <ul aria-label="Tools across my projects" className="mt-10 border-t border-ink/70">
          {stackUsage(PROJECTS, 8).map((c) => {
            const Icon = ICONS[c.tech] ?? Braces;
            return (
              <li key={c.tech} className="grid grid-cols-[28px_1fr_auto] items-center gap-x-4 gap-y-1 border-b border-hairline py-5 md:grid-cols-[28px_1.1fr_2fr_auto] md:gap-x-6">
                <Icon className="h-5 w-5 text-forest" aria-hidden="true" />
                <span className="font-display text-[clamp(22px,2vw,30px)] font-semibold tracking-[-0.035em] text-ink">{c.tech}</span>
                <span className="col-span-3 col-start-2 row-start-2 text-[15px] text-muted md:col-span-1 md:col-start-3 md:row-start-1">
                  Used in {listJoin(c.usedIn)}
                </span>
                <span className="col-start-3 row-start-1 font-mono text-[12px] text-muted md:col-start-4">
                  {c.count} {c.count === 1 ? 'project' : 'projects'}
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="process-row" className="px-5 pt-28 md:px-8 md:pt-36">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 id="process-row" className={H2}>
            How a project runs
          </h2>
          <p className="max-w-[380px] text-[17px] leading-relaxed text-muted md:text-right">{COPY.processBlurb}</p>
        </div>
        <ol className="mt-10 grid border-t border-ink/70 sm:grid-cols-2 lg:grid-cols-4">
          {PHASES.map((p, i) => (
            <li key={p.title} data-phase className={`border-hairline py-6 lg:pr-6 ${i > 0 ? 'lg:border-l lg:pl-6' : ''} max-lg:border-b`}>
              <span className="font-mono text-[12px] text-muted">
                {pad(i + 1)} · {p.when}
              </span>
              <h3 className="mt-3 font-display text-[28px] font-semibold tracking-[-0.04em] text-ink">{p.title}</h3>
              <p className="mt-2 max-w-[32ch] text-[16px] leading-relaxed text-muted">{p.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="contact" aria-labelledby="quote-title" className="mx-3 mt-28 rounded-[28px] bg-forest p-8 text-paper md:mx-8 md:mt-36 md:p-12">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div className="flex flex-col">
            {/* DRAFT copy for Abdul to confirm. */}
            <h2 id="quote-title" className="font-display text-[clamp(40px,5vw,72px)] font-semibold leading-[0.98] tracking-[-0.05em]">
              A clear plan and price, <span className="text-lime">agreed up front.</span>
            </h2>
            <div className="mt-10 flex flex-wrap items-center gap-6 lg:mt-auto lg:pt-16">
              <Link href="/contact" className="group flex items-center gap-3 rounded-full bg-lime py-1.5 pl-5 pr-1.5 text-[15px] font-semibold text-forest">
                Tell me about your project
                <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-full bg-forest text-lime transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
              <a href={`mailto:${CONTACT.email}`} className="text-[15px] font-semibold underline underline-offset-4 hover:text-lime">
                {CONTACT.email}
              </a>
            </div>
            <p className="mt-6 flex items-center gap-2 font-mono text-[13px] text-paper/75">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-lime" />
              {BADGE.availability}
            </p>
          </div>
          <dl>
            {FAQ.slice(0, 4).map((f) => (
              <div key={f.q} className="border-t border-paper/15 py-5 first:border-t-0 first:pt-0 lg:first:border-t lg:first:pt-5">
                <dt className="text-[17px] font-semibold">{f.q}</dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-paper/75">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </main>
  );
}

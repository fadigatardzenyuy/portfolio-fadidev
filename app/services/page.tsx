import type { Metadata } from 'next';
import Image from 'next/image';
import { SERVICES } from '@/lib/services';
import { PROJECTS } from '@/lib/projects';
import { stackCounts } from '@/lib/stack';
import { COPY } from '@/lib/copy';
import { PageHeader } from '@/components/site/page-header';
import { Process } from '@/components/home/process';
import { Cta } from '@/components/home/cta';

export const metadata: Metadata = {
  title: 'Services',
  description: 'UI/UX design, frontend engineering, full-stack products, design systems and mentoring, by Abdul Fadiga.',
  alternates: { canonical: '/services' },
};

const pad = (n: number) => String(n).padStart(2, '0');
const CARD_BG = ['bg-lime', 'bg-paper-dark', 'bg-forest', 'bg-[#E6EFD3]', 'bg-ink'];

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
              <span className="mt-1 block font-mono text-[12px] text-muted">{s.tools.join(' · ')}</span>
            </a>
          </li>
        ))}
      </ul>

      {SERVICES.map((s, i) => (
        <section key={s.slug} id={s.slug} aria-labelledby={`${s.slug}-title`} className="grid scroll-mt-28 gap-10 px-5 pt-24 md:px-8 md:pt-32 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div className={`relative aspect-[5/4] overflow-hidden rounded-[24px] p-6 md:p-10 ${CARD_BG[i % CARD_BG.length]} ${i % 2 ? 'lg:order-2' : ''}`}>
            <div className="relative h-full w-full overflow-hidden rounded-[14px] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.45)]">
              <Image src={s.image} alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover object-top" />
            </div>
          </div>
          <div className="border-t border-ink/70 pt-6">
            <span className="font-mono text-[13px] text-muted">
              {pad(i + 1)} / {total}
            </span>
            <h2 id={`${s.slug}-title`} className="mt-6 font-display text-[clamp(44px,5.6vw,88px)] font-semibold leading-[0.95] tracking-[-0.055em] text-ink">
              {s.title}
            </h2>
            <p className="mt-6 max-w-[44ch] text-[19px] leading-relaxed text-ink/80">{s.desc}</p>
            <ul aria-label={`${s.title} tools`} className="mt-8 flex flex-wrap gap-2">
              {s.tools.map((t) => (
                <li key={t} className="rounded-full border border-hairline bg-white px-3.5 py-1.5 text-[14px] text-ink">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section aria-labelledby="stack" className="px-5 pt-28 md:px-8 md:pt-36">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 id="stack" className="font-display text-[clamp(40px,5.6vw,84px)] font-semibold leading-none tracking-[-0.05em] text-ink">
            Built on what you can run
          </h2>
          <p className="max-w-[380px] text-[17px] leading-relaxed text-muted md:text-right">{COPY.stackBlurb}</p>
        </div>
        <ul className="mt-10 grid gap-px overflow-hidden rounded-[24px] border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
          {stackCounts(PROJECTS).map((c) => (
            <li key={c.tech} className="flex items-baseline justify-between gap-4 bg-white px-6 py-5">
              <span className="font-display text-[20px] font-semibold tracking-[-0.02em] text-ink">{c.tech}</span>
              <span className="font-mono text-[12px] text-muted">
                {c.count} {c.count === 1 ? 'project' : 'projects'}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <Process />
      <Cta />
    </main>
  );
}

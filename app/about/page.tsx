import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { BADGE, EXPERIENCE, TOOLS, VALUES } from '@/lib/profile';
import { PROJECTS } from '@/lib/projects';
import { COPY } from '@/lib/copy';
import { PageHeader } from '@/components/site/page-header';
import { Testimonials } from '@/components/home/testimonials';
import { Cta } from '@/components/home/cta';
import { Pattern } from '@/components/home/pattern';
import { BrowserShot } from '@/components/site/browser-shot';

export const metadata: Metadata = {
  title: 'About',
  description: 'Abdul Fadiga designs web products, then builds and runs them: full-stack & DevOps engineer in Bamenda, Cameroon, and co-founder & CTO of Zigex.',
  alternates: { canonical: '/about' },
};

const pad = (n: number) => String(n).padStart(2, '0');
const H2 = 'font-display text-[clamp(40px,5.6vw,84px)] font-semibold leading-none tracking-[-0.05em] text-ink';

// Placeholders until Abdul sends photos of himself at work.
const BEHIND = ['/projects/zigex/features.png', '/projects/camland/map.png', '/projects/logistics-tracking/corridors.png'];

export default function AboutPage() {
  return (
    <main className="pb-10">
      <PageHeader title={COPY.aboutRest} intro={COPY.aboutBody} />

      <section className="mt-16 grid gap-8 px-5 md:px-8 lg:grid-cols-[0.6fr_1.6fr]">
        <ul className="space-y-1 font-mono text-[13px] text-muted">
          <li className="text-ink">{BADGE.name}</li>
          <li>{BADGE.role}</li>
          <li>{BADGE.location}</li>
          <li className="pt-4">{PROJECTS.length} products in the portfolio</li>
          <li>{TOOLS.length} core tools</li>
        </ul>
        <div className="relative aspect-[16/10] overflow-hidden rounded-[24px] bg-forest">
          <Pattern id="about-ndop" className="absolute inset-0 h-full w-full text-lime/15" />
          <Image
            src="/badge/hero-cutout.png"
            alt="Abdul Fadiga"
            fill
            priority
            sizes="(min-width: 1024px) 66vw, 100vw"
            className="object-contain object-bottom"
          />
        </div>
      </section>

      <section aria-labelledby="one-person" className="grid gap-10 px-5 pt-28 md:px-8 md:pt-36 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <h2 id="one-person" className={H2}>
            One person, start to finish
          </h2>
          <p className="mt-6 max-w-[44ch] text-[17px] leading-relaxed text-muted">{COPY.aboutOnePerson}</p>
        </div>
        <ol className="border-t border-ink/70">
          {EXPERIENCE.map((e) => (
            <li key={e.org} className="grid gap-2 border-b border-hairline py-6 md:grid-cols-[1fr_auto]">
              <div>
                <h3 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-ink">
                  {e.role}, {e.org.split(' — ')[0]}
                </h3>
                <p className="mt-1.5 max-w-[60ch] text-[15px] leading-relaxed text-muted">{e.summary}</p>
              </div>
              <span className="font-mono text-[13px] text-muted">{e.period}</span>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="values" className="px-5 pt-28 md:px-8 md:pt-36">
        <h2 id="values" className={H2}>
          What I hold to
        </h2>
        <ol className="mt-12 border-t border-ink/70">
          {VALUES.map((v, i) => (
            <li key={v.title} className="grid gap-3 border-b border-hairline py-8 md:grid-cols-[120px_1.3fr_1fr] md:items-baseline md:gap-8">
              <span className="font-mono text-[13px] text-muted">
                {pad(i + 1)} / {pad(VALUES.length)}
              </span>
              <h3 className="font-display text-[clamp(30px,3.6vw,52px)] font-semibold leading-none tracking-[-0.05em] text-ink">{v.title}</h3>
              <p className="max-w-[40ch] text-[17px] leading-relaxed text-muted md:text-right">{v.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="behind" className="px-5 pt-28 md:px-8 md:pt-36">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 id="behind" className={H2}>
            Behind the work
          </h2>
          <div className="max-w-[380px] md:text-right">
            <p className="text-[17px] leading-relaxed text-muted">{COPY.behindTheWork}</p>
            <Link href="/projects" className="mt-2 inline-block text-[15px] font-semibold text-ink underline underline-offset-4 hover:text-leaf">
              See the work
            </Link>
          </div>
        </div>
        <div className="mt-12 grid gap-3 md:grid-cols-3">
          {BEHIND.map((src, i) => (
            <div key={src} className={`flex aspect-[4/5] items-center rounded-[24px] bg-paper-dark p-4 ${i === 1 ? 'md:mt-20' : ''}`}>
              <BrowserShot src={src} sizes="(min-width: 768px) 33vw, 100vw" />
            </div>
          ))}
        </div>
      </section>

      <Testimonials />
      <Cta />
    </main>
  );
}

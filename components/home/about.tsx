import Image from 'next/image';
import { BIO, EXPERIENCE } from '@/lib/profile';
import { SectionLabel } from '@/components/site/section-label';

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="px-5 pt-28 md:px-10 md:pt-36">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <SectionLabel>About</SectionLabel>
          <h2 id="about-heading" className="mt-4 font-display text-[clamp(36px,5vw,72px)] font-semibold leading-none tracking-[-0.045em] text-forest">
            Hi, I&apos;m Abdul
          </h2>
          <div className="relative mt-8 aspect-[4/5] max-w-[360px] overflow-hidden rounded-[24px] bg-lime">
            <Image src="/badge/portrait-cutout.png" alt="Abdul Fadiga" fill sizes="360px" className="object-contain object-bottom" />
          </div>
        </div>
        <div className="lg:pt-24">
          <p className="font-display text-[clamp(22px,2.4vw,34px)] font-medium leading-snug tracking-[-0.02em] text-ink">{BIO}</p>
          <ol className="mt-12 border-t border-hairline">
            {EXPERIENCE.map((e) => (
              <li key={e.org} className="grid gap-2 border-b border-hairline py-6 md:grid-cols-[180px_1fr]">
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted">{e.period}</span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-forest">{e.role}</h3>
                  <p className="text-sm text-muted">{e.org}</p>
                  <p className="mt-3 leading-relaxed text-ink/80">{e.summary}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

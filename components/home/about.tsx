import Image from 'next/image';
import { COPY } from '@/lib/copy';

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="px-5 pt-28 md:px-8 md:pt-36">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <div data-reveal className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-paper-dark">
          <Image src="/badge/hero.jpg" alt="Abdul Fadiga" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-[50%_25%]" />
        </div>
        <div>
          <h2 id="about-heading" className="font-display text-[clamp(44px,5.6vw,84px)] font-semibold leading-[0.98] tracking-[-0.05em] text-ink">
            {COPY.aboutLead}{' '}
            <span data-tone="muted" className="text-muted">
              {COPY.aboutRest}
            </span>
          </h2>
          <p className="mt-8 max-w-[52ch] text-[18px] leading-relaxed text-ink/85">{COPY.aboutBody}</p>
        </div>
      </div>
    </section>
  );
}

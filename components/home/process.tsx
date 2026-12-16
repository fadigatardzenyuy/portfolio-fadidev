import Image from 'next/image';
import { COPY, PHASES } from '@/lib/copy';

const pad = (n: number) => String(n).padStart(2, '0');

// Bento like the reference: photo · dark / white · photo. Photos are placeholders until Abdul sends his own.
const CARDS = [
  { span: 'lg:col-span-7', theme: 'photo', image: '/projects/zigex/community.png' },
  { span: 'lg:col-span-5', theme: 'dark' },
  { span: 'lg:col-span-5', theme: 'light' },
  { span: 'lg:col-span-7', theme: 'photo', image: '/projects/camland/map-view.png' },
] as const;

export function Process() {
  return (
    <section aria-labelledby="process-heading" className="px-5 pt-28 md:px-8 md:pt-36">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2 id="process-heading" data-reveal-words className="font-display text-[clamp(44px,6.4vw,96px)] font-semibold leading-none tracking-[-0.05em] text-ink">
          {COPY.processTitle}
        </h2>
        <p className="max-w-[380px] text-[17px] leading-relaxed text-muted md:text-right">{COPY.processBlurb}</p>
      </div>

      <div className="mt-12 grid gap-3 lg:grid-cols-12">
        {PHASES.map((p, i) => {
          const card = CARDS[i];
          const onPhoto = card.theme === 'photo';
          const dark = card.theme === 'dark' || onPhoto;
          return (
            <article
              key={p.title}
              data-phase
              data-reveal
              className={`relative flex min-h-[380px] flex-col overflow-hidden rounded-[24px] p-7 md:min-h-[460px] md:p-9 ${card.span} ${
                card.theme === 'dark' ? 'bg-forest text-paper' : card.theme === 'light' ? 'border border-hairline bg-white text-ink' : 'bg-ink text-paper'
              }`}
            >
              {card.theme === 'photo' && (
                <>
                  <Image src={card.image} alt="" fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover object-top" />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/10" />
                </>
              )}
              <div className={`relative flex justify-between font-mono text-[13px] ${dark ? 'text-paper/75' : 'text-muted'}`}>
                <span>{pad(i + 1)}</span>
                <span>{p.when}</span>
              </div>
              <div className="relative mt-auto">
                <h3 className="font-display text-[clamp(40px,4.4vw,64px)] font-semibold leading-none tracking-[-0.055em]">{p.title}</h3>
                <p className={`mt-4 max-w-[44ch] text-[17px] leading-relaxed ${dark ? 'text-paper/85' : 'text-muted'}`}>{p.desc}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

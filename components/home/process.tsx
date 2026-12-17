import { BrowserShot } from '@/components/site/browser-shot';
import { ServiceVisual } from '@/components/site/service-visual';
import { COPY, PHASES } from '@/lib/copy';

const pad = (n: number) => String(n).padStart(2, '0');

// Bento like the reference: picture · dark / white · picture. Each picture is a real screen matched to its step,
// shown whole in a browser frame so the card's text never sits on top of a busy screenshot.
const CARDS = [
  { span: 'lg:col-span-7', theme: 'shot', image: '/projects/zigex/journey.png' }, // Understand: the user journey, mapped
  { span: 'lg:col-span-5', theme: 'dark' },
  {
    span: 'lg:col-span-5',
    theme: 'light',
    photo: { src: '/process/workstation.jpg', alt: 'Abdul coding at his workstation', position: '55% 66%' },
  }, // Build: Abdul at his desk
  { span: 'lg:col-span-7', theme: 'shot', image: '/projects/rinork/home.png' }, // Launch & support: a site he deployed and runs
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
          const dark = card.theme !== 'light';
          return (
            <article
              key={p.title}
              data-phase
              data-reveal
              className={`relative flex min-h-[380px] flex-col overflow-hidden rounded-[24px] p-7 md:min-h-[460px] md:p-9 ${card.span} ${
                card.theme === 'dark' ? 'bg-forest text-paper' : card.theme === 'light' ? 'border border-hairline bg-white text-ink' : 'bg-ink text-paper'
              }`}
            >

              <div className={`relative flex justify-between font-mono text-[13px] ${dark ? 'text-paper/75' : 'text-muted'}`}>
                <span>{pad(i + 1)}</span>
                <span>{p.when}</span>
              </div>
              {card.theme === 'shot' && (
                // Runs off the right edge, like the project cards.
                <div className="group relative -mr-12 ml-[4%] mt-8 mb-10 md:-mr-20">
                  <BrowserShot
                    src={card.image}
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1"
                  />
                </div>
              )}
              {'photo' in card && (
                <div className="mt-7 mb-9">
                  <ServiceVisual image={card.photo.src} photo={{ alt: card.photo.alt, position: card.photo.position }} sizes="(min-width: 1024px) 40vw, 100vw" photoClassName="aspect-[4/3] w-full" />
                </div>
              )}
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

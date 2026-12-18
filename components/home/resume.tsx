import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BADGE, EDUCATION, EXPERIENCE, TOOLS } from '@/lib/profile';
import { COPY } from '@/lib/copy';

const ROW = 'grid gap-2 border-b border-hairline py-6 md:grid-cols-[120px_1fr_auto] md:gap-6';
const LABEL = 'font-mono text-[13px] text-muted';

export function Resume() {
  return (
    <section aria-labelledby="resume-heading" className="px-5 pt-28 md:px-8 md:pt-36">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2 id="resume-heading" data-reveal-words className="font-display text-[clamp(44px,6.4vw,96px)] font-semibold leading-none tracking-[-0.05em] text-ink">
          My résumé
        </h2>
        <p className="max-w-[380px] text-[17px] leading-relaxed text-muted md:text-right">{COPY.resumeBlurb}</p>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-[0.85fr_1.2fr] lg:gap-14">
        <div data-reveal className="flex flex-col rounded-[24px] bg-forest p-6 text-paper md:p-11">
          <p className="font-mono text-[13px] text-paper/70">{BADGE.name}</p>
          <p className="mt-4 font-display text-[clamp(28px,2.6vw,40px)] font-semibold leading-[1.08] tracking-[-0.035em]">{COPY.resumeCardLine}</p>
          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-4">
            <Link href="/resume" data-track="cv_download" className="group flex items-center gap-3 rounded-full bg-lime py-1.5 pl-5 pr-1.5 text-sm font-semibold text-forest">
              Download CV
              <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-full bg-forest text-lime transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
            <Link href="/resume" className="text-sm font-semibold underline underline-offset-4 hover:text-lime">
              View in browser
            </Link>
          </div>
          <p className="mt-auto pt-10 font-mono text-[13px] text-paper/60">1 page · {BADGE.location}</p>
        </div>

        <div className="border-t border-ink/70">
          {EXPERIENCE.map((e, i) => (
            <div key={e.org} data-reveal className={ROW}>
              <span className={LABEL}>{i === 0 ? 'Now' : 'Also'}</span>
              <div>
                <h3 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-ink">
                  {e.role}, {e.org.split(' — ')[0]}
                </h3>
                <p className="mt-1.5 max-w-[60ch] text-[15px] leading-relaxed text-muted">{e.summary}</p>
              </div>
              <span className={LABEL}>{e.period}</span>
            </div>
          ))}
          <div className={ROW}>
            <span className={LABEL}>Education</span>
            <div>
              <h3 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-ink">{EDUCATION.degree}</h3>
              <p className="mt-1.5 text-[15px] text-muted">{EDUCATION.school}</p>
            </div>
            <span className={LABEL}>{EDUCATION.period}</span>
          </div>
          <div className={ROW}>
            <span className={LABEL}>Tools</span>
            <ul aria-label="Tools" className="flex flex-wrap gap-2 md:col-span-2">
              {TOOLS.map((t) => (
                <li key={t} className="rounded-full border border-hairline bg-white px-3.5 py-1.5 text-[14px] text-ink">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

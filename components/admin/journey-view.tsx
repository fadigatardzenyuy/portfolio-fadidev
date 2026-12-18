import Link from 'next/link';

import { EVENTS, type EventName } from '@/lib/analytics/core';
import { CONVERSIONS, type JourneyVisit } from '@/lib/analytics/queries';
import { duration, place, plural, when } from './format';

const CARD = 'rounded-[20px] border border-hairline bg-white p-6';

/** Everything one ref link led to: each visit, newest first, page by page. */
export function JourneyView({ refName, visits }: { refName: string; visits: JourneyVisit[] }) {
  const steps = visits.flatMap((v) => v.steps);
  const pages = steps.filter((s) => s.type === 'pageview').length;
  const inTouch = steps.some((s) => CONVERSIONS.includes(s.name));
  const facts: [string, string | number][] = [
    ['Visits', visits.length],
    ['Pages viewed', pages],
    ['Got in touch', inTouch ? 'Yes' : 'Not yet'],
    ['Last opened', visits[0] ? when(visits[0].start) : '–'],
  ];

  return (
    <div className="mx-auto max-w-[900px]">
      <Link href="/admin" className="font-mono text-[12px] text-muted hover:text-ink">
        ← Back to the dashboard
      </Link>
      <h1 className="mt-3 font-display text-[clamp(32px,4vw,48px)] font-semibold leading-none tracking-[-0.05em] text-ink">
        Ref link: {refName}
      </h1>

      <ul aria-label="Summary" className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map(([label, value]) => (
          <li key={label} className={CARD}>
            <span className="font-mono text-[12px] text-muted">{label}</span>
            <span className="mt-2 block font-display text-[28px] font-semibold leading-tight tracking-[-0.04em] text-ink">{value}</span>
          </li>
        ))}
      </ul>

      {visits.length === 0 ? (
        <p className={`${CARD} mt-4 text-[15px] text-muted`}>Not opened yet. You&apos;ll see each visit here, and get an email when it is first opened.</p>
      ) : (
        <div className="mt-4 space-y-4">
          {visits.map((v) => (
            <article key={v.start} className={CARD}>
              <header className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-[20px] font-semibold tracking-[-0.03em] text-ink">{when(v.start)}</h2>
                <span className="font-mono text-[12px] text-muted">
                  {[place(v.city, v.country), `${v.device}, ${v.browser}`, v.referrer && `from ${v.referrer}`].filter(Boolean).join(' · ')}
                </span>
              </header>
              <ol className="mt-4 space-y-1 border-l-2 border-hairline pl-4 text-[14px]">
                {v.steps.map((s, i) => (
                  <li key={`${s.ts}-${i}`} className="flex flex-wrap items-baseline justify-between gap-x-4 py-1">
                    {s.type === 'event' ? (
                      <strong className="font-semibold text-ink">{EVENTS[s.name as EventName] ?? s.name}</strong>
                    ) : (
                      <span className="text-ink">{s.path}</span>
                    )}
                    <span className="font-mono text-[12px] text-muted">
                      {s.type === 'pageview' && s.seconds !== null ? `${duration(s.seconds)} · ` : ''}
                      {new Date(s.ts).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </li>
                ))}
              </ol>
              <p className="mt-3 font-mono text-[12px] text-muted">{plural(v.steps.filter((s) => s.type === 'pageview').length, 'page')}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

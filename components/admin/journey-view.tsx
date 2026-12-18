import Link from 'next/link';

import { EVENTS, type EventName } from '@/lib/analytics/core';
import { CONVERSIONS, type JourneyVisit } from '@/lib/analytics/queries';
import { duration, place, plural, when } from './format';
import { Empty, PANEL, RULE } from './ui';

const time = (iso: string) => new Date(iso).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

/** Everything one ref link led to: a summary, then each visit, newest first, page by page. */
export function JourneyView({ refName, visits }: { refName: string; visits: JourneyVisit[] }) {
  const steps = visits.flatMap((v) => v.steps);
  const pages = steps.filter((s) => s.type === 'pageview').length;
  const inTouch = steps.some((s) => CONVERSIONS.includes(s.name));
  const facts: [string, string | number][] = [
    ['Visits', visits.length],
    ['Pages viewed', pages],
    ['Got in touch', inTouch ? 'Yes' : 'Not yet'],
    ['Last opened', visits[0] ? when(visits[0].start) : 'Not yet'],
  ];

  return (
    <div className="space-y-5">
      <Link href="/admin/refs" className="inline-block text-[14px] font-medium text-forest underline-offset-4 hover:underline">
        Back to all ref links
      </Link>

      <ul aria-label="Summary" className={`${PANEL} grid grid-cols-2 lg:grid-cols-4`}>
        {facts.map(([label, value], i) => (
          <li key={label} className={`px-5 py-5 ${i % 2 ? 'border-l' : ''} ${i > 1 ? 'border-t lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''} ${RULE}`}>
            <span className="block text-[13px] font-medium text-muted">{label}</span>
            <span className="mt-1.5 block font-display text-[26px] font-semibold leading-tight tracking-[-0.03em] text-ink tabular-nums">{value}</span>
          </li>
        ))}
      </ul>

      {visits.length === 0 ? (
        <div className={`${PANEL} px-5 py-4`}>
          <Empty>Not opened yet. You&apos;ll see each visit to the {refName} link here, and get an email when it&apos;s first opened.</Empty>
        </div>
      ) : (
        visits.map((v) => {
          const views = v.steps.filter((s) => s.type === 'pageview').length;
          return (
            <article key={v.start} className={PANEL}>
              <header className={`flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b ${RULE} px-5 py-3.5`}>
                <h2 className="text-[15px] font-semibold text-ink">{when(v.start)}</h2>
                <p className="flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-muted">
                  <span>{place(v.city, v.country)}</span>
                  <span className="capitalize">
                    {v.device}, {v.browser}
                  </span>
                  <span>{v.referrer ? `From ${v.referrer}` : 'Opened directly'}</span>
                  <span>{plural(views, 'page')}</span>
                </p>
              </header>
              <ol className="px-5 py-3">
                {v.steps.map((s, i) => {
                  const moment = s.type === 'event';
                  return (
                    <li key={`${s.ts}-${i}`} className="grid grid-cols-[52px_14px_minmax(0,1fr)_auto] items-center gap-3 py-1.5 text-[14px]">
                      <span className="tabular-nums text-muted">{time(s.ts)}</span>
                      <span aria-hidden="true" className={`mx-auto block rounded-full ${moment ? 'h-2.5 w-2.5 bg-lime ring-2 ring-forest' : 'h-2 w-2 bg-leaf'}`} />
                      {moment ? <strong className="font-semibold text-ink">{EVENTS[s.name as EventName] ?? s.name}</strong> : <span className="truncate text-ink">{s.path}</span>}
                      <span className="tabular-nums text-muted">{!moment && s.seconds !== null ? duration(s.seconds) : ''}</span>
                    </li>
                  );
                })}
              </ol>
            </article>
          );
        })
      )}
    </div>
  );
}

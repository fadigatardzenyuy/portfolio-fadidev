import Link from 'next/link';

import { EVENTS, type EventName } from '@/lib/analytics/core';
import type { Dashboard } from '@/lib/analytics/queries';
import { country, percent, place, when } from './format';
import { Trend } from './trend';
import { Empty, NUM, Panel, RULE, TH } from './ui';

const ago = (iso: string, now = Date.now()) => {
  const m = Math.round((now - new Date(iso).getTime()) / 60_000);
  if (m < 1) return 'Just now';
  if (m < 60) return `${m} min ago`;
  if (m < 24 * 60) return `${Math.round(m / 60)} h ago`;
  return when(iso);
};

/** A ranked list: the label and number carry the meaning, the tinted bar behind shows the proportion. */
function Ranking({ head, rows, format = (k: string) => k }: { head: [string, string]; rows: { key: string; value: number }[]; format?: (k: string) => string }) {
  if (rows.length === 0) return <Empty />;
  const max = Math.max(1, ...rows.map((r) => r.value));
  return (
    <div>
      <div className="flex justify-between px-2.5 text-[12px] font-medium text-muted">
        <span>{head[0]}</span>
        <span>{head[1]}</span>
      </div>
      <ol className="mt-2 space-y-1">
        {rows.map((r) => (
          <li key={r.key} className="relative flex items-center justify-between gap-4 rounded-[7px] px-2.5 py-[7px] text-[14px]">
            <span aria-hidden="true" className="absolute inset-y-0 left-0 rounded-[7px] bg-[#EAF2E2]" style={{ width: `${(r.value / max) * 100}%` }} />
            <span className="relative truncate text-ink">{format(r.key)}</span>
            <span className="relative shrink-0 font-medium tabular-nums text-ink">{r.value.toLocaleString('en-GB')}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** The private analytics overview: headline numbers and trend, then where visitors came from and what they did. */
export function DashboardView({ data }: { data: Dashboard }) {
  const fn = data.funnel;
  const steps: [string, number][] = [
    ['Visited the site', fn.visited],
    ['Opened a case study', fn.caseStudy],
    ['Got in touch', fn.converted],
  ];
  const deviceTotal = data.devices.reduce((s, d) => s + d.visitors, 0);

  return (
    <div className="space-y-5">
      <Trend range={data.range} summary={data.summary} previous={data.previous} daily={data.daily} previousDaily={data.previousDaily} />

      <div className="grid gap-5 xl:grid-cols-12">
        <Panel title="From visit to getting in touch" className="xl:col-span-5">
          <ol className="space-y-4">
            {steps.map(([label, v]) => (
              <li key={label}>
                <div className="flex items-baseline justify-between gap-3 text-[14px]">
                  <span className="text-ink">{label}</span>
                  <span className="flex items-baseline gap-3">
                    <span className="font-semibold tabular-nums text-ink">{v.toLocaleString('en-GB')}</span>
                    <span className="w-10 text-right tabular-nums text-muted">{percent(v, fn.visited)}</span>
                  </span>
                </div>
                <div aria-hidden="true" className="mt-2 h-2 overflow-hidden rounded-full bg-[#EEF1EE]">
                  <div className="h-full rounded-full bg-leaf" style={{ width: percent(v, fn.visited) }} />
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-[13px] leading-relaxed text-muted">Got in touch means a CV download, the contact form, an email click or Start a project.</p>
        </Panel>

        <Panel title="Where visitors came from" className="xl:col-span-7">
          {data.sources.length === 0 ? (
            <Empty />
          ) : (
            <table className="w-full text-[14px]">
              <thead>
                <tr>
                  <th className={TH}>Source</th>
                  <th className={`${TH} ${NUM}`}>Visitors</th>
                  <th className={`${TH} ${NUM}`}>Got in touch</th>
                  <th className={`${TH} ${NUM}`}>Rate</th>
                </tr>
              </thead>
              <tbody>
                {data.sources.map((r) => (
                  <tr key={r.key} className={`border-t ${RULE}`}>
                    <td className="py-2.5 text-ink">{r.key === '(direct)' ? 'Direct' : r.key}</td>
                    <td className={`py-2.5 ${NUM}`}>{r.visitors}</td>
                    <td className={`py-2.5 ${NUM}`}>{r.converted}</td>
                    <td className={`py-2.5 ${NUM} text-muted`}>{percent(r.converted, r.visitors)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Panel>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <Panel title="Top pages">
          <Ranking head={['Page', 'Views']} rows={data.pages.map((p) => ({ key: p.key, value: p.views }))} />
        </Panel>
        <Panel title="Countries and cities">
          <Ranking head={['Country', 'Visitors']} rows={data.countries.map((r) => ({ key: r.key, value: r.visitors }))} format={country} />
          {data.cities.length > 0 && (
            <div className={`mt-5 border-t ${RULE} pt-4`}>
              <Ranking head={['City', 'Visitors']} rows={data.cities.slice(0, 5).map((r) => ({ key: r.key, value: r.visitors }))} />
            </div>
          )}
        </Panel>
        <Panel title="Devices and browsers">
          {data.devices.length === 0 ? (
            <Empty />
          ) : (
            <ul className="space-y-2.5">
              {data.devices.map((d) => (
                <li key={d.key} className="flex items-baseline justify-between text-[14px]">
                  <span className="capitalize text-ink">{d.key}</span>
                  <span className="tabular-nums text-ink">
                    {percent(d.visitors, deviceTotal)} <span className="text-muted">({d.visitors})</span>
                  </span>
                </li>
              ))}
            </ul>
          )}
          {data.browsers.length > 0 && (
            <div className={`mt-5 border-t ${RULE} pt-4`}>
              <Ranking head={['Browser', 'Visitors']} rows={data.browsers.map((r) => ({ key: r.key, value: r.visitors }))} />
            </div>
          )}
        </Panel>
      </div>

      <div className="grid gap-5 xl:grid-cols-12">
        <Panel title="Key moments" className="xl:col-span-4">
          <Ranking head={['Moment', 'Times']} rows={data.events.map((e) => ({ key: e.key, value: e.count }))} format={(k) => EVENTS[k as EventName] ?? k} />
        </Panel>
        <Panel
          title="Your ref links"
          aside={
            <Link href="/admin/refs" className="font-medium text-forest underline-offset-4 hover:underline">
              All ref links
            </Link>
          }
          className="xl:col-span-8"
        >
          {data.refs.length === 0 ? (
            <Empty>
              No ref links opened in this period.{' '}
              <Link href="/admin/refs" className="font-medium text-forest underline underline-offset-4">
                Make one
              </Link>{' '}
              for the next company you contact.
            </Empty>
          ) : (
            <table className="w-full text-[14px]">
              <thead>
                <tr>
                  <th className={TH}>Ref</th>
                  <th className={`${TH} ${NUM}`}>Visitors</th>
                  <th className={`${TH} ${NUM}`}>Pages</th>
                  <th className={`${TH} ${NUM}`}>Last opened</th>
                </tr>
              </thead>
              <tbody>
                {data.refs.map((r) => (
                  <tr key={r.key} className={`border-t ${RULE}`}>
                    <td className="py-2.5">
                      <Link href={`/admin/ref/${encodeURIComponent(r.key)}`} className="font-medium text-forest underline-offset-4 hover:underline">
                        {r.key}
                      </Link>
                    </td>
                    <td className={`py-2.5 ${NUM}`}>{r.visitors}</td>
                    <td className={`py-2.5 ${NUM}`}>{r.views}</td>
                    <td className={`py-2.5 ${NUM} text-muted`}>{when(r.lastSeen)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Panel>
      </div>

      <Panel title="Recent activity" aside="Latest 12 page views and moments" flush>
        {data.recent.length === 0 ? (
          <div className="px-5 py-4">
            <Empty />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-[14px]">
              <thead>
                <tr>
                  {['When', 'What', 'Where', 'Device', 'Source'].map((h) => (
                    <th key={h} className={`${TH} px-5 pt-3`}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.recent.slice(0, 12).map((r, i) => (
                  <tr key={`${r.ts}-${i}`} className={`border-t ${RULE}`}>
                    <td className="whitespace-nowrap px-5 py-2.5 text-muted" title={when(r.ts)}>
                      {ago(r.ts)}
                    </td>
                    <td className="px-5 py-2.5 text-ink">{r.type === 'event' ? <strong className="font-semibold">{EVENTS[r.name as EventName] ?? r.name}</strong> : r.path}</td>
                    <td className="px-5 py-2.5 text-ink">{place(r.city, r.country)}</td>
                    <td className="px-5 py-2.5 capitalize text-ink">{r.device}</td>
                    <td className="px-5 py-2.5 text-muted">
                      {r.ref ? (
                        <Link href={`/admin/ref/${encodeURIComponent(r.ref)}`} className="font-medium text-forest underline-offset-4 hover:underline">
                          Ref link {r.ref}
                        </Link>
                      ) : (
                        r.referrer || 'Direct'
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>
    </div>
  );
}

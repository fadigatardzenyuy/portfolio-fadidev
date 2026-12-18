import { EVENTS, type EventName } from '@/lib/analytics/core';
import type { Dashboard } from '@/lib/analytics/queries';

const regions = new Intl.DisplayNames(['en'], { type: 'region' });
const country = (code: string) => {
  if (!code || code === 'Unknown') return 'Unknown';
  try {
    return regions.of(code) ?? code;
  } catch {
    return code;
  }
};
const dayLabel = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const when = (iso: string) => new Date(iso).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? '' : 's'}`;

const CARD = 'rounded-[20px] border border-hairline bg-white p-6';
const H2 = 'font-display text-[22px] font-semibold tracking-[-0.03em] text-ink';
const Empty = () => <p className="mt-4 text-[14px] text-muted">No data yet.</p>;

/** A ranked list with a light bar behind each value: the label and number carry the meaning, the bar the proportion. */
function Ranking({ title, rows, unit, format = (k: string) => k }: { title: string; rows: { key: string; value: number }[]; unit: string; format?: (k: string) => string }) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  return (
    <section aria-label={title} className={CARD}>
      <h2 className={H2}>{title}</h2>
      {rows.length === 0 ? (
        <Empty />
      ) : (
        <ol className="mt-4 space-y-1.5">
          {rows.map((r) => (
            <li key={r.key} className="relative flex items-center justify-between gap-4 overflow-hidden rounded-[8px] px-3 py-2 text-[14px]">
              <span aria-hidden="true" className="absolute inset-y-0 left-0 rounded-[8px] bg-[#E6EFD3]" style={{ width: `${(r.value / max) * 100}%` }} />
              <span className="relative truncate text-ink">{format(r.key)}</span>
              <span className="relative shrink-0 font-mono text-[13px] text-ink" title={plural(r.value, unit)}>
                {r.value}
              </span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

/** The private analytics dashboard: headline numbers, visitors per day, then where visitors came from and what they did. */
export function DashboardView({ data }: { data: Dashboard }) {
  const s = data.summary;
  const maxDay = Math.max(1, ...data.daily.map((d) => d.visitors));
  const tiles: [string, string | number][] = [
    ['Visitors', s.visitors],
    ['Page views', s.pageviews],
    ['Pages per visitor', s.pagesPerVisitor],
    ['Key moments', s.events],
  ];

  return (
    <div className="space-y-4">
      <ul aria-label="Summary" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tiles.map(([label, value]) => (
          <li key={label} className={CARD}>
            <span className="font-mono text-[12px] text-muted">{label}</span>
            <span className="mt-2 block font-display text-[44px] font-semibold leading-none tracking-[-0.05em] text-ink">{value}</span>
          </li>
        ))}
      </ul>

      <section aria-label="Visitors per day chart" className={CARD}>
        <div className="flex items-baseline justify-between">
          <h2 className={H2}>Visitors per day</h2>
          <span className="font-mono text-[12px] text-muted">Last {data.range} days</span>
        </div>
        {/* One series in one colour (leaf green, checked for contrast); hover a bar for its day. */}
        <div className="mt-6 flex h-[180px] items-end gap-[2px] border-b border-hairline" aria-hidden="true">
          {data.daily.map((d) => (
            <div
              key={d.date}
              data-day-bar
              title={`${dayLabel(d.date)}: ${plural(d.visitors, 'visitor')}, ${plural(d.pageviews, 'page view')}`}
              className="group relative flex h-full flex-1 items-end"
            >
              <div className="w-full rounded-t-[4px] bg-leaf transition-opacity group-hover:opacity-80" style={{ height: `${(d.visitors / maxDay) * 100}%`, minHeight: d.visitors ? 2 : 0 }} />
              <span className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 hidden -translate-x-1/2 whitespace-nowrap rounded-[8px] bg-ink px-2.5 py-1.5 text-[12px] text-paper group-hover:block">
                {dayLabel(d.date)} · {plural(d.visitors, 'visitor')}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-2 flex justify-between font-mono text-[11px] text-muted" aria-hidden="true">
          <span>{dayLabel(data.daily[0]?.date ?? '')}</span>
          <span>{dayLabel(data.daily.at(-1)?.date ?? '')}</span>
        </div>
        <table aria-label="Visitors per day" className="sr-only">
          <thead>
            <tr>
              <th>Day</th>
              <th>Visitors</th>
              <th>Page views</th>
            </tr>
          </thead>
          <tbody>
            {data.daily.map((d) => (
              <tr key={d.date}>
                <td>{dayLabel(d.date)}</td>
                <td>{d.visitors}</td>
                <td>{d.pageviews}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        <Ranking title="Top pages" unit="view" rows={data.pages.map((p) => ({ key: p.key, value: p.views }))} />
        <Ranking title="Where visitors came from" unit="visitor" rows={data.sources.map((r) => ({ key: r.key, value: r.visitors }))} />
        <Ranking title="Countries" unit="visitor" rows={data.countries.map((r) => ({ key: r.key, value: r.visitors }))} format={country} />
        <Ranking title="Cities" unit="visitor" rows={data.cities.map((r) => ({ key: r.key, value: r.visitors }))} />
        <Ranking title="Devices" unit="visitor" rows={data.devices.map((r) => ({ key: r.key, value: r.visitors }))} />
        <Ranking
          title="Key moments"
          unit="time"
          rows={data.events.map((e) => ({ key: e.key, value: e.count }))}
          format={(k) => EVENTS[k as EventName] ?? k}
        />
      </div>

      <section aria-label="Your ref links" className={CARD}>
        <h2 className={H2}>Your ref links</h2>
        <p className="mt-1 text-[14px] text-muted">
          Add <code className="rounded bg-paper-dark px-1.5 py-0.5 font-mono text-[12px]">?ref=company</code> to a link you send (e.g. your CV) to see when it was opened.
        </p>
        {data.refs.length === 0 ? (
          <Empty />
        ) : (
          <table className="mt-4 w-full text-left text-[14px]">
            <thead className="font-mono text-[12px] text-muted">
              <tr>
                <th className="pb-2 font-normal">Ref</th>
                <th className="pb-2 font-normal">Visitors</th>
                <th className="pb-2 font-normal">Pages viewed</th>
                <th className="pb-2 font-normal">Last opened</th>
              </tr>
            </thead>
            <tbody>
              {data.refs.map((r) => (
                <tr key={r.key} className="border-t border-hairline">
                  <td className="py-2 font-medium text-ink">{r.key}</td>
                  <td className="py-2">{r.visitors}</td>
                  <td className="py-2">{r.views}</td>
                  <td className="py-2 text-muted">{when(r.lastSeen)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section aria-label="Recent visits" className={CARD}>
        <h2 className={H2}>Recent visits</h2>
        {data.recent.length === 0 ? (
          <Empty />
        ) : (
          <ul className="mt-4 divide-y divide-hairline text-[14px]">
            {data.recent.map((r, i) => (
              <li key={`${r.ts}-${i}`} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-2.5">
                <span className="text-ink">
                  {r.type === 'event' ? <strong className="font-semibold">{EVENTS[r.name as EventName] ?? r.name}</strong> : r.path}
                  {r.type === 'event' && <span className="text-muted"> on {r.path}</span>}
                </span>
                <span className="font-mono text-[12px] text-muted">
                  {[r.city && r.country ? `${r.city}, ${country(r.country)}` : country(r.country), r.device, r.referrer && `from ${r.referrer}`, r.ref && `ref: ${r.ref}`, when(r.ts)]
                    .filter(Boolean)
                    .join(' · ')}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

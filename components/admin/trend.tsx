'use client';

import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';

import type { Summary } from '@/lib/analytics/queries';
import { change } from './format';
import { PANEL, RULE } from './ui';

type Day = { date: string; visitors: number; pageviews: number };
type Metric = 'visitors' | 'pageviews';

const METRICS: Record<Metric, { label: string; unit: [string, string] }> = {
  visitors: { label: 'Visitors', unit: ['visitor', 'visitors'] },
  pageviews: { label: 'Page views', unit: ['page view', 'page views'] },
};
const LEAF = '#3D7A1E';
const PREV = '#9AA49E';
const H = 300;
const PAD = { l: 44, r: 16, t: 16, b: 32 };

const day = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const n = (v: number) => v.toLocaleString('en-GB');
/** A round step (1, 2, 5 × 10ⁿ, never below 1) giving about four gridlines. */
const stepFor = (max: number) => {
  const raw = Math.max(max, 1) / 4;
  const p = 10 ** Math.floor(Math.log10(raw));
  const m = raw / p;
  return Math.max(1, (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p);
};

function Delta({ now, before, range }: { now: number; before: number; range: number }) {
  const text = change(now, before, range);
  const tone = text.startsWith('▲') ? 'text-[#2F6A14]' : text.startsWith('▼') ? 'text-[#B42318]' : 'text-muted';
  return <span className={`mt-2 block text-[13px] font-medium ${tone}`}>{text}</span>;
}

/** The headline numbers, and the chart they drive: this period against the one before, day by day. */
export function Trend({ range, summary, previous, daily, previousDaily }: { range: number; summary: Summary; previous: Summary; daily: Day[]; previousDaily: Day[] }) {
  const [metric, setMetric] = useState<Metric>('visitors');
  const [idx, setIdx] = useState<number | null>(null);
  const [w, setW] = useState(960);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(([e]) => setW(Math.max(280, Math.round(e.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { label, unit } = METRICS[metric];
  const cur = daily.map((d) => d[metric]);
  const prev = daily.map((_, i) => previousDaily[i]?.[metric] ?? 0);
  const step = stepFor(Math.max(...cur, ...prev));
  const top = step * Math.max(1, Math.ceil(Math.max(...cur, ...prev, 1) / step));
  const ticks = Array.from({ length: Math.round(top / step) + 1 }, (_, i) => i * step);
  const innerW = w - PAD.l - PAD.r;
  const base = H - PAD.b;
  const x = (i: number) => PAD.l + (daily.length > 1 ? (i / (daily.length - 1)) * innerW : innerW / 2);
  const y = (v: number) => base - (v / top) * (base - PAD.t);
  const line = (vs: number[]) => vs.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join('');
  // About one date label per 80px, so labels never collide on a phone.
  const every = Math.ceil(daily.length / Math.max(2, Math.min(7, Math.floor(innerW / 80))));
  const unitOf = (v: number) => `${n(v)} ${unit[v === 1 ? 0 : 1]}`;

  const pick = (e: MouseEvent<SVGRectElement>) => {
    const r = e.currentTarget.ownerSVGElement!.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * w;
    setIdx(Math.min(daily.length - 1, Math.max(0, Math.round(((px - PAD.l) / innerW) * (daily.length - 1)))));
  };
  const keys = (e: KeyboardEvent) => {
    const last = daily.length - 1;
    const next = { ArrowLeft: (idx ?? last + 1) - 1, ArrowRight: (idx ?? -1) + 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setIdx(Math.min(last, Math.max(0, next)));
  };

  const tiles: { id?: Metric; label: string; now: number; before: number }[] = [
    { id: 'visitors', label: 'Visitors', now: summary.visitors, before: previous.visitors },
    { id: 'pageviews', label: 'Page views', now: summary.pageviews, before: previous.pageviews },
    { label: 'Pages per visitor', now: summary.pagesPerVisitor, before: previous.pagesPerVisitor },
    { label: 'Key moments', now: summary.events, before: previous.events },
  ];

  return (
    <section aria-label="Traffic" className={PANEL}>
      <ul aria-label="Summary" className={`grid grid-cols-2 border-b ${RULE} lg:grid-cols-4`}>
        {tiles.map((t, i) => {
          const body = (
            <>
              <span className="block text-[13px] font-medium text-muted">{t.label}</span>
              <span className="mt-1.5 block font-display text-[34px] font-semibold leading-none tracking-[-0.04em] text-ink tabular-nums">{n(t.now)}</span>
              <Delta now={t.now} before={t.before} range={range} />
            </>
          );
          const edge = `${i % 2 ? 'border-l' : ''} ${i > 1 ? 'border-t lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''} ${RULE}`;
          return (
            <li key={t.label} className={`relative ${edge}`}>
              {t.id ? (
                <button
                  type="button"
                  aria-pressed={metric === t.id}
                  onClick={() => setMetric(t.id!)}
                  className={`block h-full w-full px-5 py-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-forest ${metric === t.id ? 'bg-[#F6F9F3]' : 'hover:bg-[#FAFBFA]'}`}
                >
                  {metric === t.id && <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-leaf" />}
                  {body}
                </button>
              ) : (
                <div className="px-5 py-5">{body}</div>
              )}
            </li>
          );
        })}
      </ul>

      <div className="px-5 pb-5 pt-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-ink">{label} per day</h2>
          <div className="flex items-center gap-4 text-[13px] text-muted">
            <span className="flex items-center gap-2">
              <svg aria-hidden="true" width="18" height="4"><line x1="0" y1="2" x2="18" y2="2" stroke={LEAF} strokeWidth="2.5" strokeLinecap="round" /></svg>
              This period
            </span>
            <span className="flex items-center gap-2">
              <svg aria-hidden="true" width="18" height="4"><line x1="0" y1="2" x2="18" y2="2" stroke={PREV} strokeWidth="2" strokeDasharray="4 3" /></svg>
              Previous {range} days
            </span>
          </div>
        </div>

        <div
          ref={box}
          role="group"
          tabIndex={0}
          aria-label={`${label} per day, last ${range} days. Use the arrow keys to read each day.`}
          onKeyDown={keys}
          onBlur={() => setIdx(null)}
          className="relative rounded-[8px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-4"
        >
          <svg width={w} height={H} viewBox={`0 0 ${w} ${H}`} className="block max-w-full" aria-hidden="true">
            {ticks.map((t) => (
              <g key={t}>
                <line x1={PAD.l} x2={w - PAD.r} y1={y(t)} y2={y(t)} stroke={t === 0 ? '#D3DAD5' : '#EEF1EE'} />
                <text x={PAD.l - 10} y={y(t)} dy="0.32em" textAnchor="end" fontSize="12" fill="#5B6660" className="tabular-nums">
                  {n(t)}
                </text>
              </g>
            ))}
            {daily.map((d, i) =>
              i % every === 0 ? (
                <text key={d.date} x={x(i)} y={H - 8} textAnchor={i === 0 ? 'start' : 'middle'} fontSize="12" fill="#5B6660">
                  {day(d.date)}
                </text>
              ) : null,
            )}
            <path d={`${line(cur)}L${x(cur.length - 1)},${base}L${x(0)},${base}Z`} fill={LEAF} fillOpacity="0.08" />
            <path d={line(prev)} fill="none" stroke={PREV} strokeWidth="2" strokeDasharray="4 4" strokeLinejoin="round" />
            <path d={line(cur)} fill="none" stroke={LEAF} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
            {idx !== null && (
              <g>
                <line x1={x(idx)} x2={x(idx)} y1={PAD.t} y2={base} stroke="#9AA49E" />
                <circle cx={x(idx)} cy={y(prev[idx])} r="4" fill="#fff" stroke={PREV} strokeWidth="2" />
                <circle cx={x(idx)} cy={y(cur[idx])} r="5" fill={LEAF} stroke="#fff" strokeWidth="2" />
              </g>
            )}
            <rect x={PAD.l - 8} y={0} width={innerW + 16} height={H} fill="transparent" onMouseMove={pick} onMouseLeave={() => setIdx(null)} style={{ pointerEvents: 'all' }} />
          </svg>

          {idx !== null && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-2 z-10 w-[188px] rounded-[10px] border border-[#E1E6E2] bg-white px-3.5 py-3 text-[13px] shadow-[0_8px_24px_rgba(15,26,22,0.12)]"
              style={{ left: Math.min(Math.max(x(idx) - 94, 0), w - 188) }}
            >
              <p className="font-semibold text-ink">{day(daily[idx].date)}</p>
              <p className="mt-2 flex items-center justify-between gap-3 text-ink">
                <span className="flex items-center gap-2">
                  <span className="h-[3px] w-3 rounded-full bg-leaf" />
                  This period
                </span>
                <span className="font-semibold tabular-nums">{n(cur[idx])}</span>
              </p>
              <p className="mt-1 flex items-center justify-between gap-3 text-muted">
                <span>{previousDaily[idx] ? day(previousDaily[idx].date) : 'Before'}</span>
                <span className="tabular-nums">{n(prev[idx])}</span>
              </p>
            </div>
          )}
        </div>

        <p role="status" className="sr-only">
          {idx !== null ? `${day(daily[idx].date)}: ${unitOf(cur[idx])}; previous period, ${previousDaily[idx] ? day(previousDaily[idx].date) : ''}: ${n(prev[idx])}` : ''}
        </p>
        <table aria-label={`${label} per day`} className="sr-only">
          <thead>
            <tr>
              <th>Day</th>
              <th>{label}</th>
              <th>Previous period</th>
            </tr>
          </thead>
          <tbody>
            {daily.map((d, i) => (
              <tr key={d.date}>
                <td>{day(d.date)}</td>
                <td>{cur[i]}</td>
                <td>{prev[i]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

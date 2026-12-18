import type { Collection } from 'mongodb';
import type { StoredEvent } from './store';

export type Row = { key: string; visitors: number };
export type Dashboard = {
  range: number;
  summary: { visitors: number; pageviews: number; events: number; pagesPerVisitor: number };
  daily: { date: string; visitors: number; pageviews: number }[];
  pages: { key: string; views: number; visitors: number }[];
  sources: Row[];
  countries: Row[];
  cities: Row[];
  devices: Row[];
  browsers: Row[];
  refs: { key: string; visitors: number; views: number; lastSeen: string }[];
  events: { key: string; count: number }[];
  recent: { ts: string; type: string; path: string; name: string; country: string; city: string; device: string; referrer: string; ref: string }[];
};

const DAY = 86_400_000;
const top = (n: number) => [{ $sort: { visitors: -1, _id: 1 } }, { $limit: n }];
const byVisitors = (field: string, n = 10) => [
  { $match: { type: 'pageview' } },
  { $group: { _id: { k: `$${field}`, v: '$visitor' } } },
  { $group: { _id: '$_id.k', visitors: { $sum: 1 } } },
  ...top(n),
];

/** Everything the dashboard shows for the last `days` days, in one round trip. */
export async function dashboard(col: Collection<StoredEvent>, days: number, now = new Date()): Promise<Dashboard> {
  const end = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) + DAY);
  const start = new Date(end.getTime() - days * DAY);

  const [f] = await col
    .aggregate([
      { $match: { ts: { $gte: start, $lt: end } } },
      {
        $facet: {
          totals: [
            {
              $group: {
                _id: null,
                visitors: { $addToSet: '$visitor' },
                pageviews: { $sum: { $cond: [{ $eq: ['$type', 'pageview'] }, 1, 0] } },
                events: { $sum: { $cond: [{ $eq: ['$type', 'event'] }, 1, 0] } },
              },
            },
            { $project: { visitors: { $size: '$visitors' }, pageviews: 1, events: 1 } },
          ],
          daily: [
            { $match: { type: 'pageview' } },
            { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$ts' } }, visitors: { $addToSet: '$visitor' }, pageviews: { $sum: 1 } } },
            { $project: { visitors: { $size: '$visitors' }, pageviews: 1 } },
          ],
          pages: [
            { $match: { type: 'pageview' } },
            { $group: { _id: '$path', views: { $sum: 1 }, visitors: { $addToSet: '$visitor' } } },
            { $project: { views: 1, visitors: { $size: '$visitors' } } },
            { $sort: { views: -1, _id: 1 } },
            { $limit: 12 },
          ],
          // Where each visitor came from: the referrer of their first page view in the range.
          sources: [
            { $match: { type: 'pageview' } },
            { $sort: { ts: 1 } },
            { $group: { _id: '$visitor', referrer: { $first: '$referrer' } } },
            { $group: { _id: { $cond: [{ $eq: ['$referrer', ''] }, '(direct)', '$referrer'] }, visitors: { $sum: 1 } } },
            ...top(10),
          ],
          countries: byVisitors('country'),
          cities: byVisitors('city'),
          devices: byVisitors('device', 5),
          browsers: byVisitors('browser', 6),
          refs: [
            { $match: { ref: { $ne: '' } } },
            {
              $group: {
                _id: '$ref',
                visitors: { $addToSet: '$visitor' },
                views: { $sum: { $cond: [{ $eq: ['$type', 'pageview'] }, 1, 0] } },
                lastSeen: { $max: '$ts' },
              },
            },
            { $project: { visitors: { $size: '$visitors' }, views: 1, lastSeen: 1 } },
            { $sort: { lastSeen: -1 } },
            { $limit: 20 },
          ],
          events: [{ $match: { type: 'event' } }, { $group: { _id: '$name', count: { $sum: 1 } } }, { $sort: { count: -1, _id: 1 } }],
          recent: [{ $sort: { ts: -1, _id: -1 } }, { $limit: 25 }],
        },
      },
    ])
    .toArray();

  const t = f.totals[0] ?? { visitors: 0, pageviews: 0, events: 0 };
  const perDay = new Map<string, { visitors: number; pageviews: number }>(f.daily.map((d: { _id: string; visitors: number; pageviews: number }) => [d._id, d]));
  const daily = Array.from({ length: days }, (_, i) => {
    const date = new Date(start.getTime() + i * DAY).toISOString().slice(0, 10);
    const d = perDay.get(date);
    return { date, visitors: d?.visitors ?? 0, pageviews: d?.pageviews ?? 0 };
  });
  const rows = (xs: { _id: string; visitors: number }[]) => xs.map((x) => ({ key: x._id || 'Unknown', visitors: x.visitors }));

  return {
    range: days,
    summary: {
      visitors: t.visitors,
      pageviews: t.pageviews,
      events: t.events,
      pagesPerVisitor: t.visitors ? Math.round((t.pageviews / t.visitors) * 10) / 10 : 0,
    },
    daily,
    pages: f.pages.map((p: { _id: string; views: number; visitors: number }) => ({ key: p._id, views: p.views, visitors: p.visitors })),
    sources: rows(f.sources),
    countries: rows(f.countries),
    cities: rows(f.cities),
    devices: rows(f.devices),
    browsers: rows(f.browsers),
    refs: f.refs.map((r: { _id: string; visitors: number; views: number; lastSeen: Date }) => ({ key: r._id, visitors: r.visitors, views: r.views, lastSeen: r.lastSeen.toISOString() })),
    events: f.events.map((e: { _id: string; count: number }) => ({ key: e._id, count: e.count })),
    recent: f.recent.map((r: StoredEvent) => ({
      ts: r.ts.toISOString(),
      type: r.type,
      path: r.path,
      name: r.name,
      country: r.country,
      city: r.city,
      device: r.device,
      referrer: r.referrer,
      ref: r.ref,
    })),
  };
}

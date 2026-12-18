import type { Collection } from 'mongodb';
import type { StoredEvent } from './store';

export type Row = { key: string; visitors: number };
export type Summary = { visitors: number; pageviews: number; events: number; pagesPerVisitor: number };
export type Dashboard = {
  range: number;
  summary: Summary;
  /** The same totals for the equally long period just before, to compare against. */
  previous: Summary;
  /** Visitors and page views per day in that previous period, aligned day for day with `daily`. */
  previousDaily: { date: string; visitors: number; pageviews: number }[];
  /** Visitors, those who opened a case study, and those who got in touch (CV, contact, email, Start a project). */
  funnel: { visited: number; caseStudy: number; converted: number };
  daily: { date: string; visitors: number; pageviews: number }[];
  pages: { key: string; views: number; visitors: number }[];
  sources: (Row & { converted: number })[];
  countries: Row[];
  cities: Row[];
  devices: Row[];
  browsers: Row[];
  refs: { key: string; visitors: number; views: number; lastSeen: string }[];
  events: { key: string; count: number }[];
  recent: { ts: string; type: string; path: string; name: string; country: string; city: string; device: string; referrer: string; ref: string }[];
};

const DAY = 86_400_000;
/** Key moments that mean someone is reaching out: what the dashboard calls "got in touch". */
export const CONVERSIONS = ['cv_download', 'start_project', 'contact_sent', 'email_click'];

const dailyStages = [
  { $match: { type: 'pageview' } },
  { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$ts' } }, visitors: { $addToSet: '$visitor' }, pageviews: { $sum: 1 } } },
  { $project: { visitors: { $size: '$visitors' }, pageviews: 1 } },
];
type DayRow = { _id: string; visitors: number; pageviews: number };
/** One entry per day from `from`, filling days without data with zeros. */
const fillDays = (rows: DayRow[], from: Date, days: number) => {
  const by = new Map(rows.map((d) => [d._id, d]));
  return Array.from({ length: days }, (_, i) => {
    const date = new Date(from.getTime() + i * DAY).toISOString().slice(0, 10);
    const d = by.get(date);
    return { date, visitors: d?.visitors ?? 0, pageviews: d?.pageviews ?? 0 };
  });
};

const totals = [
  {
    $group: {
      _id: null,
      visitors: { $addToSet: '$visitor' },
      pageviews: { $sum: { $cond: [{ $eq: ['$type', 'pageview'] }, 1, 0] } },
      events: { $sum: { $cond: [{ $eq: ['$type', 'event'] }, 1, 0] } },
    },
  },
  { $project: { visitors: { $size: '$visitors' }, pageviews: 1, events: 1 } },
];
const summaryOf = (t?: { visitors: number; pageviews: number; events: number }): Summary => {
  const { visitors = 0, pageviews = 0, events = 0 } = t ?? {};
  return { visitors, pageviews, events, pagesPerVisitor: visitors ? Math.round((pageviews / visitors) * 10) / 10 : 0 };
};
/** One row per visitor: where they first came from, whether they opened a case study, whether they got in touch. */
const perVisitor = [
  { $sort: { ts: 1 } },
  {
    $group: {
      _id: '$visitor',
      referrer: { $first: '$referrer' },
      caseStudy: { $max: { $cond: [{ $and: [{ $eq: ['$type', 'pageview'] }, { $regexMatch: { input: '$path', regex: '^/projects/' } }] }, 1, 0] } },
      converted: { $max: { $cond: [{ $in: ['$name', CONVERSIONS] }, 1, 0] } },
    },
  },
];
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
          totals,
          funnel: [...perVisitor, { $group: { _id: null, visited: { $sum: 1 }, caseStudy: { $sum: '$caseStudy' }, converted: { $sum: '$converted' } } }],
          daily: dailyStages,
          pages: [
            { $match: { type: 'pageview' } },
            { $group: { _id: '$path', views: { $sum: 1 }, visitors: { $addToSet: '$visitor' } } },
            { $project: { views: 1, visitors: { $size: '$visitors' } } },
            { $sort: { views: -1, _id: 1 } },
            { $limit: 12 },
          ],
          // Where each visitor came from (the referrer of their first record in the range), and how many of them got in touch.
          sources: [
            ...perVisitor,
            { $group: { _id: { $cond: [{ $eq: ['$referrer', ''] }, '(direct)', '$referrer'] }, visitors: { $sum: 1 }, converted: { $sum: '$converted' } } },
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
  const prevStart = new Date(start.getTime() - days * DAY);
  const [prev] = await col
    .aggregate([{ $match: { ts: { $gte: prevStart, $lt: start } } }, { $facet: { totals, daily: dailyStages } }])
    .toArray();
  const before = prev?.totals[0];

  const daily = fillDays(f.daily, start, days);
  const fn = f.funnel[0] ?? { visited: 0, caseStudy: 0, converted: 0 };
  const rows = (xs: { _id: string; visitors: number }[]) => xs.map((x) => ({ key: x._id || 'Unknown', visitors: x.visitors }));

  return {
    range: days,
    summary: summaryOf(f.totals[0]),
    previous: summaryOf(before),
    previousDaily: fillDays(prev?.daily ?? [], prevStart, days),
    funnel: { visited: fn.visited, caseStudy: fn.caseStudy, converted: fn.converted },
    daily,
    pages: f.pages.map((p: { _id: string; views: number; visitors: number }) => ({ key: p._id, views: p.views, visitors: p.visitors })),
    sources: f.sources.map((x: { _id: string; visitors: number; converted: number }) => ({ key: x._id, visitors: x.visitors, converted: x.converted })),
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

export type JourneyStep = { ts: string; type: string; path: string; name: string; seconds: number | null };
export type JourneyVisit = { start: string; country: string; city: string; device: string; browser: string; referrer: string; steps: JourneyStep[] };

const NEW_VISIT_GAP = 30 * 60_000;

/**
 * Every visit made through one ref link, newest first, step by step. Time on a page is the gap until the
 * next page view in the same visit (unknown for the last page, or after 30 minutes of nothing).
 */
export async function journey(col: Collection<StoredEvent>, ref: string, maxVisits = 50): Promise<JourneyVisit[]> {
  const docs = await col.find({ ref }).sort({ ts: 1, _id: 1 }).limit(2000).toArray();
  const visits: { first: StoredEvent; docs: StoredEvent[] }[] = [];
  const open = new Map<string, { first: StoredEvent; docs: StoredEvent[] }>();
  for (const d of docs) {
    const v = open.get(d.visitor);
    if (v && d.ts.getTime() - v.docs.at(-1)!.ts.getTime() <= NEW_VISIT_GAP) v.docs.push(d);
    else {
      const nv = { first: d, docs: [d] };
      open.set(d.visitor, nv);
      visits.push(nv);
    }
  }
  return visits
    .reverse()
    .slice(0, maxVisits)
    .map(({ first, docs: ds }) => ({
      start: first.ts.toISOString(),
      country: first.country,
      city: first.city,
      device: first.device,
      browser: first.browser,
      referrer: first.referrer,
      steps: ds.map((d, i) => {
        const next = d.type === 'pageview' ? ds.slice(i + 1).find((x) => x.type === 'pageview') : undefined;
        return { ts: d.ts.toISOString(), type: d.type, path: d.path, name: d.name, seconds: next ? Math.round((next.ts.getTime() - d.ts.getTime()) / 1000) : null };
      }),
    }));
}

export type RefLink = { key: string; visitors: number; views: number; converted: boolean; firstSeen: string; lastSeen: string };

/** Every ref link that has been opened (within the 400-day retention), most recently opened first. */
export async function refLinks(col: Collection<StoredEvent>, limit = 200): Promise<RefLink[]> {
  const rows = await col
    .aggregate<{ _id: string; visitors: string[]; views: number; converted: number; firstSeen: Date; lastSeen: Date }>([
      { $match: { ref: { $ne: '' } } },
      {
        $group: {
          _id: '$ref',
          visitors: { $addToSet: '$visitor' },
          views: { $sum: { $cond: [{ $eq: ['$type', 'pageview'] }, 1, 0] } },
          converted: { $max: { $cond: [{ $in: ['$name', CONVERSIONS] }, 1, 0] } },
          firstSeen: { $min: '$ts' },
          lastSeen: { $max: '$ts' },
        },
      },
      { $sort: { lastSeen: -1 } },
      { $limit: limit },
    ])
    .toArray();
  return rows.map((r) => ({
    key: r._id,
    visitors: r.visitors.length,
    views: r.views,
    converted: r.converted === 1,
    firstSeen: r.firstSeen.toISOString(),
    lastSeen: r.lastSeen.toISOString(),
  }));
}

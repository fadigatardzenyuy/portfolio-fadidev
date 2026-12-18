import { MongoClient, type Collection } from 'mongodb';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { dashboard, journey, refLinks } from './queries';
import type { StoredEvent } from './store';

// Each query is a round trip to a remote database, so allow for a slow network.
vi.setConfig({ testTimeout: 30_000 });

// Runs against a real MongoDB (e.g. a throwaway database on Atlas): set MONGODB_TEST_URI to enable.
const uri = process.env.MONGODB_TEST_URI;
const dbName = `pf_test_${Date.now()}`;
let client: MongoClient;
let col: Collection<StoredEvent>;
let pro: Collection<StoredEvent>;
const now = new Date('2026-12-18T12:00:00Z');
const at = (daysAgo: number, h = 10) => new Date(now.getTime() - daysAgo * 86_400_000 - (12 - h) * 3_600_000);
const ev = (o: Partial<StoredEvent>): StoredEvent => ({
  ts: at(0), type: 'pageview', path: '/', name: '', ref: '', referrer: '', country: 'CM', city: 'Bamenda', device: 'desktop', browser: 'Chrome', os: 'Windows', visitor: 'v1', ...o,
});

beforeAll(async () => {
  if (!uri) return;
  client = await MongoClient.connect(uri);
  col = client.db(dbName).collection<StoredEvent>('events');
  await col.insertMany([
    ev({ visitor: 'a', path: '/', referrer: 'linkedin.com', ref: 'acme', ts: at(0) }),
    ev({ visitor: 'a', path: '/projects/zigex', ref: 'acme', ts: at(0, 11) }),
    ev({ visitor: 'a', type: 'event', name: 'cv_download', path: '/resume', ref: 'acme', ts: at(0, 10.5) }),
    ev({ visitor: 'b', path: '/', country: 'NG', city: 'Lagos', device: 'mobile', browser: 'Safari', os: 'iOS', referrer: 'google.com', ts: at(1) }),
    ev({ visitor: 'b', path: '/projects/zigex', country: 'NG', city: 'Lagos', device: 'mobile', ts: at(1) }),
    ev({ visitor: 'c', path: '/blog', country: 'GB', city: 'London', ts: at(2) }),
    ev({ visitor: 'old', path: '/', ts: at(40) }),
  ]);

  // A second, separate set for the comparison, journey and ref-timeline features.
  pro = client.db(dbName).collection<StoredEvent>('pro');
  await pro.insertMany([
    ev({ visitor: 'p1', path: '/', referrer: 'linkedin.com', ref: 'acme', ts: at(0, 9) }),
    ev({ visitor: 'p1', path: '/projects/zigex', ref: 'acme', ts: at(0, 9 + 20 / 60) }),
    ev({ visitor: 'p1', type: 'event', name: 'cv_download', path: '/projects/zigex', ref: 'acme', ts: at(0, 9.6) }),
    ev({ visitor: 'p1', path: '/resume', ref: 'acme', ts: at(0, 9.75) }),
    ev({ visitor: 'p2', path: '/', referrer: 'google.com', ts: at(1) }),
    ev({ visitor: 'p3', path: '/', referrer: 'linkedin.com', ts: at(2, 9) }),
    ev({ visitor: 'p3', path: '/projects/rinork', ts: at(2, 9.1) }),
    ev({ visitor: 'p4', path: '/resume', ref: 'acme', country: 'DE', city: 'Berlin', ts: at(3) }),
    ev({ visitor: 'p3', type: 'event', name: 'live_site', path: '/projects/rinork', ts: at(2, 9.2) }),
    // the 7 days before: 2 visitors, 2 page views
    ev({ visitor: 'q1', path: '/', ts: at(8) }),
    ev({ visitor: 'q2', path: '/', ts: at(10) }),
  ]);
}, 120_000);

afterAll(async () => {
  await client?.db(dbName).dropDatabase();
  await client?.close();
});

describe.skipIf(!uri)('dashboard queries (needs MONGODB_TEST_URI)', () => {
  it('summarises visitors and page views in the range, ignoring older data', async () => {
    const d = await dashboard(col, 7, now);
    expect(d.summary).toEqual({ visitors: 3, pageviews: 5, events: 1, pagesPerVisitor: 1.7 });
  });

  it('gives one row per day, oldest first, including empty days', async () => {
    const d = await dashboard(col, 7, now);
    expect(d.daily).toHaveLength(7);
    expect(d.daily.at(-1)).toEqual({ date: '2026-12-18', visitors: 1, pageviews: 2 });
    expect(d.daily.at(-2)).toEqual({ date: '2026-12-17', visitors: 1, pageviews: 2 });
    expect(d.daily[0]).toEqual({ date: '2026-12-12', visitors: 0, pageviews: 0 });
  });

  it('ranks pages, sources, countries, devices and ref links', async () => {
    const d = await dashboard(col, 7, now);
    expect(d.pages).toEqual(expect.arrayContaining([{ key: '/projects/zigex', views: 2, visitors: 2 }, { key: '/blog', views: 1, visitors: 1 }]));
    expect(d.sources).toEqual(expect.arrayContaining([{ key: 'linkedin.com', visitors: 1, converted: 1 }, { key: 'google.com', visitors: 1, converted: 0 }, { key: '(direct)', visitors: 1, converted: 0 }]));
    expect(d.countries[0]).toEqual({ key: 'CM', visitors: 1 });
    expect(d.devices).toEqual(expect.arrayContaining([{ key: 'desktop', visitors: 2 }, { key: 'mobile', visitors: 1 }]));
    expect(d.refs).toEqual([{ key: 'acme', visitors: 1, views: 2, lastSeen: at(0, 11).toISOString() }]);
  });

  it('counts key moments and lists recent activity, newest first', async () => {
    const d = await dashboard(col, 7, now);
    expect(d.events).toEqual([{ key: 'cv_download', count: 1 }]);
    expect(d.recent[0].path).toBe('/projects/zigex');
    expect(d.recent.length).toBeLessThanOrEqual(25);
  });
});

describe.skipIf(!uri)('comparison, funnel and ref journeys (needs MONGODB_TEST_URI)', () => {
  it('gives the same totals for the period before, to compare against', async () => {
    const d = await dashboard(pro, 7, now);
    expect(d.summary).toEqual({ visitors: 4, pageviews: 7, events: 2, pagesPerVisitor: 1.8 });
    expect(d.previous).toEqual({ visitors: 2, pageviews: 2, events: 0, pagesPerVisitor: 1 });
    expect(d.previousDaily).toHaveLength(7);
    expect(d.previousDaily[0]).toEqual({ date: '2026-12-05', visitors: 0, pageviews: 0 });
    expect(d.previousDaily.find((x) => x.date === '2026-12-08')).toEqual({ date: '2026-12-08', visitors: 1, pageviews: 1 });
    expect(d.previousDaily.at(-1)?.date).toBe('2026-12-11');
  });

  it('follows visitors from visiting, to a case study, to getting in touch (live-site clicks do not count)', async () => {
    const d = await dashboard(pro, 7, now);
    expect(d.funnel).toEqual({ visited: 4, caseStudy: 2, converted: 1 });
    expect(d.sources).toEqual(expect.arrayContaining([{ key: 'linkedin.com', visitors: 2, converted: 1 }, { key: 'google.com', visitors: 1, converted: 0 }]));
  });

  it('shows each visit of a ref link, newest first, with the time spent on each page', async () => {
    const visits = await journey(pro, 'acme');
    expect(visits).toHaveLength(2);
    const [first, second] = visits;
    expect(first).toMatchObject({ start: at(0, 9).toISOString(), country: 'CM', city: 'Bamenda', device: 'desktop', referrer: 'linkedin.com' });
    expect(first.steps.map((s) => [s.type, s.name || s.path, s.seconds])).toEqual([
      ['pageview', '/', 1200],
      ['pageview', '/projects/zigex', 1500],
      ['event', 'cv_download', null],
      ['pageview', '/resume', null],
    ]);
    expect(second).toMatchObject({ country: 'DE', city: 'Berlin' });
    expect(second.steps).toHaveLength(1);
    expect(await journey(pro, 'nobody')).toEqual([]);
  });
});

describe.skipIf(!uri)('all ref links (needs MONGODB_TEST_URI)', () => {
  it('lists every ref ever opened, most recent first, with visits, pages and whether they got in touch', async () => {
    expect(await refLinks(pro)).toEqual([
      { key: 'acme', visitors: 2, views: 4, converted: true, firstSeen: at(3).toISOString(), lastSeen: at(0, 9.75).toISOString() },
    ]);
  });
});

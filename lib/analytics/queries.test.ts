import { MongoClient, type Collection } from 'mongodb';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { dashboard } from './queries';
import type { StoredEvent } from './store';

// Runs against a real MongoDB (e.g. a throwaway database on Atlas): set MONGODB_TEST_URI to enable.
const uri = process.env.MONGODB_TEST_URI;
const dbName = `pf_test_${Date.now()}`;
let client: MongoClient;
let col: Collection<StoredEvent>;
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
    expect(d.sources).toEqual(expect.arrayContaining([{ key: 'linkedin.com', visitors: 1 }, { key: 'google.com', visitors: 1 }, { key: '(direct)', visitors: 1 }]));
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

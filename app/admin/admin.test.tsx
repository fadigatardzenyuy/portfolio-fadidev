// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { signSession, SESSION_COOKIE } from '@/lib/analytics/session';

const jar = new Map<string, string>();
const cookieApi = {
  get: (k: string) => (jar.has(k) ? { value: jar.get(k) } : undefined),
  set: (k: string, v: string) => void jar.set(k, v),
  delete: (k: string) => void jar.delete(k),
};
class Redirect extends Error {
  constructor(public to: string) {
    super(to);
  }
}
vi.mock('next/navigation', () => ({ redirect: (to: string) => { throw new Redirect(to); } }));
let collection: unknown = null;
vi.mock('@/lib/analytics/db', () => ({ eventsCollection: () => collection, RETENTION_DAYS: 400 }));
const dashboard = vi.fn();
const journey = vi.fn();
vi.mock('@/lib/analytics/queries', () => ({ dashboard: (...a: unknown[]) => dashboard(...a), journey: (...a: unknown[]) => journey(...a), refLinks: (...a: unknown[]) => refLinks(...a), CONVERSIONS: ['cv_download'] }));
const refLinks = vi.fn();
vi.mock('next/headers', async () => ({ cookies: async () => cookieApi, headers: async () => new Headers({ host: 'fadidev.com', 'x-forwarded-proto': 'https' }) }));

const { default: AdminPage } = await import('./page');
const { login, logout } = await import('./actions');
const { default: RefPage } = await import('./ref/[ref]/page');
const { default: RefsPage } = await import('./refs/page');

const SECRET = 'admin-secret-long-enough-for-tests';
beforeEach(() => {
  jar.clear();
  collection = null;
  dashboard.mockReset();
  journey.mockReset();
  process.env.ADMIN_SECRET = SECRET;
  process.env.ADMIN_PASSWORD = 'open-sesame';
});
const signedIn = () => jar.set(SESSION_COOKIE, signSession(SECRET));

describe('/admin', () => {
  it('sends you to the login page without a valid session', async () => {
    await expect(AdminPage({ searchParams: Promise.resolve({}) })).rejects.toMatchObject({ to: '/admin/login' });
  });

  it('explains the setup when the database is not configured', async () => {
    signedIn();
    render(await AdminPage({ searchParams: Promise.resolve({}) }));
    expect(screen.getByText(/MONGODB_URI/)).toBeTruthy();
  });

  it('shows the dashboard for the chosen range, 30 days by default', async () => {
    signedIn();
    collection = Promise.resolve({});
    dashboard.mockResolvedValue({ range: 30, summary: { visitors: 9, pageviews: 20, events: 2, pagesPerVisitor: 2.2 }, previous: { visitors: 0, pageviews: 0, events: 0, pagesPerVisitor: 0 }, funnel: { visited: 9, caseStudy: 3, converted: 1 }, previousDaily: [], daily: [], pages: [], sources: [], countries: [], cities: [], devices: [], browsers: [], refs: [], events: [], recent: [] });
    render(await AdminPage({ searchParams: Promise.resolve({ range: 'nonsense' }) }));
    expect(dashboard.mock.calls[0][1]).toBe(30);
    expect(within(screen.getByRole('list', { name: 'Summary' })).getByText('9')).toBeTruthy();
    expect(screen.getByRole('link', { name: '7 days' }).getAttribute('href')).toBe('/admin?range=7');
  });
});

describe('login and logout', () => {
  const form = (pw: string) => {
    const f = new FormData();
    f.set('password', pw);
    return f;
  };

  it('signs you in with the right password', async () => {
    await expect(login(undefined, form('open-sesame'))).rejects.toMatchObject({ to: '/admin' });
    expect(jar.get(SESSION_COOKIE)).toBeTruthy();
  });

  it('refuses a wrong password, and refuses everything when no password is configured', async () => {
    expect(await login(undefined, form('nope'))).toEqual({ error: 'Wrong password.' });
    delete process.env.ADMIN_PASSWORD;
    expect(await login(undefined, form(''))).toEqual({ error: 'Wrong password.' });
    expect(jar.has(SESSION_COOKIE)).toBe(false);
  });

  it('logs you out', async () => {
    signedIn();
    await expect(logout()).rejects.toMatchObject({ to: '/admin/login' });
    expect(jar.has(SESSION_COOKIE)).toBe(false);
  });
});

describe('/admin/ref/[ref]', () => {
  const params = (ref: string) => ({ params: Promise.resolve({ ref }) });

  it('needs a valid session', async () => {
    await expect(RefPage(params('acme'))).rejects.toMatchObject({ to: '/admin/login' });
  });

  it('shows the visits made through that ref link', async () => {
    signedIn();
    collection = Promise.resolve({});
    journey.mockResolvedValue([{ start: '2026-12-18T09:00:00.000Z', country: 'CM', city: 'Bamenda', device: 'desktop', browser: 'Chrome', referrer: '', steps: [{ ts: '2026-12-18T09:00:00.000Z', type: 'pageview', path: '/resume', name: '', seconds: null }] }]);
    render(await RefPage(params('Acme%20Corp')));
    expect(journey.mock.calls[0][1]).toBe('acme-corp');
    expect(screen.getByRole('heading', { level: 1, name: /acme-corp/ })).toBeTruthy();
    expect(screen.getByText('/resume')).toBeTruthy();
  });

  it('sends a ref with nothing usable in it back to the dashboard', async () => {
    signedIn();
    collection = Promise.resolve({});
    await expect(RefPage(params('%20%20'))).rejects.toMatchObject({ to: '/admin' });
  });
});

describe('/admin/refs', () => {
  it('needs a valid session', async () => {
    await expect(RefsPage()).rejects.toMatchObject({ to: '/admin/login' });
  });

  it('offers the link builder for this site and lists every ref link', async () => {
    signedIn();
    collection = Promise.resolve({});
    refLinks.mockResolvedValue([{ key: 'acme', visitors: 2, views: 4, converted: true, firstSeen: '2026-12-15T10:00:00.000Z', lastSeen: '2026-12-18T09:45:00.000Z' }]);
    render(await RefsPage());
    expect(screen.getByLabelText('Who is it for?')).toBeTruthy();
    expect(screen.getByText('https://fadidev.com/?ref=')).toBeTruthy();
    expect(screen.getByRole('link', { name: 'acme' }).getAttribute('href')).toBe('/admin/ref/acme');
    expect(screen.getByText('Yes')).toBeTruthy();
  });
});

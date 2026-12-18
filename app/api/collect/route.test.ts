import { beforeEach, describe, expect, it, vi } from 'vitest';
import { signSession, SESSION_COOKIE } from '@/lib/analytics/session';

const insertOne = vi.fn();
let configured = true;
vi.mock('@/lib/analytics/db', () => ({
  eventsCollection: () => (configured ? Promise.resolve({ insertOne }) : null),
}));

const { POST } = await import('./route');

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
const req = (body: unknown, headers: Record<string, string> = {}) =>
  new Request('https://fadidev.com/api/collect', {
    method: 'POST',
    body: typeof body === 'string' ? body : JSON.stringify(body),
    headers: { 'user-agent': UA, 'x-forwarded-for': '203.0.113.9, 10.0.0.1', 'x-vercel-ip-country': 'CM', 'x-vercel-ip-city': 'Bamenda', ...headers },
  });

beforeEach(() => {
  insertOne.mockReset();
  configured = true;
  process.env.ANALYTICS_SALT = 'salt-for-tests';
  process.env.ADMIN_SECRET = 'admin-secret-long-enough-for-tests';
});

describe('POST /api/collect', () => {
  it('stores an anonymous page view with country, city, device and source, never the IP', async () => {
    const res = await POST(req({ type: 'pageview', path: '/projects/zigex', referrer: 'https://www.linkedin.com/feed', ref: 'acme' }));
    expect(res.status).toBe(204);
    const doc = insertOne.mock.calls[0][0];
    expect(doc).toMatchObject({ type: 'pageview', path: '/projects/zigex', referrer: 'linkedin.com', ref: 'acme', country: 'CM', city: 'Bamenda', device: 'desktop', browser: 'Chrome', os: 'Windows' });
    expect(doc.visitor).toMatch(/^[0-9a-f]{16}$/);
    expect(JSON.stringify(doc)).not.toContain('203.0.113.9');
    expect(doc.ts).toBeInstanceOf(Date);
  });

  it('ignores bots, junk, and the owner when logged in to the dashboard', async () => {
    await POST(req({ type: 'pageview', path: '/' }, { 'user-agent': 'Googlebot/2.1' }));
    await POST(req('not json'));
    await POST(req({ type: 'pageview', path: 'https://evil.com' }));
    await POST(req({ type: 'pageview', path: '/' }, { cookie: `${SESSION_COOKIE}=${signSession(process.env.ADMIN_SECRET!)}` }));
    expect(insertOne).not.toHaveBeenCalled();
  });

  it('does nothing (and does not fail) when the database is not configured', async () => {
    configured = false;
    const res = await POST(req({ type: 'pageview', path: '/' }));
    expect(res.status).toBe(204);
  });

  it('keeps answering 204 if the database write fails', async () => {
    insertOne.mockRejectedValueOnce(new Error('down'));
    const res = await POST(req({ type: 'pageview', path: '/' }));
    expect(res.status).toBe(204);
  });
});

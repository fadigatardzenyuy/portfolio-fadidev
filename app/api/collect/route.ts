import { cleanPayload, deviceOf, isBot, referrerHost, visitorId } from '@/lib/analytics/core';
import { ALERT_QUIET_MS, sendRefAlert } from '@/lib/analytics/alert';
import { eventsCollection } from '@/lib/analytics/db';
import { SESSION_COOKIE, verifySession } from '@/lib/analytics/session';

export const dynamic = 'force-dynamic';

const done = () => new Response(null, { status: 204 });
const MAX_BODY = 2048;

const cookie = (header: string | null, name: string) =>
  header
    ?.split(';')
    .map((c) => c.trim().split('='))
    .find(([k]) => k === name)?.[1];

/**
 * Receives one anonymous page view or key moment from the site's tracker and stores it.
 * Always answers 204 (even on bad input or a database error) so tracking never breaks a page.
 */
export async function POST(request: Request) {
  const ua = request.headers.get('user-agent') ?? '';
  if (isBot(ua)) return done();
  if (verifySession(cookie(request.headers.get('cookie'), SESSION_COOKIE), process.env.ADMIN_SECRET)) return done(); // don't count the owner

  const text = await request.text().catch(() => '');
  if (!text || text.length > MAX_BODY) return done();
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return done();
  }
  const p = cleanPayload(body);
  if (!p) return done();

  const col = eventsCollection();
  if (!col) return done();

  const ip = (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || request.headers.get('x-real-ip') || '';
  const city = request.headers.get('x-vercel-ip-city');
  const salt = process.env.ANALYTICS_SALT || process.env.ADMIN_SECRET || 'portfolio';
  const now = new Date();
  const doc = {
    ts: now,
    type: p.type,
    path: p.path,
    name: p.name,
    ref: p.ref,
    referrer: referrerHost(p.referrer, new URL(request.url).host),
    country: request.headers.get('x-vercel-ip-country') ?? '',
    city: city ? decodeURIComponent(city) : '',
    ...deviceOf(ua),
    visitor: visitorId(salt, ip, ua),
  };
  try {
    const c = await col;
    await c.insertOne(doc);
    // A ref link opened for the first time in a while: tell the owner.
    if (doc.ref && doc.type === 'pageview' && process.env.RESEND_API_KEY) {
      const recent = await c.countDocuments({ ref: doc.ref, ts: { $gte: new Date(now.getTime() - ALERT_QUIET_MS) } });
      if (recent <= 1) await sendRefAlert({ ...doc, origin: new URL(request.url).origin });
    }
  } catch {
    // Analytics must never take the site down; a lost record or email is fine.
  }
  return done();
}

import { createHash } from 'node:crypto';

/** The key moments the site records, besides page views. */
export const EVENTS = {
  cv_download: 'CV downloaded',
  live_site: 'Live site opened',
  start_project: 'Start a project clicked',
  contact_sent: 'Contact form sent',
  email_click: 'Email clicked',
} as const;
export type EventName = keyof typeof EVENTS;

/** A ref tag as stored: lowercase letters, digits, '-' and '_', at most 60 characters. */
export const cleanRef = (ref: string) => ref.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 60);

export type CleanPayload = { type: 'pageview' | 'event'; path: string; name: EventName | ''; referrer: string; ref: string };

const MAX_PATH = 300;

/** Validates what the browser sent. Anything unexpected is dropped (returns null) rather than stored. */
export function cleanPayload(raw: unknown): CleanPayload | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  if (r.type !== 'pageview' && r.type !== 'event') return null;
  if (typeof r.path !== 'string' || !r.path.startsWith('/') || r.path.startsWith('//')) return null;
  const path = r.path.split(/[?#]/)[0];
  if (path.length > MAX_PATH) return null;
  let name: EventName | '' = '';
  if (r.type === 'event') {
    if (typeof r.name !== 'string' || !(r.name in EVENTS)) return null;
    name = r.name as EventName;
  }
  const referrer = typeof r.referrer === 'string' ? r.referrer.slice(0, 500) : '';
  const ref = typeof r.ref === 'string' ? cleanRef(r.ref) : '';
  return { type: r.type, path, name, referrer, ref };
}

const BOT = /bot|crawl|spider|slurp|facebookexternalhit|embedly|preview|headless|lighthouse|pagespeed|curl|wget|python|axios|node-fetch|postman|monitor|uptime/i;

/** True for crawlers, link previews, scripts and headless browsers, which are not counted. */
export const isBot = (ua: string) => !ua || BOT.test(ua);

/** Device type, browser and OS from the user agent. Coarse on purpose: enough for a chart, not for fingerprinting. */
export function deviceOf(ua: string): { device: 'mobile' | 'tablet' | 'desktop'; browser: string; os: string } {
  const device = /iPad|Tablet/i.test(ua) ? 'tablet' : /Mobi|iPhone|Android/i.test(ua) ? 'mobile' : 'desktop';
  const browser = /Edg\//.test(ua)
    ? 'Edge'
    : /OPR\/|Opera/.test(ua)
      ? 'Opera'
      : /Firefox\//.test(ua)
        ? 'Firefox'
        : /SamsungBrowser/.test(ua)
          ? 'Samsung Internet'
          : /Chrome\//.test(ua)
            ? 'Chrome'
            : /Safari\//.test(ua)
              ? 'Safari'
              : 'Other';
  const os = /iPhone|iPad|iOS/.test(ua)
    ? 'iOS'
    : /Android/.test(ua)
      ? 'Android'
      : /Windows/.test(ua)
        ? 'Windows'
        : /Mac OS X|Macintosh/.test(ua)
          ? 'macOS'
          : /Linux/.test(ua)
            ? 'Linux'
            : 'Other';
  return { device, browser, os };
}

/**
 * An anonymous visitor ID: a hash of a secret salt, the UTC date, the IP and the user agent.
 * It counts unique visitors within a day, rotates daily so nobody can be followed over time, and the
 * IP itself is never stored (the same approach Plausible uses).
 */
export function visitorId(salt: string, ip: string, ua: string, now = new Date()): string {
  const day = now.toISOString().slice(0, 10);
  return createHash('sha256').update(`${salt}|${day}|${ip}|${ua}`).digest('hex').slice(0, 16);
}

/** Host of an external referrer ('linkedin.com'), or '' for direct visits and the site's own pages. */
export function referrerHost(referrer: string, ownHost: string): string {
  try {
    const host = new URL(referrer).host.replace(/^www\./, '');
    return host === ownHost.replace(/^www\./, '') ? '' : host;
  } catch {
    return '';
  }
}

import { describe, expect, it } from 'vitest';
import { cleanPayload, deviceOf, isBot, referrerHost, visitorId } from './core';

const CHROME_MAC = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1';
const ANDROID_FF = 'Mozilla/5.0 (Android 14; Mobile; rv:133.0) Gecko/133.0 Firefox/133.0';
const EDGE_WIN = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36 Edg/131.0';

describe('deviceOf', () => {
  it('reads device, browser and OS from the user agent', () => {
    expect(deviceOf(CHROME_MAC)).toEqual({ device: 'desktop', browser: 'Chrome', os: 'macOS' });
    expect(deviceOf(IPHONE)).toEqual({ device: 'mobile', browser: 'Safari', os: 'iOS' });
    expect(deviceOf(ANDROID_FF)).toEqual({ device: 'mobile', browser: 'Firefox', os: 'Android' });
    expect(deviceOf(EDGE_WIN)).toEqual({ device: 'desktop', browser: 'Edge', os: 'Windows' });
    expect(deviceOf('')).toEqual({ device: 'desktop', browser: 'Other', os: 'Other' });
  });
});

describe('isBot', () => {
  it('spots crawlers, previews and headless browsers', () => {
    for (const ua of ['Googlebot/2.1', 'Mozilla/5.0 (compatible; bingbot/2.0)', 'facebookexternalhit/1.1', 'LinkedInBot/1.0', 'HeadlessChrome/120', 'curl/8.0', '']) expect(isBot(ua)).toBe(true);
    expect(isBot(CHROME_MAC)).toBe(false);
  });
});

describe('visitorId', () => {
  it('is stable within a day, changes the next day, and never contains the IP', () => {
    const a = visitorId('salt', '203.0.113.9', CHROME_MAC, new Date('2026-12-18T09:00:00Z'));
    expect(visitorId('salt', '203.0.113.9', CHROME_MAC, new Date('2026-12-18T22:00:00Z'))).toBe(a);
    expect(visitorId('salt', '203.0.113.9', CHROME_MAC, new Date('2026-12-19T09:00:00Z'))).not.toBe(a);
    expect(visitorId('salt', '198.51.100.1', CHROME_MAC, new Date('2026-12-18T09:00:00Z'))).not.toBe(a);
    expect(a).toMatch(/^[0-9a-f]{16}$/);
    expect(a).not.toContain('203');
  });
});

describe('referrerHost', () => {
  it('keeps only the host of external referrers', () => {
    expect(referrerHost('https://www.linkedin.com/feed/?x=1', 'fadidev.com')).toBe('linkedin.com');
    expect(referrerHost('https://fadidev.com/projects', 'fadidev.com')).toBe('');
    expect(referrerHost('', 'fadidev.com')).toBe('');
    expect(referrerHost('not a url', 'fadidev.com')).toBe('');
  });
});

describe('cleanPayload', () => {
  it('accepts a page view and normalises it', () => {
    expect(cleanPayload({ type: 'pageview', path: '/projects/zigex?x=1#top', referrer: 'https://google.com/', ref: ' Acme ' })).toEqual({
      type: 'pageview',
      path: '/projects/zigex',
      name: '',
      referrer: 'https://google.com/',
      ref: 'acme',
    });
  });

  it('accepts only known event names', () => {
    expect(cleanPayload({ type: 'event', name: 'cv_download', path: '/resume' })?.name).toBe('cv_download');
    expect(cleanPayload({ type: 'event', name: 'hack', path: '/' })).toBeNull();
  });

  it('rejects junk', () => {
    for (const bad of [null, 'x', {}, { type: 'pageview' }, { type: 'pageview', path: 'http://evil.com' }, { type: 'pageview', path: '/' + 'a'.repeat(400) }, { type: 'other', path: '/' }])
      expect(cleanPayload(bad)).toBeNull();
  });
});

import { expect, it } from 'vitest';
import sitemap from './sitemap';

it('lists the new about, services and contact pages', () => {
  const urls = sitemap().map((e) => e.url);
  for (const path of ['/about', '/services', '/contact']) {
    expect(urls).toContain(`https://fadidev-studio.vercel.app${path}`);
  }
});

it('keeps the private dashboard out of search engines', async () => {
  const { default: robots } = await import('./robots');
  const rules = robots().rules as { disallow: string[] };
  expect(rules.disallow).toEqual(expect.arrayContaining(['/admin', '/api/']));
  expect(sitemap().map((e) => e.url).some((u) => u.includes('/admin'))).toBe(false);
});

import { expect, it } from 'vitest';
import sitemap from './sitemap';

it('lists the new about, services and contact pages', () => {
  const urls = sitemap().map((e) => e.url);
  for (const path of ['/about', '/services', '/contact']) {
    expect(urls).toContain(`https://fadidev-studio.vercel.app${path}`);
  }
});

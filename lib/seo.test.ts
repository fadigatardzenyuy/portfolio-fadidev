import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

import manifest from '@/app/manifest';
import robots from '@/app/robots';
import { BRAND, PERSON_JSON_LD, SITE_DESCRIPTION, SITE_TITLE, SITE_URL, siteMetadata } from './seo';

const read = (f: string) => readFileSync(f, 'utf8');

describe('site metadata', () => {
  it('describes Abdul as he is now: full-stack & DevOps engineer, Zigex CTO, Bamenda', () => {
    expect(SITE_TITLE).toBe('Abdul Fadiga | Full-Stack & DevOps Engineer');
    expect(SITE_DESCRIPTION).toMatch(/Zigex/);
    expect(SITE_DESCRIPTION).toMatch(/Bamenda/);
    expect(SITE_DESCRIPTION.length).toBeLessThanOrEqual(160);
    expect(siteMetadata.metadataBase?.toString()).toBe(`${SITE_URL}/`);
    expect(siteMetadata.openGraph).toMatchObject({ siteName: 'Abdul Fadiga', type: 'website' });
    expect(siteMetadata.twitter).toMatchObject({ card: 'summary_large_image' });
  });

  it('lists current roles in structured data and uses the cleaned photo, not the phone original', () => {
    const json = JSON.stringify(PERSON_JSON_LD);
    expect(json).toMatch(/Zigex/);
    expect(json).toMatch(/Rinork/);
    expect(json).not.toMatch(/profile\.jpg/);
    expect(json).toContain(`${SITE_URL}/badge/hero.jpg`);
    expect(existsSync('public/profile.jpg')).toBe(false);
  });

  it('keeps the domain in one place', () => {
    for (const f of ['app/layout.tsx', 'app/sitemap.ts', 'app/robots.ts', 'app/projects/[slug]/page.tsx', 'app/blog/[slug]/page.tsx', 'app/feed.xml/route.ts', 'lib/og.tsx'])
      expect(read(f)).not.toContain('https://fadidev-studio.vercel.app');
    expect(robots().sitemap).toBe(`${SITE_URL}/sitemap.xml`);
  });
});

describe('brand: Forest & Lime everywhere, no leftover indigo', () => {
  it('uses the site palette for the manifest', () => {
    const m = manifest();
    expect(m.theme_color).toBe(BRAND.forest);
    expect(m.background_color).toBe(BRAND.paper);
  });

  it('has no old indigo in icons, share cards or favicon', () => {
    for (const f of ['app/icon.tsx', 'app/apple-icon.tsx', 'app/icon-192/route.tsx', 'app/icon-512/route.tsx', 'lib/og.tsx', 'app/manifest.ts', 'public/favicon.svg'])
      expect(read(f).toLowerCase()).not.toMatch(/6366f1|99,\s*102,\s*241/);
    expect(read('public/favicon.svg')).toContain(BRAND.forest);
    expect(read('public/favicon.svg')).toContain(BRAND.lime);
  });

  it('gives each project its own share card', () => {
    expect(existsSync('app/projects/[slug]/opengraph-image.tsx')).toBe(true);
  });
});

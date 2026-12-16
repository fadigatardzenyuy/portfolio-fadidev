import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { getProjectBySlug } from './projects';

const OLD = ['camland/hero.png', 'camland/map-view.png', 'camland/parcel-detail.png'];
const USERS = ['lib/projects.ts', 'lib/services.ts', 'components/home/process.tsx', 'app/about/page.tsx'];

describe('CamLand captures', () => {
  it('uses the new dev.camland.cm captures', () => {
    const p = getProjectBySlug('camland')!;
    expect(p.coverImage).toBe('/projects/camland/map.png');
    expect(p.screenshots).toEqual([
      '/projects/camland/map.png',
      '/projects/camland/country.png',
      '/projects/camland/parcel.png',
      '/projects/camland/browse.png',
    ]);
    for (const s of p.screenshots!) expect(existsSync(join('public', s))).toBe(true);
  });

  it('leaves no page pointing at the old CamLand images', () => {
    for (const f of USERS) for (const old of OLD) expect(readFileSync(f, 'utf8')).not.toContain(old);
  });
});

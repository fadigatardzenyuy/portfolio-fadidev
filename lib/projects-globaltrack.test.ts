import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { getProjectBySlug } from './projects';

describe('GlobalTrack captures', () => {
  it('uses the current getglobaltrack.com captures, homepage first, keeping the tracking result', () => {
    const p = getProjectBySlug('logistics-tracking')!;
    expect(p.coverImage).toBe('/projects/logistics-tracking/home.png');
    expect(p.screenshots).toEqual([
      '/projects/logistics-tracking/home.png',
      '/projects/logistics-tracking/tracking-detail.png',
      '/projects/logistics-tracking/corridors.png',
      '/projects/logistics-tracking/quote.png',
      '/projects/logistics-tracking/routes.png',
    ]);
    for (const s of p.screenshots!) expect(existsSync(join('public', s))).toBe(true);
  });
});

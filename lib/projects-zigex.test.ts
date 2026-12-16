import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { getProjectBySlug } from './projects';

const OLD = ['zigex/landing.png', 'zigex/matching-results.png', 'zigex/community.png'];
const USERS = ['lib/projects.ts', 'lib/services.ts', 'components/home/process.tsx', 'app/about/page.tsx'];

describe('Zigex captures', () => {
  it('uses the current zigexconnect.com captures', () => {
    const p = getProjectBySlug('zigex')!;
    expect(p.href).toBe('https://www.zigexconnect.com/');
    expect(p.coverImage).toBe('/projects/zigex/home.png');
    expect(p.screenshots).toEqual([
      '/projects/zigex/home.png',
      '/projects/zigex/opportunities.png',
      '/projects/zigex/features.png',
      '/projects/zigex/companies.png',
    ]);
    for (const s of p.screenshots!) expect(existsSync(join('public', s))).toBe(true);
  });

  it('leaves no page pointing at the old Zigex images', () => {
    for (const f of USERS) for (const old of OLD) expect(readFileSync(f, 'utf8')).not.toContain(old);
  });
});

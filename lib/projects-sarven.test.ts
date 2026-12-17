import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { getProjectBySlug, PROJECTS } from './projects';

describe('S.ARVÉN Clinic project', () => {
  it('is listed as in progress, linking to its preview address until the domain is set up', () => {
    const p = getProjectBySlug('sarven')!;
    expect(p).toBeDefined();
    expect(p.title).toBe('S.ARVÉN Clinic');
    expect(p.status).toBe('In Progress');
    expect(p.href).toBe('https://sarven.vercel.app/');
    expect(PROJECTS.findIndex((x) => x.slug === 'sarven')).toBe(2);
  });

  it('uses captures of the live site that exist on disk', () => {
    const p = getProjectBySlug('sarven')!;
    expect(p.coverImage).toBe('/projects/sarven/home.png');
    expect(p.laptopImage).toBe('/projects/sarven/laptop.jpg');
    expect(p.phoneImage).toBe('/projects/sarven/phone.jpg');
    expect(p.screenshots).toHaveLength(5);
    for (const s of [p.coverImage, p.laptopImage!, p.phoneImage!, ...p.screenshots!]) expect(existsSync(join('public', s))).toBe(true);
  });
});

import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { getProjectBySlug } from './projects';

describe('Rinork project', () => {
  it('is listed as a live project linking to rinork.com', () => {
    const p = getProjectBySlug('rinork');
    expect(p).toBeDefined();
    expect(p!.status).toBe('Live');
    expect(p!.href).toBe('https://rinork.com');
    expect(p!.stack[0]).toBe('Next.js');
  });

  it('uses real captures of the site that exist on disk', () => {
    const p = getProjectBySlug('rinork')!;
    expect(p.coverImage).toBe('/projects/rinork/home.png');
    expect(p.screenshots).toHaveLength(4);
    for (const s of [p.coverImage, ...(p.screenshots ?? [])]) expect(existsSync(join('public', s))).toBe(true);
  });
});

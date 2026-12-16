import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { getProjectBySlug } from './projects';

describe('Roxy Puppy Club captures', () => {
  it('uses the current roxypuppyclub.com captures, homepage first', () => {
    const p = getProjectBySlug('pet-rental')!;
    expect(p.coverImage).toBe('/projects/pet-rental/home.png');
    expect(p.screenshots).toEqual([
      '/projects/pet-rental/home.png',
      '/projects/pet-rental/catalog.png',
      '/projects/pet-rental/dog.png',
      '/projects/pet-rental/gallery.png',
      '/projects/pet-rental/request.png',
    ]);
    for (const s of p.screenshots!) expect(existsSync(join('public', s))).toBe(true);
  });
});

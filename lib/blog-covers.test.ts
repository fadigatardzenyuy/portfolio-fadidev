import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { expect, it } from 'vitest';

import { getAllPosts } from './blog';

it('serves every post cover from the site itself, so no remote host can break the blog', () => {
  const posts = getAllPosts();
  expect(posts.length).toBeGreaterThan(0);
  for (const p of posts) {
    expect(p.coverImage.startsWith('/')).toBe(true);
    expect(existsSync(join('public', p.coverImage))).toBe(true);
  }
});

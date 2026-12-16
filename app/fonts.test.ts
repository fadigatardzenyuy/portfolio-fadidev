import { existsSync, readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

// Fonts are self-hosted: a build must never depend on downloading from Google Fonts.
it('loads fonts from files in the repo, not from Google at build time', () => {
  const layout = readFileSync('app/layout.tsx', 'utf8');
  expect(layout).not.toMatch(/next\/font\/google/);
  for (const f of ['inter', 'inter-tight', 'jetbrains-mono', 'anton']) {
    expect(existsSync(`app/fonts/${f}-latin.woff2`)).toBe(true);
  }
});

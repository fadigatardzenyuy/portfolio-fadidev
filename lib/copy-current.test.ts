import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

it('has no leftover "UI/UX-focused" title in the footer or pitch', () => {
  for (const f of ['components/site/site-footer.tsx', 'lib/profile.ts']) expect(readFileSync(f, 'utf8')).not.toMatch(/UI\/UX-focused/);
});

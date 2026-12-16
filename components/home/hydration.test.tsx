// @vitest-environment jsdom
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

// Server renders with reduced motion unknown (false); a reduced-motion browser
// renders with true. The markup must be identical or React won't patch it.
let reduced = false;
vi.mock('framer-motion', async (orig) => {
  const mod = await orig<typeof import('framer-motion')>();
  return { ...mod, useReducedMotion: () => reduced };
});

import { PROJECTS } from '@/lib/projects';
import { Statement } from './statement';
import { WorkStack } from './work-stack';

const both = (el: () => React.ReactElement) => {
  reduced = false;
  const server = renderToString(el());
  reduced = true;
  const client = renderToString(el());
  reduced = false;
  return [server, client];
};

describe('reduced motion is handled without a hydration mismatch', () => {
  it('Statement renders the same markup either way and lets CSS reveal the words', () => {
    const [a, b] = both(() => <Statement />);
    expect(b).toBe(a);
    expect(a).toMatch(/motion-reduce:!text-ink/);
  });

  it('WorkStack renders the same markup either way and lets CSS unstick the cards', () => {
    const [a, b] = both(() => <WorkStack projects={PROJECTS} />);
    expect(b).toBe(a);
    expect(a).toMatch(/motion-reduce:!static/);
  });
});

// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { beforeEach, expect, it, vi } from 'vitest';


import Home from './page';

// Static page for content checks: reduced motion, so entrance animations don't hide anything.
beforeEach(() =>
  vi.stubGlobal('matchMedia', (q: string) => ({
    matches: q.includes('reduce') && !q.includes('no-preference'),
    media: q,
    addListener() {},
    removeListener() {},
    addEventListener() {},
    removeEventListener() {},
  })),
);

it('assembles the studio homepage with one h1 and the nav anchors', () => {
  const { container } = render(<Home />);
  expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  for (const id of ['work', 'about', 'contact']) expect(container.querySelector(`#${id}`)).not.toBeNull();
});

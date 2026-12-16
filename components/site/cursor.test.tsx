// @vitest-environment jsdom
import { render } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { Cursor } from './cursor';

const mockMedia = (fine: boolean, reduced = false) =>
  vi.stubGlobal('matchMedia', (q: string) => ({
    matches: q.includes('pointer: fine') ? fine : q.includes('reduce') ? reduced : false,
    addEventListener() {},
    removeEventListener() {},
  }));

afterEach(() => vi.unstubAllGlobals());

it('stays off on touch devices', () => {
  mockMedia(false);
  const { container } = render(<Cursor />);
  expect(container.innerHTML).toBe('');
});

it('stays off when motion is reduced', () => {
  mockMedia(true, true);
  const { container } = render(<Cursor />);
  expect(container.innerHTML).toBe('');
});

it('shows a decorative dot with a mouse', () => {
  mockMedia(true);
  const { container } = render(<Cursor />);
  const dot = container.firstElementChild as HTMLElement;
  expect(dot.getAttribute('aria-hidden')).toBe('true');
  expect(dot.className).toMatch(/pointer-events-none/);
});

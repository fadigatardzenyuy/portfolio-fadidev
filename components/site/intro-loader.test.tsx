// @vitest-environment jsdom
import { act, fireEvent, render } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

vi.mock('framer-motion', async (orig) => {
  const mod = await orig<typeof import('framer-motion')>();
  return { ...mod, useReducedMotion: () => false };
});

import { IntroLoader } from './intro-loader';

beforeEach(() => sessionStorage.clear());
afterEach(() => vi.useRealTimers());

it('renders nothing when already seen this session', () => {
  sessionStorage.setItem('intro-seen', '1');
  const { container } = render(<IntroLoader />);
  expect(container.querySelector('[data-intro]')).toBeNull();
});

it('plays once, then remembers it was seen', () => {
  vi.useFakeTimers();
  const { container } = render(<IntroLoader />);
  expect(container.querySelector('[data-intro]')).not.toBeNull();
  act(() => vi.advanceTimersByTime(2000));
  expect(sessionStorage.getItem('intro-seen')).toBe('1');
});

it('can be skipped with a click', () => {
  const { container } = render(<IntroLoader />);
  fireEvent.click(container.querySelector('[data-intro]') as Element);
  expect(sessionStorage.getItem('intro-seen')).toBe('1');
});

it('cycles a status word while loading, on a dark screen', () => {
  vi.useFakeTimers();
  const { container } = render(<IntroLoader />);
  const intro = container.querySelector('[data-intro]') as HTMLElement;
  expect(intro.className).toMatch(/bg-ink/);
  const word = () => container.querySelector('[data-intro-word]')?.textContent;
  const first = word();
  expect(first).toBe('Discover');
  act(() => vi.advanceTimersByTime(400));
  expect(word()).not.toBe(first);
});

it('announces intro:done when it starts leaving, so the hero can play its entrance', () => {
  const spy = vi.fn();
  window.addEventListener('intro:done', spy);
  const { container } = render(<IntroLoader />);
  fireEvent.click(container.querySelector('[data-intro]') as Element);
  expect(spy).toHaveBeenCalledTimes(1);
  window.removeEventListener('intro:done', spy);
});

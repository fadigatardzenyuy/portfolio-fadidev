// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

let reduced = false;
vi.mock('framer-motion', async (orig) => {
  const mod = await orig<typeof import('framer-motion')>();
  return { ...mod, useReducedMotion: () => reduced };
});

import { Statement, STATEMENT } from './statement';

describe('Statement', () => {
  it('uses the first sentence of his bio, word by word', () => {
    expect(STATEMENT).toBe("I care as much about how something looks and feels as how it's built.");
    render(<Statement />);
    const heading = screen.getByRole('heading', { level: 2 });
    expect(heading.textContent?.replace(/\s+/g, ' ').trim()).toBe(STATEMENT);
  });

  it('shows every word fully when motion is reduced', () => {
    reduced = true;
    const { container } = render(<Statement />);
    const words = [...container.querySelectorAll('[data-word]')] as HTMLElement[];
    expect(words.length).toBeGreaterThan(5);
    for (const w of words) expect(w.style.opacity === '' || w.style.opacity === '1').toBe(true);
    reduced = false;
  });

  it('lists tech chips with real project counts', () => {
    render(<Statement />);
    expect(screen.getByText('React')).toBeTruthy();
    expect(screen.getAllByText(/\d+ projects?$/).length).toBeGreaterThan(0);
  });
});

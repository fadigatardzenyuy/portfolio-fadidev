// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Statement, STATEMENT } from './statement';

describe('Statement', () => {
  it('uses the first sentence of his bio, word by word', () => {
    expect(STATEMENT).toBe("I care as much about how something looks and feels as how it's built.");
    render(<Statement />);
    const heading = screen.getByRole('heading', { level: 2 });
    expect(heading.textContent?.replace(/\s+/g, ' ').trim()).toBe(STATEMENT);
  });

  it('reveals words by colour, and shows them fully when motion is reduced (via CSS)', () => {
    const { container } = render(<Statement />);
    const words = [...container.querySelectorAll('[data-word]')] as HTMLElement[];
    expect(words.length).toBeGreaterThan(5);
    for (const w of words) expect(w.className).toMatch(/motion-reduce:!text-ink/);
  });

  it('lists tech chips with icons and real project counts', () => {
    const { container } = render(<Statement />);
    expect(screen.getByText('React')).toBeTruthy();
    const counts = [...container.querySelectorAll('ul[aria-label] li span.ml-auto')].map((el) => el.textContent?.replace(/\s+/g, ' ').trim());
    expect(counts.length).toBeGreaterThan(0);
    for (const c of counts) expect(c).toMatch(/^\d+ projects?$/);
    expect(container.querySelectorAll('ul[aria-label] svg').length).toBeGreaterThan(3);
  });

  it('has What I do / Who it’s for / What you get columns and an About me link', () => {
    render(<Statement />);
    for (const h of ['What I do', "Who it's for", 'What you get']) expect(screen.getByRole('heading', { level: 3, name: h })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'About me' }).getAttribute('href')).toBe('/about');
  });
});

describe('Statement chips like the reference', () => {
  it('shows the seven most-used technologies, core stack first on ties', () => {
    render(<Statement />);
    const items = [...screen.getByRole('list', { name: 'Technologies across my projects' }).querySelectorAll('li')];
    expect(items).toHaveLength(7);
    expect(items.slice(0, 4).map((li) => li.textContent?.replace(/\d.*$/, '').trim())).toEqual(['Next.js', 'React', 'TypeScript', 'Tailwind CSS']);
  });

  it('stretches an odd last chip across both columns on phones', () => {
    render(<Statement />);
    const items = [...screen.getByRole('list', { name: 'Technologies across my projects' }).querySelectorAll('li')];
    expect(items.at(-1)!.className).toMatch(/max-md:col-span-2/);
  });
});

describe('Statement chips on phones', () => {
  it('lay out as a two-column grid with the count on the right', () => {
    render(<Statement />);
    const list = screen.getByRole('list', { name: 'Technologies across my projects' });
    expect(list.className).toMatch(/max-md:grid-cols-2/);
  });
});

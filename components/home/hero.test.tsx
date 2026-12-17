// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { PITCH } from '@/lib/profile';
import { Hero, trustedOrgs } from './hero';

// Content tests run as a static page: reduced motion, so the entrance doesn't hide anything.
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

describe('Hero', () => {
  it('leads with the pitch as the only h1', () => {
    render(<Hero />);
    const h1s = screen.getAllByRole('heading', { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0].textContent).toBe(PITCH);
  });

  it('shows his photo in front of a decorative giant name', () => {
    const { container } = render(<Hero />);
    expect(screen.getByRole('img', { name: 'Abdul Fadiga' })).toBeTruthy();
    const name = container.querySelector('[data-giant-name]') as HTMLElement;
    expect(name.textContent).toBe('ABDUL');
    expect(name.getAttribute('aria-hidden')).toBe('true');
  });

  it('links to work, contact and the résumé', () => {
    render(<Hero />);
    expect(screen.getByRole('link', { name: /View my work/ }).getAttribute('href')).toBe('#work');
    expect(screen.getByRole('link', { name: /Get in touch/ }).getAttribute('href')).toBe('/contact');
    expect(screen.getByRole('link', { name: /Download CV/ }).getAttribute('href')).toBe('/resume');
    expect(screen.getByRole('link', { name: /View in browser/ }).getAttribute('href')).toBe('/resume');
  });

  it('has the avatar logo chip and decorative code tags around the name', () => {
    const { container } = render(<Hero />);
    expect(screen.getByRole('link', { name: 'Abdul — home' }).getAttribute('href')).toBe('/');
    const tags = [...container.querySelectorAll('[data-code-tag]')].map((t) => t.textContent);
    expect(tags).toEqual(['<h1>', '</h1>']);
    for (const t of container.querySelectorAll('[data-code-tag]')) expect(t.closest('[aria-hidden="true"]')).not.toBeNull();
  });

  it('shows availability under a label', () => {
    render(<Hero />);
    expect(screen.getByText('Available for work')).toBeTruthy();
  });

  it('highlights his name and the promise in the pitch, like the reference', () => {
    const { container } = render(<Hero />);
    const marks = [...container.querySelectorAll('h1 [data-hl]')].map((m) => m.textContent);
    expect(marks).toEqual(['Abdul Fadiga', 'fast, reliable']);
  });

  it('hides the trusted-by row on phones, as the reference does', () => {
    const { container } = render(<Hero />);
    expect((container.querySelector('[data-trusted]') as HTMLElement).className).toMatch(/max-md:hidden/);
  });

  it('shows who trusts him, from the real testimonials', () => {
    render(<Hero />);
    for (const initials of ['VT', 'NS', 'BE']) expect(screen.getByText(initials)).toBeTruthy();
    expect(trustedOrgs()).toEqual(['SEED', 'GDG On Campus Bamenda', 'StartupCMR']);
  });

  it('puts the pitch before the photo in reading order (phones read it first)', () => {
    render(<Hero />);
    const h1 = screen.getByRole('heading', { level: 1 });
    const img = screen.getByRole('img', { name: 'Abdul Fadiga' });
    expect(h1.compareDocumentPosition(img) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });
});

describe('Hero 3D layers', () => {
  it('splits the giant name into letters and stacks the layers by depth', () => {
    const { container } = render(<Hero />);
    const letters = [...container.querySelectorAll('[data-hero-letter]')].map((l) => l.textContent);
    expect(letters).toEqual(['A', 'B', 'D', 'U', 'L']);
    const depths = [...container.querySelectorAll('[data-depth]')].map((l) => Number(l.getAttribute('data-depth')));
    expect(depths).toEqual(expect.arrayContaining([-0.35, 1]));
    expect(container.querySelector('[data-hero-photo]')?.getAttribute('data-depth')).toBe('1');
    expect(container.querySelector('[data-hero-stage]')).not.toBeNull();
    expect(container.querySelectorAll('[data-hero-line]').length).toBeGreaterThanOrEqual(3);
  });
});

describe('Hero on phones', () => {
  it('shows the photo first, with a round menu button in the card header', () => {
    const { container } = render(<Hero />);
    expect(screen.getByRole('button', { name: 'Open menu' }).className).toMatch(/lg:hidden/);
    expect((container.querySelector('[data-hero-panel]') as HTMLElement).className).toMatch(/(^|\s)order-2/);
    expect((container.querySelector('[data-hero-stage]')?.parentElement as HTMLElement).className).toMatch(/(^|\s)order-1/);
  });
});

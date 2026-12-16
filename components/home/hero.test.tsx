// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PITCH } from '@/lib/profile';
import { Hero, trustedOrgs } from './hero';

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

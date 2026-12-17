// @vitest-environment jsdom
import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { BADGE, EDUCATION, EXPERIENCE, TOOLS } from '@/lib/profile';
import { FAQ, PHASES } from '@/lib/copy';
import { SERVICES } from '@/lib/services';
import { About } from './about';
import { Cta } from './cta';
import { Faq } from './faq';
import { Process } from './process';
import { Resume } from './resume';
import { Services } from './services';

describe('Services', () => {
  it('lists five services, each with a small thumbnail beside its title on phones', () => {
    expect(SERVICES.map((s) => s.title)).toEqual([
      'UI/UX design',
      'Frontend engineering',
      'Full-stack products',
      'Design systems',
      'Mentoring & workshops',
    ]);
    const { container } = render(<Services />);
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(5);
    expect(container.querySelectorAll('[data-thumb]')).toHaveLength(5);
    for (const t of container.querySelectorAll('[data-thumb]')) expect((t as HTMLElement).className).toMatch(/lg:hidden/);
    expect(container.querySelectorAll('[data-inline-preview]')).toHaveLength(0);
  });

  it('keeps phone rows compact like the reference: descriptions only on desktop', () => {
    render(<Services />);
    for (const s of SERVICES) expect(screen.getByText(s.desc).className).toMatch(/max-lg:hidden/);
  });

  it('matches the reference header and puts each description beside its title', () => {
    render(<Services />);
    expect(screen.getByRole('heading', { level: 2, name: 'Five things I do well' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'All services' }).getAttribute('href')).toBe('/services');
    for (const s of SERVICES) expect(screen.getByText(s.desc)).toBeTruthy();
  });
});

describe('Process', () => {
  it('shows four phases as a bento with timing labels', () => {
    expect(PHASES).toHaveLength(4);
    const { container } = render(<Process />);
    const cards = container.querySelectorAll('[data-phase]');
    expect(cards).toHaveLength(4);
    for (const p of PHASES) {
      expect(screen.getByRole('heading', { level: 3, name: p.title })).toBeTruthy();
      expect(screen.getByText(p.when)).toBeTruthy();
    }
  });
});

describe('About', () => {
  it('is the #about anchor with his photo and a two-tone headline', () => {
    const { container } = render(<About />);
    expect(container.querySelector('section#about')).not.toBeNull();
    expect(screen.getByRole('img', { name: 'Abdul Fadiga' })).toBeTruthy();
    const h2 = screen.getByRole('heading', { level: 2 });
    expect(h2.querySelector('[data-tone="muted"]')).not.toBeNull();
  });
});

describe('Resume', () => {
  it('shows a dark CV card and Now / Also / Education / Tools rows from his résumé', () => {
    render(<Resume />);
    expect(screen.getByRole('heading', { level: 2, name: 'My résumé' })).toBeTruthy();
    expect(screen.getByRole('link', { name: /Download CV/ }).getAttribute('href')).toBe('/resume');
    for (const e of EXPERIENCE) expect(screen.getByText(`${e.role}, ${e.org.split(' — ')[0]}`)).toBeTruthy();
    expect(screen.getByText(EDUCATION.degree)).toBeTruthy();
    const tools = screen.getByRole('list', { name: 'Tools' });
    expect(within(tools).getAllByRole('listitem')).toHaveLength(TOOLS.length);
  });
});

describe('Faq', () => {
  it('expands one answer at a time', () => {
    render(<Faq />);
    expect(screen.getByRole('heading', { level: 2, name: /Questions,\s*answered/ })).toBeTruthy();
    const buttons = screen.getAllByRole('button');
    expect(buttons).toHaveLength(FAQ.length);
    expect(buttons[0].getAttribute('aria-expanded')).toBe('true');
    fireEvent.click(buttons[1]);
    expect(buttons[1].getAttribute('aria-expanded')).toBe('true');
    expect(buttons[0].getAttribute('aria-expanded')).toBe('false');
    expect(screen.getByRole('link', { name: 'Write to me' }).getAttribute('href')).toBe('/contact');
  });
});

describe('Cta', () => {
  it('is the #contact anchor pointing to the contact page and email, without a form', () => {
    const { container } = render(<Cta />);
    expect(container.querySelector('section#contact')).not.toBeNull();
    expect(container.querySelector('form')).toBeNull();
    expect(screen.getByRole('link', { name: /Start a project/ }).getAttribute('href')).toBe('/contact');
    expect(screen.getAllByRole('link').some((a) => a.getAttribute('href') === `mailto:${BADGE.email}`)).toBe(true);
  });
});

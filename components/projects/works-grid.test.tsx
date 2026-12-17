// @vitest-environment jsdom
import { fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { PROJECTS } from '@/lib/projects';
import { WorksGrid, typeSlug } from './works-grid';

afterEach(() => window.history.replaceState(null, '', '/projects'));

const pad = (n: number) => String(n).padStart(2, '0');

it('shows every project as an image card with title, stat line and View case cursor', () => {
  const { container } = render(<WorksGrid projects={PROJECTS} />);
  expect(screen.getByRole('heading', { level: 1, name: /Work/ })).toBeTruthy();
  for (const p of PROJECTS) {
    const link = screen.getByRole('link', { name: new RegExp(p.title) });
    expect(link.getAttribute('href')).toBe(`/projects/${p.slug}`);
    expect(link.getAttribute('data-cursor')).toBe('View case');
    expect(screen.getAllByText(`${p.keyCapabilities?.length ?? 0}`, { selector: '[data-stat-number]' }).length).toBeGreaterThan(0);
  }
  expect(container.querySelectorAll('[data-work-card]')).toHaveLength(PROJECTS.length);
});

describe('Works header like the reference', () => {
  it('puts the count beside "Work" and adds an intro with a Talk about your project link', () => {
    const { container } = render(<WorksGrid projects={PROJECTS} />);
    expect(container.querySelector('h1 sup')?.textContent).toBe(`(${pad(PROJECTS.length)})`);
    expect(screen.getByText(/designed and built end to end/i)).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Talk about your project' }).getAttribute('href')).toBe('/contact');
  });
});

describe('Works type filter', () => {
  const types = [...new Set(PROJECTS.map((p) => p.category))];

  it('offers All plus one chip per project type, each with its count', () => {
    render(<WorksGrid projects={PROJECTS} />);
    const group = screen.getByRole('group', { name: 'Filter by type' });
    expect(within(group).getByRole('button', { name: `All ${PROJECTS.length}` }).getAttribute('aria-pressed')).toBe('true');
    for (const t of types) {
      const n = PROJECTS.filter((p) => p.category === t).length;
      expect(within(group).getByRole('button', { name: `${t} ${n}` })).toBeTruthy();
    }
  });

  it('filters the cards, updates the count and the URL', () => {
    const { container } = render(<WorksGrid projects={PROJECTS} />);
    const t = 'E-Commerce';
    const n = PROJECTS.filter((p) => p.category === t).length;
    fireEvent.click(screen.getByRole('button', { name: `${t} ${n}` }));
    expect(container.querySelectorAll('[data-work-card]')).toHaveLength(n);
    expect(container.querySelector('h1 sup')?.textContent).toBe(`(${pad(n)})`);
    expect(window.location.search).toBe(`?type=${typeSlug(t)}`);
  });

  it('opens already filtered from a shared link', () => {
    window.history.replaceState(null, '', `/projects?type=${typeSlug('Company Website')}`);
    const { container } = render(<WorksGrid projects={PROJECTS} />);
    expect(container.querySelectorAll('[data-work-card]')).toHaveLength(PROJECTS.filter((p) => p.category === 'Company Website').length);
  });
});

describe('Works Grid / Index views', () => {
  it('switches to an index list with each project, its type and summary', () => {
    const { container } = render(<WorksGrid projects={PROJECTS} />);
    expect(screen.getByRole('button', { name: 'Grid' }).getAttribute('aria-pressed')).toBe('true');
    fireEvent.click(screen.getByRole('button', { name: 'Index' }));
    expect(screen.getByRole('button', { name: 'Index' }).getAttribute('aria-pressed')).toBe('true');
    expect(container.querySelectorAll('[data-work-card]')).toHaveLength(0);
    const rows = [...container.querySelectorAll('[data-index-row]')] as HTMLElement[];
    expect(rows).toHaveLength(PROJECTS.length);
    PROJECTS.forEach((p, i) => {
      expect(rows[i].getAttribute('href')).toBe(`/projects/${p.slug}`);
      expect(within(rows[i]).getAllByText(p.category).length).toBeGreaterThan(0);
      expect(within(rows[i]).getAllByText(p.tagline).length).toBeGreaterThan(0);
    });
  });
});

it('shows each project on a laptop, like the reference', () => {
  const { container } = render(<WorksGrid projects={PROJECTS} />);
  const cards = [...container.querySelectorAll('[data-work-card]')];
  PROJECTS.forEach((p, i) => expect(decodeURIComponent(cards[i].querySelector('[data-laptop-shot] img')!.getAttribute('src')!)).toContain(p.laptopImage));
});

it('keeps phone cards close together', () => {
  const { container } = render(<WorksGrid projects={PROJECTS} />);
  expect((container.querySelector('[data-work-card]')!.parentElement as HTMLElement).className).toMatch(/gap-y-12 md:gap-y-20/);
});

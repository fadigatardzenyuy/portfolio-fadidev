// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { PROJECTS } from '@/lib/projects';
import { WorksGrid } from './works-grid';

it('shows every project as an image card with title, stat line and View case cursor', () => {
  const { container } = render(<WorksGrid projects={PROJECTS} />);
  expect(screen.getByRole('heading', { level: 1, name: /Work/ })).toBeTruthy();
  expect(screen.getByText(`(${PROJECTS.length})`)).toBeTruthy();
  for (const p of PROJECTS) {
    const link = screen.getByRole('link', { name: new RegExp(p.title) });
    expect(link.getAttribute('href')).toBe(`/projects/${p.slug}`);
    expect(link.getAttribute('data-cursor')).toBe('View case');
    expect(screen.getAllByText(`${p.keyCapabilities?.length ?? 0}`, { selector: '[data-stat-number]' }).length).toBeGreaterThan(0);
  }
  expect(container.querySelectorAll('[data-work-card]')).toHaveLength(PROJECTS.length);
});

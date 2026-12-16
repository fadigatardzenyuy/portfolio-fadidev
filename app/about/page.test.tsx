// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { PROJECTS } from '@/lib/projects';
import { TESTIMONIALS, VALUES } from '@/lib/profile';
import AboutPage from './page';

it('follows the reference about page with his own content', () => {
  const { container } = render(<AboutPage />);
  expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  for (const a of screen.getAllByRole('link', { name: /Start a project/ })) expect(a.getAttribute('href')).toBe('/contact');
  expect(screen.getByText(`${PROJECTS.length} products in the portfolio`)).toBeTruthy();
  expect(screen.getByRole('heading', { level: 2, name: 'One person, start to finish' })).toBeTruthy();
  expect(screen.getByRole('heading', { level: 2, name: 'What I hold to' })).toBeTruthy();
  for (const v of VALUES) expect(screen.getByRole('heading', { level: 3, name: v.title })).toBeTruthy();
  expect(screen.getByRole('heading', { level: 2, name: 'Behind the work' })).toBeTruthy();
  expect(screen.getByRole('link', { name: 'See the work' }).getAttribute('href')).toBe('/projects');
  for (const t of TESTIMONIALS) expect(screen.getByText(t.name)).toBeTruthy();
  expect(container.querySelector('#contact')).not.toBeNull();
});

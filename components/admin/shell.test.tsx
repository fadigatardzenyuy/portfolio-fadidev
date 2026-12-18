// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';

vi.mock('@/app/admin/actions', () => ({ logout: async () => {} }));
const { AdminShell } = await import('./shell');

it('frames every dashboard page with navigation, the current page marked, and a way to log out', () => {
  render(<AdminShell active="refs" title="Ref links"><p>body</p></AdminShell>);
  const nav = screen.getByRole('navigation', { name: 'Dashboard' });
  expect(nav).toBeTruthy();
  expect(screen.getByRole('link', { name: 'Overview' }).getAttribute('href')).toBe('/admin');
  expect(screen.getByRole('link', { name: 'Ref links' }).getAttribute('aria-current')).toBe('page');
  expect(screen.getByRole('heading', { level: 1, name: 'Ref links' })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Log out' })).toBeTruthy();
  expect(screen.getByText('body')).toBeTruthy();
});

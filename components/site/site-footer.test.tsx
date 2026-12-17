// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react';
import { expect, it } from 'vitest';
import { SiteFooter } from './site-footer';

it('leads with the email and availability, and hides when printing', () => {
  const { container } = render(<SiteFooter />);
  expect(screen.getAllByRole('link', { name: /fadidevstudio@gmail\.com/ })[0].getAttribute('href')).toBe(
    'mailto:fadidevstudio@gmail.com',
  );
  expect(screen.getByText('Available for roles & freelance')).toBeTruthy();
  expect((container.querySelector('footer') as HTMLElement).className).toMatch(/print:hidden/);
});

it('has Site, Services and Follow columns', () => {
  render(<SiteFooter />);
  for (const name of ['Site', 'Services', 'Follow']) expect(screen.getByRole('navigation', { name })).toBeTruthy();
  expect(within(screen.getByRole('navigation', { name: 'Services' })).getAllByRole('link')).toHaveLength(5);
});

it('ends with the giant name wordmark, hidden from screen readers', () => {
  const { container } = render(<SiteFooter />);
  const mark = container.querySelector('[data-wordmark]') as HTMLElement;
  expect(mark.textContent).toBe('Abdul');
  expect(mark.getAttribute('aria-hidden')).toBe('true');
  expect(mark.className).toMatch(/font-display/);
});

it('names Fadidev Studio as the trading name beside Abdul', () => {
  const { container } = render(<SiteFooter />);
  const line = [...container.querySelectorAll('footer p')].find((p) => p.textContent?.startsWith('©'))!;
  expect(line.textContent).toMatch(/Abdul Fadiga · Fadidev Studio/);
});

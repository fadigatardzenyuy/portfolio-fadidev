// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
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

it('ends with the giant name wordmark, hidden from screen readers', () => {
  const { container } = render(<SiteFooter />);
  const mark = container.querySelector('[data-wordmark]') as HTMLElement;
  expect(mark.textContent).toBe('Abdul');
  expect(mark.getAttribute('aria-hidden')).toBe('true');
});

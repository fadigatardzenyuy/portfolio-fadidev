// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react';
import { expect, it } from 'vitest';
import { SERVICES } from '@/lib/services';
import ServicesPage from './page';

it('follows the reference services page: summary strip, one section per service, stack, process', () => {
  const { container } = render(<ServicesPage />);
  expect(screen.getByRole('heading', { level: 1, name: 'Five services, one person.' })).toBeTruthy();
  const strip = screen.getByRole('list', { name: 'Services at a glance' });
  const stripLinks = within(strip).getAllByRole('link');
  expect(stripLinks.map((a) => a.getAttribute('href'))).toEqual(SERVICES.map((s) => `#${s.slug}`));
  for (const s of SERVICES) {
    const section = container.querySelector(`section#${s.slug}`) as HTMLElement;
    expect(section).not.toBeNull();
    expect(within(section).getByRole('heading', { level: 2, name: s.title })).toBeTruthy();
    expect(within(section).getByText(s.desc)).toBeTruthy();
  }
  expect(screen.getByRole('heading', { level: 2, name: 'Built on what you can run' })).toBeTruthy();
  expect(container.querySelector('[data-phase]')).not.toBeNull();
  expect(container.querySelector('#contact')).not.toBeNull();
});

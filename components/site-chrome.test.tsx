// @vitest-environment jsdom
import { render } from '@testing-library/react';
import { expect, it, vi } from 'vitest';

vi.mock('next/navigation', () => ({ usePathname: () => '/admin', useRouter: () => ({ push() {} }) }));
const { SiteChrome } = await import('./site-chrome');

it('leaves the private dashboard without the site header, footer and intro', () => {
  const { container } = render(<SiteChrome><p>dash</p></SiteChrome>);
  expect(container.querySelector('header')).toBeNull();
  expect(container.querySelector('footer')).toBeNull();
  expect(container.textContent).toBe('dash');
});

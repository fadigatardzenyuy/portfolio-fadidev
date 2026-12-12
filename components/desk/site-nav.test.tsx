// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

let pathname = '/blog';
vi.mock('next/navigation', () => ({ usePathname: () => pathname }));
vi.mock('lenis/react', () => ({ useLenis: () => undefined }));

import { SiteNav } from './site-nav';

afterEach(() => { cleanup(); pathname = '/blog'; });

describe('SiteNav', () => {
  it('marks the current page and points Contact back home', () => {
    render(<SiteNav />);
    const nav = screen.getByRole('navigation', { name: 'Main' });
    expect(within(nav).getByRole('link', { name: 'Blog' }).getAttribute('aria-current')).toBe('page');
    expect(within(nav).getByRole('link', { name: 'Contact' }).getAttribute('href')).toBe('/#contact');
  });

  it('has a home link with his photo', () => {
    render(<SiteNav />);
    const home = screen.getByRole('link', { name: 'Abdul Fadiga — home' });
    expect(home.getAttribute('href')).toBe('/');
    expect(home.querySelector('img')).not.toBeNull();
  });

  it('opens the command menu', () => {
    const spy = vi.fn();
    window.addEventListener('command-center:open', spy);
    render(<SiteNav />);
    fireEvent.click(screen.getByRole('button', { name: 'Open command menu' }));
    expect(spy).toHaveBeenCalledTimes(1);
    window.removeEventListener('command-center:open', spy);
  });

  it('keeps every link visible on phones', () => {
    render(<SiteNav />);
    const nav = screen.getByRole('navigation', { name: 'Main' });
    for (const a of within(nav).getAllByRole('link')) {
      expect(a.className).not.toMatch(/(^|\s)hidden(\s|$)/);
    }
  });

  it('is hidden when printing', () => {
    render(<SiteNav />);
    expect(screen.getByRole('banner').className).toMatch(/print:hidden/);
  });
});

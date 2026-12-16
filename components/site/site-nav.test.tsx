// @vitest-environment jsdom
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

let pathname = '/blog';
vi.mock('next/navigation', () => ({ usePathname: () => pathname }));
vi.mock('lenis/react', () => ({ useLenis: () => undefined }));

import { SiteNav } from './site-nav';

afterEach(() => {
  pathname = '/blog';
  window.scrollY = 0;
});

describe('SiteNav', () => {
  it('marks the current page and points Contact back home', () => {
    render(<SiteNav />);
    const nav = screen.getByRole('navigation', { name: 'Main' });
    expect(within(nav).getByRole('link', { name: 'Blog' }).getAttribute('aria-current')).toBe('page');
    expect(within(nav).getByRole('link', { name: 'Contact' }).getAttribute('href')).toBe('/#contact');
  });

  it('sends Start a project to the contact section', () => {
    render(<SiteNav />);
    expect(screen.getByRole('link', { name: 'Start a project' }).getAttribute('href')).toBe('/#contact');
  });

  it('scrolls in place on the homepage', () => {
    pathname = '/';
    render(<SiteNav />);
    expect(screen.getByRole('link', { name: 'Start a project', hidden: true }).getAttribute('href')).toBe('#contact');
  });

  it('stays out of the way of the homepage hero until you scroll', () => {
    pathname = '/';
    Object.defineProperty(window, 'innerHeight', { value: 900, configurable: true });
    render(<SiteNav />);
    const header = screen.getByRole('banner', { hidden: true });
    expect(header.getAttribute('data-visible')).toBe('false');
    act(() => {
      window.scrollY = 2000;
      fireEvent.scroll(window);
    });
    expect(header.getAttribute('data-visible')).toBe('true');
  });

  it('is always visible on other pages', () => {
    render(<SiteNav />);
    expect(screen.getByRole('banner').getAttribute('data-visible')).toBe('true');
  });

  it('opens the command menu', () => {
    const spy = vi.fn();
    window.addEventListener('command-center:open', spy);
    render(<SiteNav />);
    fireEvent.click(screen.getByRole('button', { name: 'Open command menu' }));
    expect(spy).toHaveBeenCalledTimes(1);
    window.removeEventListener('command-center:open', spy);
  });

  it('is hidden when printing', () => {
    render(<SiteNav />);
    expect(screen.getByRole('banner').className).toMatch(/print:hidden/);
  });
});

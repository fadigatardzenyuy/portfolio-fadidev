// @vitest-environment jsdom
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

let pathname = '/blog';
vi.mock('next/navigation', () => ({ usePathname: () => pathname }));

import { SiteNav } from './site-nav';

afterEach(() => {
  pathname = '/blog';
  window.scrollY = 0;
});

describe('SiteNav', () => {
  it('marks the current page', () => {
    render(<SiteNav />);
    const nav = screen.getByRole('navigation', { name: 'Main' });
    expect(within(nav).getByRole('link', { name: 'Blog' }).getAttribute('aria-current')).toBe('page');
  });

  it('sends Start a project to the contact page', () => {
    render(<SiteNav />);
    expect(screen.getByRole('link', { name: 'Start a project' }).getAttribute('href')).toBe('/contact');
  });

  it('opens a services menu listing all five services', () => {
    render(<SiteNav />);
    const toggle = screen.getByRole('button', { name: 'Services' });
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    fireEvent.click(toggle);
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    const menu = screen.getByRole('list', { name: 'Services' });
    expect(within(menu).getAllByRole('link')).toHaveLength(5);
    expect(within(menu).getAllByRole('link')[0].getAttribute('href')).toBe('/services#ui-ux-design');
  });

  it('shows availability and email beside the logo on inner pages', () => {
    render(<SiteNav />);
    expect(screen.getByText('Available for roles & freelance')).toBeTruthy();
    expect(screen.getByRole('link', { name: 'fadidevstudio@gmail.com' })).toBeTruthy();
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

  it('is hidden when printing', () => {
    render(<SiteNav />);
    expect(screen.getByRole('banner').className).toMatch(/print:hidden/);
  });
});

describe('SiteNav availability line', () => {
  it('fades out once you scroll, so it never overlaps content', () => {
    render(<SiteNav />);
    const line = screen.getByText('Available for roles & freelance').closest('div') as HTMLElement;
    expect(line.className).toMatch(/opacity-100/);
    act(() => {
      window.scrollY = 300;
      fireEvent.scroll(window);
    });
    expect(line.className).toMatch(/opacity-0/);
  });
});

describe('Services menu on touch screens', () => {
  it('stays open after a tap (mouseenter immediately followed by click)', () => {
    render(<SiteNav />);
    const toggle = screen.getByRole('button', { name: 'Services' });
    fireEvent.mouseEnter(toggle);
    fireEvent.click(toggle);
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
  });
});

describe('SiteNav on phones', () => {
  it('collapses to the logo and a Menu pill that opens the mobile menu', () => {
    const spy = vi.fn();
    window.addEventListener('mobile-menu:open', spy);
    render(<SiteNav />);
    const menu = screen.getByRole('button', { name: 'Menu' });
    expect(menu.className).toMatch(/lg:hidden/);
    fireEvent.click(menu);
    expect(spy).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('navigation', { name: 'Main' }).parentElement?.className).toMatch(/max-lg:hidden/);
    window.removeEventListener('mobile-menu:open', spy);
  });
});

describe('SiteNav desktop layout', () => {
  it('puts the link pill on the right, beside Start a project, like the reference (no ⌘K button)', () => {
    render(<SiteNav />);
    const right = screen.getByRole('navigation', { name: 'Main' }).closest('[data-nav-right]') as HTMLElement;
    expect(right).not.toBeNull();
    expect(within(right).getByRole('link', { name: 'Start a project' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Open command menu' })).toBeNull();
  });
});

// @vitest-environment jsdom
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('next/navigation', () => ({ usePathname: () => '/' }));
vi.mock('lenis/react', () => ({ useLenis: () => undefined }));

import { PROJECTS } from '@/lib/projects';
import { MobileMenu, openMobileMenu } from './mobile-menu';

describe('MobileMenu', () => {
  it('opens full screen with big links, counts, CTA and contact facts', () => {
    render(<MobileMenu />);
    expect(screen.queryByRole('dialog')).toBeNull();
    act(() => openMobileMenu());
    const menu = screen.getByRole('dialog', { name: 'Menu' });
    const links = within(menu).getAllByRole('link').map((a) => [a.textContent?.replace(/\s+/g, ' ').trim(), a.getAttribute('href')]);
    expect(links).toEqual(
      expect.arrayContaining([
        [`Works${PROJECTS.length}`, '/projects'],
        ['About', '/about'],
        ['Blog', '/blog'],
        ['Contact', '/contact'],
        ['Start a project', '/contact'],
        ['fadidevstudio@gmail.com', 'mailto:fadidevstudio@gmail.com'],
      ]),
    );
    expect(within(menu).getByText('Available for roles & freelance')).toBeTruthy();
  });

  it('expands the services list', () => {
    render(<MobileMenu />);
    act(() => openMobileMenu());
    const toggle = screen.getByRole('button', { name: /Services/ });
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    fireEvent.click(toggle);
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(within(screen.getByRole('list', { name: 'Services' })).getAllByRole('link')).toHaveLength(6); // 5 + All services
  });

  it('closes with the Close button, Escape, or after following a link', () => {
    render(<MobileMenu />);
    act(() => openMobileMenu());
    fireEvent.click(screen.getByRole('button', { name: /Close/ }));
    expect(screen.queryByRole('dialog')).toBeNull();
    act(() => openMobileMenu());
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
    act(() => openMobileMenu());
    fireEvent.click(screen.getByRole('link', { name: 'About' }));
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});

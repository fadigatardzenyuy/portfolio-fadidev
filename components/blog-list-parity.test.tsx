// @vitest-environment jsdom
import { fireEvent, render, screen, within } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { afterEach, describe, expect, it } from 'vitest';
import { BlogList } from './blog-list';

const mk = (slug: string, title: string, category: string, date: string) => ({
  slug, title, category, excerpt: `About ${title}`, date, readTime: '3 min read', coverImage: '/x.jpg', content: '',
});
// Newest first, as getAllPosts returns them.
const posts = [mk('a', 'Design tokens', 'Design', '2026-03-01'), mk('b', 'Secure forms', 'Security', '2026-02-01'), mk('c', 'Token budgets', 'Design', '2026-01-01')];
afterEach(() => window.history.replaceState(null, '', '/blog'));

describe('blog list, in the Works page language', () => {
  it('offers category chips with counts', () => {
    render(<BlogList posts={posts} categories={['Design', 'Security']} />);
    const group = screen.getByRole('group', { name: 'Filter by category' });
    expect(within(group).getByRole('button', { name: 'All 3' }).getAttribute('aria-pressed')).toBe('true');
    expect(within(group).getByRole('button', { name: 'Design 2' })).toBeTruthy();
    expect(within(group).getByRole('button', { name: 'Security 1' })).toBeTruthy();
  });

  it('keeps the category in the URL so a filtered list can be shared', () => {
    render(<BlogList posts={posts} categories={['Design', 'Security']} />);
    fireEvent.click(screen.getByRole('button', { name: 'Security 1' }));
    expect(window.location.search).toBe('?category=security');
  });

  it('opens already filtered from a shared link', () => {
    window.history.replaceState(null, '', '/blog?category=design');
    const { container } = render(<BlogList posts={posts} categories={['Design', 'Security']} />);
    expect(container.querySelectorAll('article')).toHaveLength(2);
  });

  it('features the newest post as a wide card, with the rest in the grid', () => {
    const { container } = render(<BlogList posts={posts} categories={['Design', 'Security']} />);
    const featured = container.querySelector('[data-featured]') as HTMLElement;
    expect(within(featured).getByRole('heading', { name: 'Design tokens' })).toBeTruthy();
    expect(container.querySelectorAll('article')).toHaveLength(3);
  });

  it('drops the feature while filtering or searching', () => {
    const { container } = render(<BlogList posts={posts} categories={['Design', 'Security']} />);
    fireEvent.change(screen.getByRole('searchbox', { name: 'Search articles' }), { target: { value: 'token' } });
    expect(container.querySelector('[data-featured]')).toBeNull();
  });
});

it('keeps letters that drop below the line (g, p, y) visible in revealed headings', () => {
  const css = readFileSync('app/globals.css', 'utf8').replace(/\s+/g, ' ');
  expect(css).toMatch(/\.reveal-word-mask \{[^}]*padding-bottom: 0\.16em;[^}]*margin-bottom: -0\.16em;/);
});

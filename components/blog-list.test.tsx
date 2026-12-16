// @vitest-environment jsdom
import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { BlogList } from './blog-list';

const mk = (slug: string, title: string, category: string) => ({
  slug, title, category, excerpt: '', date: '2025-01-01', readTime: '3 min read', coverImage: '/x.jpg', content: '',
});
const posts = [mk('a', 'Design tokens', 'Design'), mk('b', 'Secure forms', 'Security'), mk('c', 'Token budgets', 'Design')];

it('filters by category and by search, and says when nothing matches', () => {
  render(<BlogList posts={posts} categories={['Design', 'Security']} />);
  expect(screen.getAllByRole('article')).toHaveLength(3);
  fireEvent.click(screen.getByRole('button', { name: 'Security' }));
  expect(screen.getAllByRole('article')).toHaveLength(1);
  fireEvent.click(screen.getByRole('button', { name: 'All' }));
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'token' } });
  expect(screen.getAllByRole('article')).toHaveLength(2);
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'zzz' } });
  expect(screen.getByText('No articles found')).toBeTruthy();
});

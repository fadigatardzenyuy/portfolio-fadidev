// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { PostCard } from './post-card';

const post = {
  slug: 'frontend-security',
  title: 'Fortifying the Front',
  excerpt: 'Security is everyone’s concern.',
  date: '2025-06-01',
  readTime: '7 min read',
  category: 'Security',
  coverImage: '/images/x.jpg',
  content: '',
};

it('links to the post and shows category, title and read time', () => {
  render(<PostCard post={post} />);
  expect(screen.getByRole('link').getAttribute('href')).toBe('/blog/frontend-security');
  expect(screen.getByRole('heading', { name: 'Fortifying the Front' })).toBeTruthy();
  expect(screen.getByText('Security')).toBeTruthy();
  expect(screen.getByText(/7 min read/)).toBeTruthy();
});

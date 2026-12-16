import { describe, expect, it } from 'vitest';
import { NAV_ITEMS, activeNavId } from './nav';

describe('NAV_ITEMS', () => {
  it('matches the reference menu, plus Blog', () => {
    expect(NAV_ITEMS.map((i) => [i.label, i.href])).toEqual([
      ['Works', '/projects'],
      ['Services', '/services'],
      ['About', '/about'],
      ['Blog', '/blog'],
      ['Contact', '/contact'],
    ]);
  });
});

describe('activeNavId', () => {
  it('follows the route', () => {
    expect(activeNavId('/projects/zigex')).toBe('works');
    expect(activeNavId('/services')).toBe('services');
    expect(activeNavId('/about')).toBe('about');
    expect(activeNavId('/blog/some-post')).toBe('blog');
    expect(activeNavId('/contact')).toBe('contact');
    expect(activeNavId('/')).toBe(null);
    expect(activeNavId('/resume')).toBe(null);
  });
});

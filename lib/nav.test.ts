import { describe, expect, it } from 'vitest';
import { NAV_ITEMS, activeNavId, navHref } from './nav';

describe('NAV_ITEMS', () => {
  it('lists Work, About, Blog, Resume, Contact with their targets', () => {
    expect(NAV_ITEMS.map((i) => [i.label, i.href])).toEqual([
      ['Work', '/projects'],
      ['About', '/#about'],
      ['Blog', '/blog'],
      ['Resume', '/resume'],
      ['Contact', '/#contact'],
    ]);
  });
});

describe('navHref', () => {
  it('sends homepage anchors back to the homepage from other pages', () => {
    expect(navHref(NAV_ITEMS[4], '/blog/x')).toBe('/#contact');
  });
  it('uses a bare anchor on the homepage', () => {
    expect(navHref(NAV_ITEMS[4], '/')).toBe('#contact');
  });
  it('leaves page links alone', () => {
    expect(navHref(NAV_ITEMS[0], '/')).toBe('/projects');
  });
});

describe('activeNavId', () => {
  it('follows the route', () => {
    expect(activeNavId('/projects/zigex', null)).toBe('work');
    expect(activeNavId('/blog', null)).toBe('blog');
    expect(activeNavId('/resume', null)).toBe('resume');
  });
  it('follows the visible section on the homepage', () => {
    expect(activeNavId('/', 'contact')).toBe('contact');
    expect(activeNavId('/', 'about')).toBe('about');
    expect(activeNavId('/', 'work')).toBe(null);
  });
});

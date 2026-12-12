export type NavId = 'work' | 'about' | 'blog' | 'resume' | 'contact';
export type NavItem = { id: NavId; label: string; href: string };

export const NAV_ITEMS: NavItem[] = [
  { id: 'work', label: 'Work', href: '/projects' },
  { id: 'about', label: 'About', href: '/#about' },
  { id: 'blog', label: 'Blog', href: '/blog' },
  { id: 'resume', label: 'Resume', href: '/resume' },
  { id: 'contact', label: 'Contact', href: '/#contact' },
];

/** Homepage anchors become bare `#id` on the homepage so they scroll in place. */
export function navHref(item: NavItem, pathname: string): string {
  if (pathname === '/' && item.href.startsWith('/#')) return item.href.slice(1);
  return item.href;
}

/** Which nav item is current: by route, or by visible section on the homepage. */
export function activeNavId(pathname: string, homeSection: string | null): NavId | null {
  if (pathname.startsWith('/projects')) return 'work';
  if (pathname.startsWith('/blog')) return 'blog';
  if (pathname.startsWith('/resume')) return 'resume';
  if (pathname === '/' && (homeSection === 'about' || homeSection === 'contact')) return homeSection;
  return null;
}

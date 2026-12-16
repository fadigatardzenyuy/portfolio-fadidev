export type NavId = 'works' | 'services' | 'about' | 'blog' | 'contact';
export type NavItem = { id: NavId; label: string; href: string };

export const NAV_ITEMS: NavItem[] = [
  { id: 'works', label: 'Works', href: '/projects' },
  { id: 'services', label: 'Services', href: '/services' },
  { id: 'about', label: 'About', href: '/about' },
  { id: 'blog', label: 'Blog', href: '/blog' },
  { id: 'contact', label: 'Contact', href: '/contact' },
];

/** Which nav item is current, by route. */
export function activeNavId(pathname: string): NavId | null {
  if (pathname.startsWith('/projects')) return 'works';
  for (const id of ['services', 'about', 'blog', 'contact'] as const) {
    if (pathname === `/${id}` || pathname.startsWith(`/${id}/`)) return id;
  }
  return null;
}

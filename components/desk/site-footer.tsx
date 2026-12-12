import Link from 'next/link';

const PAGES = [
  { label: 'Projects', href: '/projects' },
  { label: 'Blog', href: '/blog' },
  { label: 'Resume', href: '/resume' },
];
const SOCIAL = [
  { label: 'GitHub', href: 'https://github.com/fadigatardzenyuy' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/abdul-fadiga-775a5a284/' },
  { label: 'X', href: 'https://x.com/fadidev' },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-hairline px-5 py-10 text-sm text-muted print:hidden md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <a href="mailto:fadidevstudio@gmail.com" className="font-mono text-ink hover:text-accent">
          fadidevstudio@gmail.com
        </a>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
          {PAGES.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-ink">
              {l.label}
            </Link>
          ))}
          {SOCIAL.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>
        <p className="font-mono text-xs">© {new Date().getFullYear()} Abdul Fadiga</p>
      </div>
    </footer>
  );
}

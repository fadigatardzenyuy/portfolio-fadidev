import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BADGE, CONTACT, SOCIALS } from '@/lib/profile';

const SITE = [
  { label: 'Work', href: '/projects' },
  { label: 'About', href: '/#about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Resume', href: '/resume' },
  { label: 'Contact', href: '/#contact' },
];

export function SiteFooter() {
  return (
    <footer className="mt-24 rounded-t-[28px] bg-forest px-5 pt-14 text-paper print:hidden md:px-10 md:pt-20">
      <div className="grid gap-12 md:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper/60">Say hello</p>
          <a
            href={`mailto:${CONTACT.email}`}
            className="group mt-3 flex items-center gap-4 font-display text-[clamp(28px,5.2vw,80px)] font-semibold leading-none tracking-[-0.04em] hover:text-lime"
          >
            <span className="break-all">{CONTACT.email}</span>
            <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-lime text-forest transition-transform group-hover:translate-x-1">
              <ArrowRight className="h-5 w-5" />
            </span>
          </a>
          <p className="mt-6 flex items-center gap-2 text-sm text-paper/80">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-lime" />
            {BADGE.availability}
          </p>
        </div>
        <nav aria-label="Site">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper/60">Site</p>
          <ul className="mt-4 space-y-2 text-lg">
            {SITE.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-lime">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Follow">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper/60">Follow</p>
          <ul className="mt-4 space-y-2 text-lg">
            {SOCIALS.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="hover:text-lime">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div
        data-wordmark
        aria-hidden="true"
        className="mt-14 select-none border-t border-paper/15 pb-8 pt-6 text-center font-name text-[clamp(120px,31vw,560px)] uppercase leading-[0.8] text-lime"
      >
        Abdul
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-paper/15 py-6 text-sm text-paper/70">
        <p>© {new Date().getFullYear()} Abdul Fadiga</p>
        <a href="#top" className="hover:text-lime">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BADGE, CONTACT, SOCIALS } from '@/lib/profile';
import { SERVICES } from '@/lib/services';
import { COPY } from '@/lib/copy';

const SITE = [
  { label: 'Works', href: '/projects' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Resume', href: '/resume' },
  { label: 'Contact', href: '/contact' },
];

const heading = 'font-mono text-[11px] tracking-[0.06em] text-paper/50';

export function SiteFooter() {
  return (
    <footer className="mt-24 rounded-t-[28px] bg-forest px-5 pt-14 text-paper print:hidden md:px-8 md:pt-20">
      <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-[1.7fr_0.6fr_0.8fr_0.6fr]">
        <div className="col-span-2 lg:col-span-1">
          <p className={heading}>Say hello</p>
          <a
            href={`mailto:${CONTACT.email}`}
            className="group mt-4 flex items-center gap-4 font-display text-[clamp(26px,3.3vw,56px)] font-semibold leading-[1.05] tracking-[-0.045em] hover:text-lime"
          >
            <span>
              {CONTACT.email.split('@')[0]}
              <wbr />@{CONTACT.email.split('@')[1]}
            </span>
            <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-lime text-forest transition-transform group-hover:translate-x-1">
              <ArrowRight className="h-5 w-5" />
            </span>
          </a>
          <p className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-2 text-[15px] font-medium">
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-lime" />
              {BADGE.availability}
            </span>
            <span className="text-paper/55">{COPY.footerReach}</span>
          </p>
        </div>
        <nav aria-label="Site">
          <p className={heading}>Site</p>
          <ul className="mt-4 space-y-2 text-[17px] font-medium">
            {SITE.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-lime">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Services">
          <p className={heading}>Services</p>
          <ul className="mt-4 space-y-2 text-[17px] font-medium">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/services#${s.slug}`} className="hover:text-lime">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Follow">
          <p className={heading}>Follow</p>
          <ul className="mt-4 space-y-2 text-[17px] font-medium">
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
        className="mt-16 select-none overflow-hidden border-t border-paper/15 pb-2 pt-8 whitespace-nowrap text-center font-display text-[clamp(110px,36.5vw,640px)] font-semibold leading-[0.78] tracking-[-0.065em] text-paper"
      >
        Abdul
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-paper/15 py-6 text-sm text-paper/70">
        <p>© {new Date().getFullYear()} Abdul Fadiga. Full-stack & DevOps engineering.</p>
        <a href="#top" className="hover:text-lime">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}

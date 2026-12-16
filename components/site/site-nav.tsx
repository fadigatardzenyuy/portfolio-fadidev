'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLenis } from 'lenis/react';
import { useEffect, useState, useSyncExternalStore, type MouseEvent } from 'react';
import { ArrowRight, Command } from 'lucide-react';
import { NAV_ITEMS, activeNavId, navHref } from '@/lib/nav';
import { openCommandCenter } from '@/components/command-center';

const HOME_SECTIONS = ['about', 'contact'];
const CTA = { id: 'contact' as const, label: 'Start a project', href: '/#contact' };

/** Which homepage section (about/contact) is on screen, or null. */
function useHomeSection(enabled: boolean): string | null {
  const [section, setSection] = useState<string | null>(null);
  useEffect(() => {
    if (!enabled || typeof IntersectionObserver === 'undefined') return;
    const els = HOME_SECTIONS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const visible = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        }
        setSection([...HOME_SECTIONS].reverse().find((id) => visible.has(id)) ?? null);
      },
      { rootMargin: '-40% 0px -40% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [enabled]);
  return enabled ? section : null;
}

const subscribeScroll = (cb: () => void) => {
  window.addEventListener('scroll', cb, { passive: true });
  return () => window.removeEventListener('scroll', cb);
};
/** True once the homepage hero (which has its own nav) is mostly scrolled past. */
const pastHero = () => window.scrollY > window.innerHeight * 0.6;

export function SiteNav() {
  const pathname = usePathname() ?? '/';
  const isHome = pathname === '/';
  const lenis = useLenis();
  const scrolled = useSyncExternalStore(subscribeScroll, pastHero, () => false);
  const active = activeNavId(pathname, useHomeSection(isHome));
  const visible = !isHome || scrolled;
  const ctaHref = navHref(CTA, pathname);

  const onAnchor = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('#') || !lenis) return;
    e.preventDefault();
    lenis.scrollTo(href, { offset: -24 });
  };

  return (
    <header
      data-visible={visible ? 'true' : 'false'}
      aria-hidden={visible ? undefined : 'true'}
      className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-2 px-3 py-3 transition-all duration-500 print:hidden md:px-8 md:py-4 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-4 opacity-0'
      }`}
    >
      <Link href="/" className="hidden font-display text-xl font-bold tracking-tight text-ink sm:block" tabIndex={visible ? 0 : -1}>
        Abdul
      </Link>

      <div className="flex min-w-0 items-center gap-1 rounded-full border border-hairline bg-white/90 p-1 shadow-[0_8px_24px_-12px_rgba(20,55,43,0.35)] backdrop-blur">
        <nav aria-label="Main" className="hide-scrollbar flex min-w-0 items-center overflow-x-auto">
          {NAV_ITEMS.map((item) => {
            const href = navHref(item, pathname);
            const current = active === item.id;
            return (
              <Link
                key={item.id}
                href={href}
                tabIndex={visible ? 0 : -1}
                onClick={(e) => onAnchor(e, href)}
                aria-current={current ? 'page' : undefined}
                className={`shrink-0 rounded-full px-2.5 py-2 text-[13px] font-medium transition-colors min-[380px]:px-3 md:px-4 ${
                  // On small phones the round CTA already goes to #contact.
                  item.id === 'contact' ? 'max-sm:hidden ' : ''
                }${
                  current ? 'bg-forest text-paper' : 'text-ink hover:bg-paper'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <button
          type="button"
          onClick={openCommandCenter}
          tabIndex={visible ? 0 : -1}
          aria-label="Open command menu"
          className="hidden shrink-0 items-center gap-1 rounded-full px-3 py-2 font-mono text-[11px] text-muted transition hover:bg-paper hover:text-ink md:flex"
        >
          <Command className="h-3 w-3" aria-hidden="true" />K
        </button>
      </div>

      <Link
        href={ctaHref}
        tabIndex={visible ? 0 : -1}
        onClick={(e) => onAnchor(e, ctaHref)}
        aria-label="Start a project"
        className="group flex shrink-0 items-center gap-3 rounded-full bg-forest p-1 text-sm font-semibold text-paper transition hover:bg-ink md:pl-5"
      >
        <span className="hidden md:inline">Start a project</span>
        <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-full bg-lime text-forest transition-transform group-hover:translate-x-0.5">
          <ArrowRight className="h-4 w-4" />
        </span>
      </Link>
    </header>
  );
}

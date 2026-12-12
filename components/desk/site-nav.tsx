'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLenis } from 'lenis/react';
import { useEffect, useState, type MouseEvent } from 'react';
import { Command } from 'lucide-react';
import { NAV_ITEMS, activeNavId, navHref } from '@/lib/nav';
import { openCommandCenter } from '@/components/command-center';

const HOME_SECTIONS = ['about', 'contact'];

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
        // Later sections win when two are on screen.
        setSection([...HOME_SECTIONS].reverse().find((id) => visible.has(id)) ?? null);
      },
      { rootMargin: '-40% 0px -40% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [enabled]);
  return enabled ? section : null;
}

export function SiteNav() {
  const pathname = usePathname() ?? '/';
  const lenis = useLenis();
  const active = activeNavId(pathname, useHomeSection(pathname === '/'));

  const onAnchor = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('#') || !lenis) return;
    e.preventDefault();
    lenis.scrollTo(href, { offset: -80 });
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-2 print:hidden md:top-5">
      <div className="pointer-events-auto flex max-w-full items-center gap-1 rounded-full border border-hairline bg-card/80 p-1.5 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.8)] backdrop-blur-xl">
        <Link
          href="/"
          aria-label="Abdul Fadiga — home"
          className="shrink-0 rounded-full ring-1 ring-white/10 transition hover:ring-accent"
        >
          <Image
            src="/badge/portrait.jpg"
            alt=""
            width={32}
            height={32}
            className="h-8 w-8 rounded-full object-cover object-[50%_22%]"
          />
        </Link>
        <nav aria-label="Main" className="hide-scrollbar flex min-w-0 items-center overflow-x-auto">
          {NAV_ITEMS.map((item) => {
            const href = navHref(item, pathname);
            const current = active === item.id;
            return (
              <Link
                key={item.id}
                href={href}
                onClick={(e) => onAnchor(e, href)}
                aria-current={current ? 'page' : undefined}
                className={`shrink-0 rounded-full px-2 py-1.5 text-[13px] min-[380px]:px-2.5 font-medium transition-colors md:px-4 ${
                  current ? 'bg-white/10 text-ink' : 'text-muted hover:text-ink'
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
          aria-label="Open command menu"
          className="hidden shrink-0 items-center gap-1 rounded-full border border-hairline px-2.5 py-1.5 font-mono md:flex text-[11px] text-muted transition hover:text-ink"
        >
          <Command className="h-3 w-3" aria-hidden="true" />K
        </button>
      </div>
    </header>
  );
}

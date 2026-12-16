'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { ArrowRight, ChevronDown, Command, Menu } from 'lucide-react';
import { NAV_ITEMS, activeNavId } from '@/lib/nav';
import { BADGE, CONTACT } from '@/lib/profile';
import { SERVICES } from '@/lib/services';
import { openCommandCenter } from '@/components/command-center';
import { MenuButton } from './menu-button';

const subscribeScroll = (cb: () => void) => {
  window.addEventListener('scroll', cb, { passive: true });
  return () => window.removeEventListener('scroll', cb);
};
/** True once the homepage hero (which has its own nav) is mostly scrolled past. */
const pastHero = () => window.scrollY > window.innerHeight * 0.6;
/** The availability line beside the logo only shows at the very top (it would overlap content). */
const atTop = () => window.scrollY < 40;

function ServicesMenu({ current, tab }: { current: boolean; tab: number }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  // A tap fires mouseenter then click; don't let the click undo the hover-open.
  const hoverOpenedAt = useRef(0);

  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', close);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative" onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="services-menu"
        tabIndex={tab}
        onClick={() => {
          if (Date.now() - hoverOpenedAt.current < 400) return;
          setOpen((o) => !o);
        }}
        onMouseEnter={() => {
          if (!open) hoverOpenedAt.current = Date.now();
          setOpen(true);
        }}
        className={`flex shrink-0 items-center gap-1 rounded-full px-2.5 py-2 text-[13px] font-medium transition-colors min-[380px]:px-3 md:px-4 ${
          current ? 'bg-paper-dark text-ink' : 'text-ink hover:bg-paper'
        }`}
      >
        Services
        <ChevronDown aria-hidden="true" className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="absolute left-1/2 top-full z-10 w-64 -translate-x-1/2 pt-2">
          <ul id="services-menu" aria-label="Services" className="rounded-2xl border border-hairline bg-white p-2 shadow-[0_16px_40px_-16px_rgba(20,55,43,0.35)]">
            {SERVICES.map((s, i) => (
              <li key={s.slug}>
                <Link
                  href={`/services#${s.slug}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-ink hover:bg-paper"
                >
                  <span className="font-mono text-[11px] text-muted">{String(i + 1).padStart(2, '0')}</span>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export function SiteNav() {
  const pathname = usePathname() ?? '/';
  const isHome = pathname === '/';
  const scrolled = useSyncExternalStore(subscribeScroll, pastHero, () => false);
  const top = useSyncExternalStore(subscribeScroll, atTop, () => true);
  const active = activeNavId(pathname);
  const visible = !isHome || scrolled;
  const tab = visible ? 0 : -1;

  return (
    <header
      data-visible={visible ? 'true' : 'false'}
      aria-hidden={visible ? undefined : 'true'}
      className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-2 px-3 py-3 transition-all duration-500 print:hidden md:px-8 md:py-4 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-4 opacity-0'
      }`}
    >
      <div className="flex items-center gap-10">
        <Link href="/" tabIndex={tab} className="font-display text-[22px] font-bold tracking-[-0.04em] text-ink">
          Abdul
        </Link>
        {!isHome && (
          <div
            className={`hidden text-[13px] leading-tight text-ink transition-opacity duration-300 xl:block ${top ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
          >
            <p className="flex items-center gap-2">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#7fae0f]" />
              {BADGE.availability}
            </p>
            <a href={`mailto:${CONTACT.email}`} tabIndex={tab} className="text-muted hover:text-ink">
              {CONTACT.email}
            </a>
          </div>
        )}
      </div>

      <div className="flex min-w-0 items-center gap-1 rounded-full border border-hairline bg-white/90 p-1 max-lg:hidden shadow-[0_8px_24px_-12px_rgba(20,55,43,0.35)] backdrop-blur">
        <nav aria-label="Main" className="flex min-w-0 items-center">
          {NAV_ITEMS.map((item) => {
            const current = active === item.id;
            if (item.id === 'services') return <ServicesMenu key={item.id} current={current} tab={tab} />;
            return (
              <Link
                key={item.id}
                href={item.href}
                tabIndex={tab}
                aria-current={current ? 'page' : undefined}
                className={`shrink-0 rounded-full px-2.5 py-2 text-[13px] font-medium transition-colors min-[380px]:px-3 md:px-4 ${
                  item.id === 'contact' ? 'max-sm:hidden ' : ''
                }${current ? 'bg-paper-dark text-ink' : 'text-ink hover:bg-paper'}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <button
          type="button"
          onClick={openCommandCenter}
          tabIndex={tab}
          aria-label="Open command menu"
          className="hidden shrink-0 items-center gap-1 rounded-full px-3 py-2 font-mono text-[11px] text-muted transition hover:bg-paper hover:text-ink lg:flex"
        >
          <Command className="h-3 w-3" aria-hidden="true" />K
        </button>
      </div>

      <Link
        href="/contact"
        data-magnetic
        tabIndex={tab}
        aria-label="Start a project"
        className="group flex shrink-0 items-center gap-3 rounded-full bg-forest p-1 text-sm font-semibold text-paper transition hover:bg-ink max-lg:hidden md:pl-5"
      >
        <span className="hidden md:inline">Start a project</span>
        <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-full bg-lime text-forest transition-transform group-hover:translate-x-0.5">
          <ArrowRight className="h-4 w-4" />
        </span>
      </Link>
      <MenuButton
        label="Menu"
        className="flex items-center gap-3 rounded-full border border-hairline bg-white px-5 py-3 text-[15px] font-medium text-ink shadow-[0_8px_24px_-12px_rgba(20,55,43,0.35)] lg:hidden"
      >
        Menu <Menu aria-hidden="true" className="h-4 w-4" />
      </MenuButton>
    </header>
  );
}

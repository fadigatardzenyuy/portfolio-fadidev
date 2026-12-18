import Link from 'next/link';
import type { ReactNode } from 'react';
import { ExternalLink, LayoutDashboard, Link2, LogOut } from 'lucide-react';

import { logout } from '@/app/admin/actions';
import { LogoMark } from '@/lib/brand';
import { CANVAS } from './ui';

const NAV = [
  { id: 'overview', label: 'Overview', href: '/admin', Icon: LayoutDashboard },
  { id: 'refs', label: 'Ref links', href: '/admin/refs', Icon: Link2 },
] as const;

/** The frame of every private dashboard page: forest sidebar (a top bar on phones), page title and actions. */
export function AdminShell({ active, title, actions, children }: { active: 'overview' | 'refs'; title: string; actions?: ReactNode; children: ReactNode }) {
  const item = 'flex items-center gap-3 rounded-[10px] px-3 py-2 text-[14px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime';
  return (
    <div className={`min-h-screen ${CANVAS} lg:grid lg:grid-cols-[232px_minmax(0,1fr)]`}>
      <aside className="flex flex-wrap items-center gap-x-4 gap-y-2 bg-forest px-4 py-3 text-paper lg:sticky lg:top-0 lg:h-screen lg:flex-col lg:flex-nowrap lg:items-stretch lg:px-4 lg:py-6">
        <Link href="/admin" className="mr-auto flex items-center gap-3 rounded-[10px] px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime lg:mr-0 lg:mb-8">
          <LogoMark size={30} radius={14} invert />
          <span className="leading-tight">
            <span className="block font-display text-[16px] font-semibold tracking-[-0.02em]">Analytics</span>
            <span className="hidden text-[12px] text-paper/60 lg:block">Fadidev Studio portfolio</span>
          </span>
        </Link>

        <nav aria-label="Dashboard" className="order-last flex w-full gap-1 lg:order-none lg:w-auto lg:flex-col">
          {NAV.map(({ id, label, href, Icon }) => (
            <Link
              key={id}
              href={href}
              aria-current={id === active ? 'page' : undefined}
              className={`${item} ${id === active ? 'bg-white/[0.12] text-paper' : 'text-paper/70 hover:bg-white/[0.06] hover:text-paper'}`}
            >
              <Icon aria-hidden="true" className={`h-4 w-4 ${id === active ? 'text-lime' : ''}`} />
              {label}
            </Link>
          ))}
          <a href="/" target="_blank" rel="noopener noreferrer" className={`${item} text-paper/70 hover:bg-white/[0.06] hover:text-paper`}>
            <ExternalLink aria-hidden="true" className="h-4 w-4" />
            View site
          </a>
        </nav>

        <div className="lg:mt-auto">
          <p className="mb-4 hidden px-3 text-[12px] leading-relaxed text-paper/55 lg:block">
            Anonymous and cookie-free. No IP addresses are stored, and your own visits aren&apos;t counted while you&apos;re logged in.
          </p>
          <form action={logout}>
            <button type="submit" className={`${item} w-full text-paper/70 hover:bg-white/[0.06] hover:text-paper`}>
              <LogOut aria-hidden="true" className="h-4 w-4" />
              Log out
            </button>
          </form>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="flex flex-wrap items-center justify-between gap-4 px-5 pb-5 pt-7 md:px-8 lg:px-10 lg:pt-9">
          <h1 className="font-display text-[28px] font-semibold leading-tight tracking-[-0.035em] text-ink md:text-[32px]">{title}</h1>
          {actions}
        </header>
        <main className="px-5 pb-14 md:px-8 lg:px-10">{children}</main>
      </div>
    </div>
  );
}

'use client';

import type { ReactNode } from 'react';
import { CommandCenter } from '@/components/command-center';
import { SiteFooter } from '@/components/site/site-footer';
import { SiteNav } from '@/components/site/site-nav';
import { Cursor } from '@/components/site/cursor';
import { IntroLoader } from '@/components/site/intro-loader';
import { usePathname } from 'next/navigation';

export function SiteChrome({ children }: { children: ReactNode }) {
  const isHome = usePathname() === '/';
  return (
    <>
      {isHome && <IntroLoader />}
      <SiteNav />
      <CommandCenter />
      <Cursor />
      {children}
      <SiteFooter />
    </>
  );
}

'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { CommandCenter } from '@/components/command-center';
import { SiteFooter } from '@/components/site/site-footer';
import { SiteNav } from '@/components/site/site-nav';
import { Cursor } from '@/components/site/cursor';
import { IntroLoader } from '@/components/site/intro-loader';
import { MotionRoot } from '@/components/motion/motion-root';
import { MobileMenu } from '@/components/site/mobile-menu';

export function SiteChrome({ children }: { children: ReactNode }) {
  // The private analytics dashboard is a plain tool, without the site's header, footer and intro.
  if (usePathname()?.startsWith('/admin')) return <>{children}</>;
  return (
    <>
      <IntroLoader />
      <SiteNav />
      <CommandCenter />
      <MobileMenu />
      <Cursor />
      {children}
      <SiteFooter />
      <MotionRoot />
    </>
  );
}

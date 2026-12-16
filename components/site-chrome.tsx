'use client';

import type { ReactNode } from 'react';
import { CommandCenter } from '@/components/command-center';
import { SiteFooter } from '@/components/site/site-footer';
import { SiteNav } from '@/components/site/site-nav';
import { Cursor } from '@/components/site/cursor';

export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteNav />
      <CommandCenter />
      <Cursor />
      {children}
      <SiteFooter />
    </>
  );
}

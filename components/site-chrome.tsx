'use client';

import type { ReactNode } from 'react';
import { CommandCenter } from '@/components/command-center';
import { SiteFooter } from '@/components/site/site-footer';
import { SiteNav } from '@/components/site/site-nav';

export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteNav />
      <CommandCenter />
      {children}
      <SiteFooter />
    </>
  );
}

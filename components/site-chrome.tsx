'use client';

import type { ReactNode } from 'react';
import { CommandCenter } from '@/components/command-center';
import { DeskSurface } from '@/components/desk/desk-surface';
import { SiteFooter } from '@/components/desk/site-footer';
import { SiteNav } from '@/components/desk/site-nav';

export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <>
      <DeskSurface />
      <SiteNav />
      <CommandCenter />
      {children}
      <SiteFooter />
    </>
  );
}

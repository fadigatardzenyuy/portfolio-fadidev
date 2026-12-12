'use client';

import type { ReactNode } from 'react';
import { CommandCenter } from '@/components/command-center';
import { DeskSurface } from '@/components/desk/desk-surface';

export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <>
      <DeskSurface />
      <CommandCenter />
      {children}
    </>
  );
}

'use client';

import type { ReactNode } from 'react';
import { CommandCenter } from '@/components/command-center';
import { MobileFAB } from '@/components/mobile-fab';

export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="aurora-bg">
        <div className="aurora-mesh" />
      </div>
      <div className="noise-overlay" />
      <CommandCenter />
      {children}
      <MobileFAB />
    </>
  );
}

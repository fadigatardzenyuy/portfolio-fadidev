'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { CommandCenter } from '@/components/command-center';
import { MobileFAB } from '@/components/mobile-fab';

/** Routes that render the 3D world and bring their own background + nav. */
export const WORLD_ROUTES = ['/world'];

export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isWorld = WORLD_ROUTES.includes(pathname);

  return (
    <>
      {!isWorld && (
        <>
          <div className="aurora-bg">
            <div className="aurora-mesh" />
          </div>
          <div className="noise-overlay" />
          <CommandCenter />
        </>
      )}
      {children}
      {!isWorld && <MobileFAB />}
    </>
  );
}

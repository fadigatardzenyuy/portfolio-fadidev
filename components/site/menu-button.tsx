'use client';

import type { ReactNode } from 'react';
import { openMobileMenu } from './mobile-menu';

/** Button that opens the full-screen phone menu. */
export function MenuButton({ label, className = '', children }: { label: string; className?: string; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-haspopup="dialog"
      aria-controls="mobile-menu"
      onClick={openMobileMenu}
      className={className}
    >
      {children}
    </button>
  );
}

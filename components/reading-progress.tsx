'use client';

import { useSyncExternalStore } from 'react';
import { readingProgress } from '@/lib/reading';

const subscribe = (cb: () => void) => {
  window.addEventListener('scroll', cb, { passive: true });
  window.addEventListener('resize', cb);
  return () => {
    window.removeEventListener('scroll', cb);
    window.removeEventListener('resize', cb);
  };
};
const read = () => readingProgress(window.scrollY, document.documentElement.scrollHeight, window.innerHeight);

/** Thin forest bar across the top showing how far through the article you are. */
export function ReadingProgress() {
  const progress = useSyncExternalStore(subscribe, read, () => 0);
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-1 bg-forest/10 print:hidden">
      <div className="h-full bg-forest transition-[width] duration-150 ease-out" style={{ width: `${progress}%` }} />
    </div>
  );
}

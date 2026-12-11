'use client';

import { useEffect, useRef, useState } from 'react';
import { activeStopIndex, progressFromScroll } from '@/lib/world/stops';

/**
 * Scroll progress 0..1 for the whole page.
 * progressRef updates every scroll event (read it in useFrame — no re-renders);
 * `active` is React state and only changes when the nearest stop changes.
 */
export function useScrollProgress(stopCount: number) {
  const progressRef = useRef(0);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const update = () => {
      const el = document.documentElement;
      const p = progressFromScroll(window.scrollY, el.scrollHeight, window.innerHeight);
      progressRef.current = p;
      setActive(activeStopIndex(p, stopCount));
    };
    update();
    // Lenis drives native window scroll, so the scroll event covers both.
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [stopCount]);

  return { progressRef, active };
}

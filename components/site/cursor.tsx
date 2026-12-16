'use client';

import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { cursorLabel } from '@/lib/cursor';

const QUERIES = ['(pointer: fine)', '(prefers-reduced-motion: reduce)'];

const subscribe = (cb: () => void) => {
  const lists = QUERIES.map((q) => window.matchMedia(q));
  lists.forEach((l) => l.addEventListener?.('change', cb));
  return () => lists.forEach((l) => l.removeEventListener?.('change', cb));
};
/** Mouse present and motion allowed. */
const enabledNow = () =>
  window.matchMedia(QUERIES[0]).matches && !window.matchMedia(QUERIES[1]).matches;

/** Small dot that follows the mouse and grows into a labelled bubble over `[data-cursor]`. */
export function Cursor() {
  const enabled = useSyncExternalStore(subscribe, enabledNow, () => false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e: PointerEvent) => setLabel(cursorLabel(e.target as Element));
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerover', over, { passive: true });
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerover', over);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-[60] print:hidden"
    >
      <motion.div
        animate={label ? { width: 88, height: 88 } : { width: 10, height: 10 }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        className={`grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full ${
          label ? 'bg-lime text-forest' : 'bg-forest'
        }`}
      >
        {label && <span className="text-[13px] font-semibold">{label}</span>}
      </motion.div>
    </motion.div>
  );
}

'use client';

import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import { EASE } from '@/lib/motion';
import { INTRO_KEY, shouldShowIntro } from '@/lib/intro';

const DURATION_MS = 1400;
const noopSubscribe = () => () => {};
const safeStorage = () => {
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
};

/** First-visit intro: name, progress line and counter, then slides away. Click or any key skips it. */
export function IntroLoader() {
  const reduced = useReducedMotion() ?? false;
  // Server renders the overlay (hidden by CSS for repeat visits / reduced motion / no JS);
  // the client then decides for real.
  const allowed = useSyncExternalStore(noopSubscribe, () => shouldShowIntro(safeStorage(), reduced), () => true);
  const [leaving, setLeaving] = useState(false);
  const progress = useMotionValue(0);
  const counter = useTransform(progress, (v) => String(Math.round(v)).padStart(3, '0'));
  const width = useTransform(progress, (v) => `${v}%`);

  const finish = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_KEY, '1');
    } catch {}
    setLeaving(true);
  }, []);

  useEffect(() => {
    if (!allowed) return;
    const controls = animate(progress, 100, { duration: DURATION_MS / 1000, ease: EASE });
    const timer = window.setTimeout(finish, DURATION_MS);
    window.addEventListener('keydown', finish, { once: true });
    return () => {
      controls.stop();
      window.clearTimeout(timer);
      window.removeEventListener('keydown', finish);
    };
  }, [allowed, finish, progress]);

  return (
    <AnimatePresence>
      {allowed && !leaving && (
        <motion.div
          data-intro
          aria-hidden="true"
          onClick={finish}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.6, ease: EASE }}
          className="fixed inset-0 z-[70] flex cursor-pointer flex-col justify-between bg-paper p-5 text-forest md:p-8"
        >
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.18em]">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-forest" />
              FadidevStudio
            </span>
            <motion.span>{counter}</motion.span>
          </div>
          <div>
            <div className="relative mb-6 h-px w-full bg-hairline">
              <motion.div style={{ width }} className="absolute inset-y-0 left-0 h-[3px] -translate-y-px bg-forest" />
            </div>
            <p className="font-display text-[clamp(96px,20vw,320px)] font-extralight leading-[0.8] tracking-[-0.06em]">
              Abdul
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

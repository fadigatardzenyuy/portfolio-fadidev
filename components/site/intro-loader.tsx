'use client';

import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import { EASE } from '@/lib/motion';
import { INTRO_KEY, shouldShowIntro } from '@/lib/intro';

const DURATION_MS = 1400;
const WORDS = ['Discover', 'Design', 'Build', 'Launch'];
const WORD_MS = DURATION_MS / WORDS.length;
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
  const [wordIndex, setWordIndex] = useState(0);
  const progress = useMotionValue(0);
  const counter = useTransform(progress, (v) => String(Math.round(v)).padStart(3, '0'));
  const width = useTransform(progress, (v) => `${v}%`);

  const finish = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_KEY, '1');
    } catch {}
    window.dispatchEvent(new Event('intro:done'));
    setLeaving(true);
  }, []);

  useEffect(() => {
    if (!allowed) return;
    const controls = animate(progress, 100, { duration: DURATION_MS / 1000, ease: EASE });
    const timer = window.setTimeout(finish, DURATION_MS);
    const words = window.setInterval(() => setWordIndex((i) => Math.min(i + 1, WORDS.length - 1)), WORD_MS);
    window.addEventListener('keydown', finish, { once: true });
    return () => {
      window.clearInterval(words);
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
          className="fixed inset-0 z-[70] flex cursor-pointer flex-col justify-between bg-ink p-5 text-paper md:p-8"
        >
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.18em]">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-lime" />
              <span data-intro-word>{WORDS[wordIndex]}</span>
            </span>
            <motion.span>{counter}</motion.span>
          </div>
          <div>
            <div className="relative mb-6 h-px w-full bg-paper/15">
              <motion.div style={{ width }} className="absolute inset-y-0 left-0 h-[2px] -translate-y-px bg-lime" />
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

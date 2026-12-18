'use client';

import { useRef } from 'react';

import { DESKTOP, EASE, gsap, MOTION_OK, useGSAP } from '@/components/motion/gsap';
import { weightWave } from '@/lib/motion-math';

const REST = 600; // font-semibold
const WEIGHTS = [200, 250, 300, 350, 400, 450, 500, 550, 600, 650, 700]; // Inter Tight's variable range

/** Font size that makes the word span `width`, given its measured width at `probe` px. */
export function fitFontSize(width: number, measured: number, probe: number): number | null {
  if (!width || !measured) return null;
  return (width / measured) * probe;
}

/**
 * The giant footer name, like the reference: sized to fill the footer edge to edge, each letter in
 * its own mask, rising one after another when the footer scrolls into view. With reduced motion
 * (or no JavaScript) the letters simply sit in place.
 */
export function FooterWordmark({ word }: { word: string }) {
  const box = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const el = text.current;
      const wrap = box.current;
      if (!el || !wrap) return;

      // Fit to width: measure once at a known size, then scale. Re-fit when the footer resizes.
      const fit = () => {
        const probe = 100;
        el.style.fontSize = `${probe}px`;
        const size = fitFontSize(wrap.clientWidth, el.scrollWidth, probe);
        el.style.fontSize = size ? `${size}px` : '';
      };
      fit();
      const ro = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(fit);
      ro?.observe(wrap);

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // Letters rise in, and sink back if you scroll up past the footer, so they rise again next time.
        const letters = el.querySelectorAll('[data-letter]');
        gsap.fromTo(
          letters,
          { yPercent: 108 },
          { yPercent: 0, duration: 1.3, ease: EASE, stagger: 0.07, scrollTrigger: { trigger: wrap, start: 'top 95%', toggleActions: 'play none none reverse' } },
        );

        // The footer's contents slide up from underneath as you reach the bottom of the page.
        const footer = wrap.closest('footer');
        if (footer) {
          gsap.fromTo(
            footer.children,
            { y: () => -footer.offsetHeight * 0.28 },
            { y: 0, ease: 'none', scrollTrigger: { trigger: footer, start: 'top bottom', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true } },
          );
        }
      });

      mm.add(DESKTOP, () => {
        // Each letter gets heavier near the cursor and lighter away from it, while the word keeps its width.
        const letters = [...el.querySelectorAll<HTMLElement>('[data-letter]')];
        const footer = wrap.closest('footer') ?? wrap;
        let widths: number[][] = []; // widths[letter][weight index]
        let centers: number[] = [];
        let target = 0;
        const setW = (ws: (number | '')[]) => letters.forEach((l, i) => (l.style.fontWeight = String(ws[i])));
        const widthAt = (i: number, w: number) => {
          const k = Math.min(WEIGHTS.length - 2, Math.max(0, Math.floor((w - 200) / 50)));
          const t = (w - WEIGHTS[k]) / 50;
          return widths[i][k] * (1 - t) + widths[i][k + 1] * t;
        };
        const measure = () => {
          widths = letters.map(() => []);
          for (const w of WEIGHTS) {
            setW(letters.map(() => w));
            letters.forEach((l, i) => widths[i].push(l.getBoundingClientRect().width));
          }
          setW(letters.map(() => ''));
          target = letters.reduce((sum, _, i) => sum + widthAt(i, REST), 0);
          const r = el.getBoundingClientRect();
          centers = letters.map((l) => {
            const b = l.getBoundingClientRect();
            return (b.left + b.width / 2 - r.left) / r.width;
          });
        };
        // Search for the base weight that keeps the total width equal to the resting width.
        const solve = (x: number, k: number) => {
          let lo = 200;
          let hi = 700;
          for (let n = 0; n < 22; n++) {
            const mid = (lo + hi) / 2;
            const total = weightWave(centers, x, k, mid).reduce((sum, w, i) => sum + widthAt(i, w), 0);
            if (total > target) hi = mid;
            else lo = mid;
          }
          return weightWave(centers, x, k, (lo + hi) / 2);
        };

        let x = 0.5;
        let tx = 0.5;
        let k = 0;
        let hovering = false;
        let resting = true;
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          hovering = e.clientY >= r.top && e.clientY <= r.bottom;
          tx = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
        };
        const leave = () => (hovering = false);
        const tick = () => {
          if (!hovering && k < 0.005) {
            if (!resting) {
              setW(letters.map(() => ''));
              resting = true;
            }
            return;
          }
          if (!widths.length) measure();
          resting = false;
          x += (tx - x) * 0.12;
          k += ((hovering ? 1 : 0) - k) * 0.09;
          setW(solve(x, k));
        };
        footer.addEventListener('pointermove', move as EventListener);
        footer.addEventListener('pointerleave', leave);
        gsap.ticker.add(tick);
        const remeasure = () => (widths = []);
        addEventListener('resize', remeasure);
        return () => {
          footer.removeEventListener('pointermove', move as EventListener);
          footer.removeEventListener('pointerleave', leave);
          gsap.ticker.remove(tick);
          removeEventListener('resize', remeasure);
          setW(letters.map(() => ''));
        };
      });

      return () => {
        ro?.disconnect();
        mm.revert();
      };
    },
    { scope: box },
  );

  return (
    <div ref={box} className="mt-16 select-none overflow-hidden border-t border-paper/15 pb-2 pt-8">
      <p
        ref={text}
        data-wordmark
        aria-hidden="true"
        className="inline-flex whitespace-nowrap font-display text-[36.5vw] font-semibold leading-[0.78] tracking-[-0.065em] text-paper lg:text-[min(36.5vw,640px)]"
      >
        {[...word].map((ch, i) => (
          // Each letter rises inside its own mask; the mask is a little taller than the line so descenders are not clipped.
          <span key={i} className="inline-block overflow-x-visible overflow-y-clip pb-[0.06em]">
            <span data-letter className="inline-block will-change-transform">
              {ch}
            </span>
          </span>
        ))}
      </p>
    </div>
  );
}

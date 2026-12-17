'use client';

import { useRef } from 'react';

import { EASE, gsap, MOTION_OK, useGSAP } from '@/components/motion/gsap';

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
        const letters = el.querySelectorAll('[data-letter]');
        gsap.set(letters, { yPercent: 108 });
        gsap.to(letters, {
          yPercent: 0,
          duration: 1.1,
          ease: EASE,
          stagger: 0.07,
          scrollTrigger: { trigger: wrap, start: 'top 92%', once: true },
        });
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

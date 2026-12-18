'use client';

import { usePathname } from 'next/navigation';
import { useLenis } from 'lenis/react';
import { magnetOffset } from '@/lib/magnet';
import { DESKTOP, EASE, MOTION_OK, ScrollTrigger, SplitText, gsap, useGSAP } from './gsap';

/**
 * Site-wide motion, re-run on every route:
 * - [data-reveal-words] headings rise in word by word,
 * - [data-reveal] blocks fade and lift (siblings entering together are staggered),
 * - [data-magnetic] elements lean toward the mouse (desktop only).
 * Everything sits inside matchMedia, so reduced motion gets a static page.
 */
export function MotionRoot() {
  const pathname = usePathname();

  // Keep ScrollTrigger in step with Lenis smooth scrolling.
  useLenis(() => ScrollTrigger.update());

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const splits: SplitText[] = [];

        document.querySelectorAll<HTMLElement>('[data-reveal-words]').forEach((el) => {
          const split = SplitText.create(el, { type: 'words', wordsClass: 'reveal-word', mask: 'words' });
          splits.push(split);
          gsap.from(split.words, {
            yPercent: 110,
            duration: 1,
            ease: EASE,
            stagger: 0.06,
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          });
        });

        const blocks = gsap.utils.toArray<HTMLElement>('[data-reveal]');
        if (blocks.length) {
          gsap.set(blocks, { autoAlpha: 0, y: 40 });
          ScrollTrigger.batch(blocks, {
            start: 'top 92%',
            once: true,
            onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.9, ease: EASE, stagger: 0.08, overwrite: true }),
          });
        }

        // [data-count] numbers count up from 0 the first time they scroll into view (the reference's stats).
        // The real number is in the HTML, so without JavaScript or with reduced motion it simply shows.
        const counted: HTMLElement[] = [];
        document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
          const to = Number(el.dataset.count);
          if (!Number.isFinite(to) || to <= 0) return;
          const n = { v: 0 };
          el.textContent = '0';
          counted.push(el);
          gsap.to(n, {
            v: to,
            duration: 1.6,
            ease: EASE,
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
            onUpdate: () => {
              el.textContent = String(Math.round(n.v));
            },
          });
        });

        return () => {
          splits.forEach((s) => s.revert());
          counted.forEach((el) => (el.textContent = el.dataset.count ?? el.textContent));
        };
      });

      mm.add(DESKTOP, () => {
        const cleanups: (() => void)[] = [];
        document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
          const toX = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' });
          const toY = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' });
          const move = (e: PointerEvent) => {
            const o = magnetOffset(e.clientX, e.clientY, el.getBoundingClientRect(), 0.3);
            toX(o.x);
            toY(o.y);
          };
          const leave = () => gsap.to(el, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.4)' });
          el.addEventListener('pointermove', move);
          el.addEventListener('pointerleave', leave);
          cleanups.push(() => {
            el.removeEventListener('pointermove', move);
            el.removeEventListener('pointerleave', leave);
          });
        });
        return () => cleanups.forEach((c) => c());
      });

      // Layout below may have shifted (fonts, images, hero pin): recompute trigger positions.
      requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => mm.revert();
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}

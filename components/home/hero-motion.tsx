'use client';

import { useRef } from 'react';
import { depthOffset, tilt } from '@/lib/depth';
import { DESKTOP, EASE, MOTION_OK, gsap, useGSAP } from '@/components/motion/gsap';

/** True while the first-visit intro overlay is still on screen (the entrance should wait for it). */
export function shouldWaitForIntro(doc: Document): boolean {
  if (doc.documentElement.classList.contains('intro-seen')) return false;
  return !!doc.querySelector('[data-intro]');
}

const MAX_PX = 28; // furthest a depth-1 layer travels
const MAX_TILT = 6; // degrees

/**
 * The hero's motion: letter-by-letter entrance after the intro, layered 3D depth
 * (mouse on desktop, a slow float and device tilt on touch) and a scroll-driven scene.
 * Renders nothing; it animates the server-rendered hero it sits in.
 */
export function HeroMotion() {
  const anchor = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const root = anchor.current?.closest('section');
      if (!root) return;
      const q = <T extends Element>(s: string) => gsap.utils.toArray<T>(root.querySelectorAll(s));
      const letters = q<HTMLElement>('[data-hero-letter]');
      const photo = root.querySelector<HTMLElement>('[data-hero-photo]');
      const photoImg = photo?.querySelector('img') ?? photo;
      const lines = q<HTMLElement>('[data-hero-line]');
      const stage = root.querySelector<HTMLElement>('[data-hero-stage]');
      const panel = root.querySelector<HTMLElement>('[data-hero-panel]');
      const layers = q<HTMLElement>('[data-depth]');

      const mm = gsap.matchMedia();
      mm.add({ motion: MOTION_OK, desktop: DESKTOP }, (ctx) => {
        const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };
        if (!motion) return;
        const cleanups: (() => void)[] = [];

        // 1. Entrance — waits for the intro overlay on first visits.
        const intro = gsap.timeline({ paused: true, defaults: { ease: EASE } });
        intro
          .from(letters, { yPercent: 110, rotate: 6, duration: 1.2, stagger: 0.07 })
          .from(photoImg, { scale: 1.12, autoAlpha: 0, duration: 1.5 }, 0.1)
          .from(lines, { y: 32, autoAlpha: 0, duration: 1, stagger: 0.08 }, 0.25);
        const play = () => intro.play();
        if (shouldWaitForIntro(document)) {
          window.addEventListener('intro:done', play, { once: true });
          const fallback = window.setTimeout(play, 3000); // never leave the hero hidden
          cleanups.push(() => {
            window.removeEventListener('intro:done', play);
            window.clearTimeout(fallback);
          });
        } else {
          play();
        }

        // 2. Layered 3D depth.
        if (desktop && stage) {
          const movers = layers.map((el) => ({
            depth: Number(el.dataset.depth) || 0,
            x: gsap.quickTo(el, 'x', { duration: 0.8, ease: 'power3.out' }),
            y: gsap.quickTo(el, 'y', { duration: 0.8, ease: 'power3.out' }),
          }));
          const rx = gsap.quickTo(stage, 'rotationX', { duration: 0.9, ease: 'power3.out' });
          const ry = gsap.quickTo(stage, 'rotationY', { duration: 0.9, ease: 'power3.out' });
          const move = (e: PointerEvent) => {
            const rect = stage.getBoundingClientRect();
            for (const m of movers) {
              const o = depthOffset(e.clientX, e.clientY, rect, m.depth, MAX_PX);
              m.x(o.x);
              m.y(o.y);
            }
            const t = tilt(e.clientX, e.clientY, rect, MAX_TILT);
            rx(t.rotateX);
            ry(t.rotateY);
          };
          const leave = () => {
            movers.forEach((m) => (m.x(0), m.y(0)));
            rx(0);
            ry(0);
          };
          stage.parentElement?.addEventListener('pointermove', move);
          stage.parentElement?.addEventListener('pointerleave', leave);
          cleanups.push(() => {
            stage.parentElement?.removeEventListener('pointermove', move);
            stage.parentElement?.removeEventListener('pointerleave', leave);
          });
        } else if (stage) {
          // Touch: a slow breathing float, so the layers visibly sit at different depths.
          layers.forEach((el) => {
            const d = Number(el.dataset.depth) || 0;
            gsap.to(el, { y: d * 10, x: d * -6, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1 });
          });
          // Device tilt where the browser offers it without a permission prompt (Android).
          type DOE = typeof DeviceOrientationEvent & { requestPermission?: () => Promise<string> };
          const DO = (typeof window !== 'undefined' ? window.DeviceOrientationEvent : undefined) as DOE | undefined;
          if (DO && typeof DO.requestPermission !== 'function') {
            const rx = gsap.quickTo(stage, 'rotationX', { duration: 1, ease: 'power3.out' });
            const ry = gsap.quickTo(stage, 'rotationY', { duration: 1, ease: 'power3.out' });
            const orient = (e: DeviceOrientationEvent) => {
              if (e.gamma == null || e.beta == null) return;
              ry(gsap.utils.clamp(-MAX_TILT, MAX_TILT, e.gamma / 6));
              rx(gsap.utils.clamp(-MAX_TILT, MAX_TILT, -(e.beta - 45) / 8));
            };
            window.addEventListener('deviceorientation', orient);
            cleanups.push(() => window.removeEventListener('deviceorientation', orient));
          }
        }

        // 3. Scroll-driven scene.
        if (desktop) {
          gsap
            .timeline({ scrollTrigger: { trigger: root, start: 'top top', end: '+=60%', pin: true, scrub: 0.6 } })
            .to(photo, { scale: 1.15, yPercent: -6, ease: 'none' }, 0)
            .to(letters, { x: (i: number) => (i - 2) * 70, autoAlpha: 0.25, ease: 'none' }, 0)
            .to(panel, { y: -60, ease: 'none' }, 0);
        } else {
          gsap
            .timeline({ scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true } })
            .to(photo, { scale: 1.08, ease: 'none' }, 0)
            .to(letters, { autoAlpha: 0.35, ease: 'none' }, 0);
        }

        return () => cleanups.forEach((c) => c());
      });

      return () => mm.revert();
    },
    { scope: anchor },
  );

  return <span ref={anchor} hidden aria-hidden="true" />;
}

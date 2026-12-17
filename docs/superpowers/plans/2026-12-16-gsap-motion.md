# GSAP Motion + Layered 3D Hero: Plan

> Execute inline with superpowers:executing-plans; every step test-first.

**Goal:** Add GSAP animation across the site on mobile and desktop, and make the hero photo feel 3D through layered depth. All of it must turn off cleanly with reduced motion.

**Abdul's choices (2026-12-16):**
- Layered depth for the hero, not WebGL.
- Hero entrance.
- Scroll reveals.
- Scroll-driven hero.
- Magnetic buttons.

**Stack:** gsap 3.15 (ScrollTrigger, SplitText) + @gsap/react `useGSAP`, synced with the existing Lenis smooth scroll.

## Global constraints
- All motion is registered inside `gsap.matchMedia('(prefers-reduced-motion: no-preference)')`. With reduced motion nothing animates and content is fully visible.
- Content stays server-rendered and readable without JS. Elements are hidden only by GSAP on the client, never by CSS.
- No new layout shift. Animations use transforms and opacity only.
- Desktop means `(min-width: 1024px) and (pointer: fine)`. Touch devices get their own tuned versions; nothing depends on hover.
- Every timeline and trigger is reverted on route change and unmount (`useGSAP` / `gsap.context`).
- Commits end with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Tasks

**M1: Pure maths, GSAP setup and Lenis sync.**
- `lib/depth.ts`:
  - `depthOffset(px, py, rect, depth, maxPx)` returns `{ x, y }`.
  - The offset is proportional to the pointer's distance from the rect centre (−1..1) × depth × maxPx, clamped.
  - `tilt(px, py, rect, maxDeg)` returns `{ rotateX, rotateY }`.
- `lib/magnet.ts`:
  - `magnetOffset(px, py, rect, strength)` returns `{ x, y }`.
  - It pulls toward the pointer by `strength` × distance from the centre, clamped to 0.5 × size.
- `components/motion/gsap.ts` registers the plugins once.
- `components/motion/motion-root.tsx` (in SiteChrome) syncs Lenis scroll with `ScrollTrigger.update`.

**M2: Hero.**
- Markup (server component):
  - "ABDUL" becomes 5 `data-hero-letter` spans; it stays `aria-hidden`.
  - Layers carry `data-depth`: name −0.35, code tags −0.6, photo 1.
  - The photo layer gets `data-hero-photo`, and the panel lines get `data-hero-line`.
  - The stage gets `perspective`.
- `components/home/hero-motion.tsx` (client):
  1. **Entrance:**
     - The letters rise with a stagger (yPercent 110 → 0), the photo goes scale 1.08 → 1 with opacity, and the panel lines slide up.
     - It waits for the `intro:done` event when the intro is showing; otherwise it plays at once.
  2. **Depth on desktop:** pointer over the stage moves each layer by `depthOffset`, and the stage tilts up to 6°, through `gsap.quickTo`. Leaving the stage returns everything to rest.
  3. **Depth on touch:** a slow idle float on the layers. It also uses `deviceorientation` where the browser gives it without a permission prompt.
  4. **Scroll-driven:** ScrollTrigger with scrub over the hero.
     - Desktop: pinned for 60% of the viewport; the photo scales to 1.15 and rises, the letters spread apart and fade to 0.25, and the panel lifts.
     - Touch: not pinned; the photo scales gently and the letters fade.
- The intro loader dispatches `intro:done` when it starts sliding away.

**M3: Scroll reveals.**
- `[data-reveal-words]` headings: SplitText into masked words that rise with a stagger when they enter the screen (start `top 85%`).
- `[data-reveal]` blocks: fade and lift 40px; siblings inside `[data-reveal-group]` are staggered.
- Tagged on:
  - section headings: work, services, process, about, résumé, FAQ, CTA, page headers, Works/Writing titles;
  - blocks: chips, statement columns, service rows, process cards, résumé rows, FAQ items, testimonials, post cards, Works grid cards.
- The statement heading is not split, because it already has its scroll colour reveal.

**M4: Magnetic.**
- `[data-magnetic]` elements follow the pointer by `magnetOffset` (strength 0.3) and spring back on leave. Desktop only.
- Tagged on: `Button`, the nav "Start a project" CTA, and the hero buttons.

**M5: Verification.**
- Tests, lint, types and build pass.
- Browser check at 1440 and 390 (touch):
  - The entrance plays after the intro.
  - Depth moves the layers.
  - The scroll scene pins on desktop and doesn't on a phone.
  - Reveals fire.
  - Magnet works on desktop and does nothing on touch.
  - Reduced motion shows everything static.
  - No overflow.
  - Frame rate ≥ 55.

## Review focus
1. **Reduced motion:** no element is left hidden; all content is visible.
2. **Route changes:** the old triggers are killed, with no stale pins or doubled page height.
3. **Touch:** no stuck pin and no hover-dependent content; vertical scroll isn't hijacked.
4. **Repeat visit with no intro:** the entrance still plays and the hero doesn't stay invisible.
5. **Sticky stacked work cards** still stack after the hero pin is added. The pin adds spacing above them, so ScrollTrigger must refresh after layout.

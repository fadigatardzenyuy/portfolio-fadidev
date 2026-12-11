# 3D World Homepage — Design

Date: 2026-12-11
Status: Approved by Abdul 2026-12-11 (setting: Mount Cameroon at dusk confirmed)

## Intent and why

Rebuild the homepage of the FadidevStudio portfolio (Next.js 16) as one immersive 3D scene in the
spirit of current Awwwards winners, so the site does three jobs at once:

1. **Land clients** for FadidevStudio — a visitor must understand what Abdul does and how to hire him
   within ~2 seconds, without waiting for or interacting with the 3D.
2. **Get hired** — real projects (problem / approach / outcome) are one click away, plus resume.
3. **Show off creative skill** — the 3D itself is the proof of craft.

Reference studied in-browser (2026-12-11): **baptistebouault.com** — a dusk bay scene, name standing on
the water, a central machine linked by cables to floating platforms (one per case study), scroll moves
between them, drag to orbit, while a plain-text pitch and CTA sit over the scene. We take the *pattern*
(readable pitch over a navigable 3D world, one landmark per project), not its art, models or copy.

## Goals

- Homepage becomes a full-screen WebGL scene: **Mount Cameroon at dusk over the Atlantic** (Limbe coast).
- Big 3D wordmark **FADIDEV** standing on the water with reflection.
- One **landmark per project**, placed around the bay, connected by glowing light-lines to a central
  "studio" hub:
  - **Zigex** — a constellation/network of nodes with lines that snap into matched pairs.
  - **CamLand** — a raised terraced land plot with parcel outlines that light up.
  - **GlobalTrack** — a route arc across the water with a moving package/boat marker and waypoints.
  - **Roxy Puppy Club** — a small glowing storefront kiosk/lantern on the shore.
- **Scroll drives the camera** along a fixed path: intro (wide) → each landmark in turn → outro (contact).
- At each stop an HTML overlay card shows: title, tagline, stack, status, **View case study**
  (→ `/projects/[slug]`) and **Live site** if `href` exists.
- Persistent overlay (always readable, never in the canvas): name/role, one-line pitch, nav
  (Work, Blog, Resume, Contact), **Hire me** CTA, progress indicator of stops.
- Light interaction: subtle pointer parallax; drag to orbit a little at each stop (clamped);
  hovering a landmark highlights it; clicking it jumps the camera there.
- Final stop: contact section (reuse existing `contact-form` / email) with the mountain behind.
- Loader: minimal "Loading the bay NN%" line, max a few seconds; pitch text renders before the
  canvas is ready (server-rendered HTML).

## Non-goals

- Not changing `/blog`, `/projects`, `/projects/[slug]`, `/resume`, API routes, OG/SEO/manifest.
- No sound in v1.
- No AI chat, no game mechanics.
- No CMS; projects keep coming from `lib/projects.ts` (the scene reads from it, so adding a project
  adds a stop — new projects beyond the four get a generic "beacon" landmark).

## Anti-goals (failure even if it "works")

- Visitor can't tell who Abdul is / how to hire him without scrolling or waiting for WebGL.
- Homepage text not in the server HTML (kills SEO already built).
- Janky on a mid-range laptop (< ~50fps) or heavy on mobile; huge download (> ~3 MB JS+assets for
  the scene).
- Looks like a generic Three.js demo (default lights, stock skybox, spinning cube energy).
- Copying Baptiste's look (red/orange water + teal machine + condensed type) too closely.

## Constraints

- Next.js 16 / React 19 / Tailwind 4 / framer-motion / Lenis already in the project; deploys on Vercel.
- No 3D modelling tool or paid assets: all geometry is **procedural** (built in code) or tiny generated
  assets — mountain from displaced plane/noise, water from shader, landmarks from primitives.
- Must respect `prefers-reduced-motion` and work without WebGL.

## Approaches considered

1. **Own 3D world, Baptiste-style (CHOSEN by Abdul)** — richest, ties to real projects, biggest build.
2. VHS/CRT shelf, Arc-style — faster, fun, but borrowed identity.
3. Particle self-portrait, Kerago-style — most artistic, weakest at showing work to clients.

Abdul picked 1 because it serves all three goals; setting was left to Claude.

## Positioning (decided by Abdul)

Person first, covering both audiences. Overlay pitch:
**"Abdul Fadiga — UI/UX-focused full-stack developer. Available for roles & freelance."**
FadidevStudio appears as the brand mark/wordmark context, not the lead line. Matches existing site
title/metadata, so SEO metadata stays as is.

## Decided how (Claude's calls, stated to Abdul)

- **Setting:** Mount Cameroon at dusk over the Atlantic. Confirmed by Abdul.
- **Stack:** `three`, `@react-three/fiber`, `@react-three/drei`; scroll via existing Lenis feeding a
  0→1 progress value; camera follows a `CatmullRomCurve3` path with look-at targets per stop.
  Postprocessing (bloom, light vignette) via `@react-three/postprocessing` only if budget allows.
- **Palette:** dusk — deep navy water, warm amber/coral horizon, volcanic charcoal mountain,
  existing indigo `#6366F1` as the accent for light-lines and highlights (ties to current brand).
- **Typography:** keep Inter for UI; 3D wordmark uses a bold display font converted for `Text3D`
  or drei `Text` (SDF).
- **Mobile / fallback (Claude's call):** cutoff is *capability*, not width. Phones/tablets with WebGL
  get the same scene in a "lite" tier: DPR ≤ 1.5, no postprocessing, fewer particles, no drag-orbit
  (touch scroll only, Lenis `syncTouch` stays off — native scroll drives progress). Only no-WebGL or
  `prefers-reduced-motion` gets the static pre-rendered image + normal scrolling project cards.
- **Staging (Claude's call):** build at `/world` first, swap it onto `/` once Abdul has seen it
  running; old homepage stays live until then.
- **Global chrome on `/` (Claude's call):** hide aurora, noise overlay, CommandCenter and MobileFAB on
  the homepage (the new persistent nav replaces them); keep CustomCursor on desktop. Other pages
  unchanged.
- **Outro / footer (Claude's call):** final stop = contact form + footer with GitHub, LinkedIn, email,
  latest blog post link, and links to Blog/Projects/Resume, so `/` keeps its internal links and
  crawlable text. Process section and skills grid are dropped from `/`; skills appear as the stack
  chips on each project card.
- **Hire me:** scrolls/jumps the camera to the contact stop (form), with the email link beside it.
- **Structure:** canvas is `position: fixed` behind; a tall scroll container with one section per stop
  holds the real HTML content (so content is crawlable and accessible, and the 3D is decoration).
- **Old homepage components** (bento-*, skills-grid, testimonials) are removed from `/`; keep
  testimonials as a short strip in the outro if it fits; delete unused components after.

## Left to the builder

- Exact camera path, shader details, landmark modelling, timings/easing.
- Whether bloom fits the perf budget.
- How the static fallback image is produced (screenshot of the scene is fine).

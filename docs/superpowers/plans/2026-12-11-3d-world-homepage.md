# 3D World Homepage Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the homepage with a scroll-driven 3D scene (Mount Cameroon at dusk over the Atlantic) where each project is a landmark, with all real content in server-rendered HTML on top.

**Architecture:** A fixed full-screen R3F `<Canvas>` sits behind a tall scroll container of real HTML sections (intro, one per project, contact). Pure, unit-tested modules map scroll progress → active stop → camera pose; the scene only *reads* that state. A capability check picks `full` / `lite` / `static` tiers. Built at `/world` first, swapped onto `/` in the last task.

**Tech Stack:** Next.js 16 (App Router), React 19, Tailwind 4, Lenis (existing), `three`, `@react-three/fiber@^9`, `@react-three/drei@^10`, `@react-three/postprocessing@^3` (full tier only), Vitest for unit tests, Playwright MCP for visual checks.

**Spec:** `docs/superpowers/specs/2026-12-11-3d-world-homepage-design.md`

## Global Constraints

- Pitch copy, verbatim: **"Abdul Fadiga — UI/UX-focused full-stack developer. Available for roles & freelance."**
- Projects come only from `PROJECTS` in `lib/projects.ts`; a project slug not in the landmark map renders the generic `Beacon` landmark.
- Accent colour `#6366F1` for light-lines and highlights; dusk palette: water navy `#0B1630`, horizon amber `#F4A259`, coral `#E76F51`, mountain charcoal `#1C1C22`.
- All text content (pitch, nav, project cards, contact, footer links) must be in the server HTML — never only in the canvas.
- Tier rules: no WebGL OR `prefers-reduced-motion: reduce` → `static`; WebGL and (`pointer: coarse` OR `navigator.hardwareConcurrency <= 4`) → `lite`; else `full`.
- Lite: `dpr={[1, 1.5]}`, no postprocessing, particle counts ÷ 4, no drag-orbit. Full: `dpr={[1, 2]}`.
- Scene JS+assets budget ≤ 3 MB; no external 3D model files — all geometry procedural.
- Hide aurora, noise overlay, `CommandCenter`, `MobileFAB` on world routes (`/world` now, `/` after swap). `CustomCursor` stays.
- Lenis options unchanged (`syncTouch: false`).
- Commit trailer: `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

- **WebGL context lost / canvas throws** → page must still show all content; wrap Canvas in an error boundary that falls back to the `static` tier. (Task 5 test.)
- **Resizing / rotating the window mid-scroll** → active stop and camera stay consistent with scroll position (progress recomputed from `scrollY / (scrollHeight - innerHeight)`). (Task 2 test: progress clamps for out-of-range input.)
- **More or fewer than 4 projects** → stops and camera path derive from `PROJECTS.length`; 1 project and 6 projects both produce valid paths. (Task 2 tests.)
- **Keyboard / screen-reader user** → stops are real `<section>`s with headings; "Hire me" is an anchor to `#contact` that works with JS off. (Task 4 test.)
- **Slow network** → pitch and nav visible before the canvas chunk loads; canvas is `next/dynamic` with `ssr:false`. (Task 4 test.)

---

## File Structure

```
lib/world/
  stops.ts          # stop list from PROJECTS, progress→stop math (pure)
  camera-path.ts    # per-stop camera poses + interpolation (pure)
  tier.ts           # capability → 'full' | 'lite' | 'static' (pure, injectable inputs)
  palette.ts        # colour constants
  *.test.ts         # vitest
components/world/
  world-page.tsx        # client shell: overlay + sections + dynamic canvas
  world-overlay.tsx     # persistent name/pitch/nav/Hire me/progress dots
  world-sections.tsx    # intro / project / contact+footer sections (HTML)
  world-canvas.tsx      # <Canvas>, error boundary, tier switch
  scene/
    sky-and-sea.tsx     # dusk sky gradient + water shader
    mountain.tsx        # procedural Mount Cameroon
    wordmark.tsx        # 3D FADIDEV on water
    hub-and-lines.tsx   # central studio hub + indigo light-lines
    camera-rig.tsx      # reads progress, moves camera, pointer parallax
    landmarks/{zigex,camland,globaltrack,roxy,beacon}.tsx, index.ts
  use-scroll-progress.ts
components/site-chrome.tsx   # pathname-aware aurora/noise/CommandCenter/MobileFAB
app/world/page.tsx
public/world/fallback.jpg     # static tier image
```

---

### Task 1: Tooling — dependencies and Vitest

**Files:**
- Modify: `package.json`
- Create: `vitest.config.ts`, `lib/world/palette.ts`, `lib/world/palette.test.ts`

**Interfaces:**
- Produces: `npm test` runs Vitest; `PALETTE` const `{ water, horizon, coral, mountain, accent }` with the hex values from Global Constraints.

- [ ] **Step 1:** `npm i three @react-three/fiber@^9 @react-three/drei@^10 @react-three/postprocessing@^3 && npm i -D vitest @types/three jsdom @testing-library/react` ; add `"test": "vitest run"` script. Expected: install succeeds without peer-dep errors against React 19.2.
- [ ] **Step 2:** `vitest.config.ts` with `@` alias → repo root, `environment: 'node'` default (component tests opt into `jsdom` with `// @vitest-environment jsdom`).
- [ ] **Step 3: Failing test** `palette.test.ts`: `expect(PALETTE.accent).toBe('#6366F1')`, and every value matches `/^#[0-9A-F]{6}$/i`.
- [ ] **Step 4:** `npm test` → FAIL (module missing). Create `palette.ts`. `npm test` → PASS.
- [ ] **Step 5:** `npm run build` → succeeds. Commit `chore: add three/r3f deps and vitest`.

### Task 2: Stops and camera path (pure logic)

**Files:**
- Create: `lib/world/stops.ts`, `lib/world/camera-path.ts`, `lib/world/stops.test.ts`, `lib/world/camera-path.test.ts`

**Interfaces:**
- Produces:
  - `type Stop = { id: string; kind: 'intro' | 'project' | 'contact'; slug?: string; index: number }`
  - `buildStops(projects: Pick<Project,'slug'>[]): Stop[]` → `[intro, ...projects, contact]`
  - `clampProgress(p: number): number` (NaN → 0, clamps 0..1)
  - `progressFromScroll(scrollY: number, scrollHeight: number, viewportH: number): number`
  - `activeStopIndex(progress: number, stopCount: number): number` — `Math.round(progress * (stopCount - 1))`
  - `type CameraPose = { position: [number,number,number]; target: [number,number,number] }`
  - `landmarkPosition(i: number, n: number): [number,number,number]` — project landmarks on an arc of radius 28 around hub at origin, angles spread across −70°..+70°, y = 0
  - `poseForStop(stop: Stop, n: number): CameraPose` — intro: wide shot `position [0, 6, 42]`, target `[0, 8, -60]` (mountain); project: camera 9 units out from its landmark toward the bay centre, y=4, target = landmark +y1.5; contact: `position [0, 3, 18]`, target `[0, 10, -60]`
  - `poseAt(progress: number, stops: Stop[]): CameraPose` — smoothstep-interpolated between neighbouring stop poses

- [ ] **Step 1: Failing tests** (`stops.test.ts`):
  - `buildStops` of the 4 real projects → length 6, first `kind:'intro'`, last `kind:'contact'`, slugs in `PROJECTS` order.
  - `buildStops([])` → `[intro, contact]`.
  - `clampProgress(NaN) === 0`, `clampProgress(-1) === 0`, `clampProgress(2) === 1`.
  - `progressFromScroll(0, 5000, 1000) === 0`; `(4000, 5000, 1000) === 1`; `(100, 800, 1000) === 0` (content shorter than viewport).
  - `activeStopIndex(0, 6) === 0`, `(1, 6) === 5`, `(0.5, 6) === 3`.
- [ ] **Step 2: Failing tests** (`camera-path.test.ts`):
  - `poseAt(0, stops)` deep-equals `poseForStop(stops[0])`; `poseAt(1, stops)` equals the contact pose.
  - For n = 1, 4, 6: every `landmarkPosition` has distance 28±0.01 from origin and all are distinct.
  - `poseAt` output never contains NaN for progress in `[0, 0.13, 0.5, 0.999, 1]` with 2 and 6 stops.
- [ ] **Step 3:** Run `npm test` → FAIL. Implement both modules. Run → PASS.
- [ ] **Step 4:** Commit `feat(world): stop and camera path logic`.

### Task 3: Capability tier

**Files:**
- Create: `lib/world/tier.ts`, `lib/world/tier.test.ts`

**Interfaces:**
- Produces: `type Tier = 'full' | 'lite' | 'static'`; `pickTier(caps: { webgl: boolean; reducedMotion: boolean; coarsePointer: boolean; cores: number | undefined }): Tier`; `detectCaps(): Parameters<typeof pickTier>[0]` (browser-only, creates a throwaway canvas to test `webgl2 || webgl`).

- [ ] **Step 1: Failing tests:** `webgl:false` → static; `reducedMotion:true` → static (even with webgl); coarse pointer → lite; `cores: 4` → lite; `cores: undefined`, fine pointer → full; `cores: 8` fine → full.
- [ ] **Step 2:** FAIL → implement → PASS.
- [ ] **Step 3:** Commit `feat(world): capability tier detection`.

### Task 4: `/world` route — HTML shell, overlay, sections, chrome

**Files:**
- Create: `app/world/page.tsx` (server), `components/world/world-page.tsx`, `world-overlay.tsx`, `world-sections.tsx`, `use-scroll-progress.ts`, `components/site-chrome.tsx`, `components/world/world-sections.test.tsx`
- Modify: `app/layout.tsx` (replace inline aurora/noise/CommandCenter/MobileFAB with `<SiteChrome>`)

**Interfaces:**
- Consumes: `buildStops`, `progressFromScroll`, `activeStopIndex` (Task 2); `getAllPosts()` from `lib/blog.ts`; `ContactForm` from `components/contact-form.tsx`.
- Produces:
  - `WORLD_ROUTES = ['/world']` exported from `components/site-chrome.tsx` (Task 10 adds `'/'`).
  - `useScrollProgress(): { progress: number; active: number }` — subscribes via `useLenis` callback, falls back to `scroll` event.
  - `<WorldSections stops latestPost />`: each stop is `<section id={stop.kind==='project' ? stop.slug : stop.kind} className="min-h-[120vh]">`; project sections render title (h2), tagline, stack chips, status, `View case study` → `/projects/[slug]`, `Live site` → `href` when present (`target=_blank rel=noopener`). Contact section `id="contact"`: h2, `ContactForm`, `mailto:fadidevstudio@gmail.com`, GitHub `https://github.com/fadigatardzenyuy`, LinkedIn `https://www.linkedin.com/in/abdul-fadiga-775a5a284/`, latest post link, links to `/blog`, `/projects`, `/resume`.
  - Sections are `pointer-events-none` with only their cards/links/form `pointer-events-auto`, so the canvas behind receives hover/click/drag in empty areas (needed by Tasks 5 and 7).
  - `<WorldOverlay active stopCount />`: fixed top bar — "FadidevStudio" mark, h1 with the verbatim pitch, nav (Work → `#<first slug>`, Blog, Resume, Contact → `#contact`), **Hire me** `<a href="#contact">` (JS: `lenis.scrollTo('#contact')`), right-edge progress dots (one per stop, `aria-current` on active, each an anchor to its section).
  - `<WorldPage stops latestPost>`: overlay + sections; canvas slot left empty in this task (Task 5 fills it).

- [ ] **Step 1: Failing test** (`world-sections.test.tsx`, jsdom): rendering `<WorldSections>` with the 4 real projects → 4 `h2` with project titles; link with text `View case study` and `href="/projects/zigex"`; Zigex has `Live site` link to `https://www.zigexconnect.com/`; an element with `id="contact"` exists; links to `/blog`, `/projects`, `/resume` exist.
- [ ] **Step 2: Failing test** (same file): `<WorldOverlay active={0} stopCount={6}>` renders h1 with the exact pitch text and a `Hire me` link with `href="#contact"`.
- [ ] **Step 3:** FAIL → implement → PASS.
- [ ] **Step 4:** Implement `SiteChrome` (`usePathname()`; render aurora/noise/CommandCenter/MobileFAB only when pathname not in `WORLD_ROUTES`) and use it in `app/layout.tsx`.
- [ ] **Step 5: Verify:** `npm run dev`; `curl -s localhost:3000/world | grep -c "Available for roles &amp; freelance"` → ≥1 (server HTML). Playwright: `/world` at 1440×900 shows pitch + Hire me; `/` still shows old homepage with aurora; clicking Hire me scrolls to contact.
- [ ] **Step 6:** `npm run build && npm run lint` pass. Commit `feat(world): /world route with HTML shell and overlay`.

### Task 5: Canvas, tiers, sky, sea, camera rig

**Files:**
- Create: `components/world/world-canvas.tsx`, `scene/sky-and-sea.tsx`, `scene/camera-rig.tsx`, `components/world/world-canvas.test.tsx`
- Modify: `components/world/world-page.tsx` (mount canvas via `next/dynamic(() => import('./world-canvas'), { ssr: false })`)

**Interfaces:**
- Consumes: `pickTier`/`detectCaps` (Task 3), `poseAt`, `buildStops` (Task 2), `useScrollProgress` (Task 4), `PALETTE`.
- Produces: `<WorldCanvas stops progressRef tier />` where `progressRef: React.MutableRefObject<number>` (scene reads in `useFrame`, no React re-render per scroll); `<CanvasErrorBoundary fallback>`; `<StaticFallback />` renders `<Image src="/world/fallback.jpg" priority alt="Mount Cameroon at dusk over the Atlantic" fill>` fixed behind content.

- [ ] **Step 1: Failing test** (jsdom): `<CanvasErrorBoundary fallback={<p>fallback</p>}>` wrapping a component that throws → renders "fallback". `WorldCanvas` with `tier="static"` renders the fallback image alt text and no `<canvas>`.
- [ ] **Step 2:** FAIL → implement → PASS. Also listen for `webglcontextlost` on the canvas element and switch to `StaticFallback`.
- [ ] **Step 3:** Sky: large inverted sphere with vertical gradient shader (navy top → coral → amber at horizon) + low sun disc. Sea: plane 400×400 with vertex-wave + fresnel shader tinted `PALETTE.water` reflecting horizon colours; `fog` matching horizon. Camera rig: each frame lerp camera to `poseAt(progressRef.current, stops)` (factor 0.08), add pointer parallax ±0.6 units (full tier only). Full tier: pointer-drag orbits the camera around the current target, clamped to ±25° azimuth and ±10° polar, springing back to the scripted pose when the drag ends or the active stop changes; drag must not block page scroll (use pointer events on the canvas only, `touch-action: pan-y`).
- [ ] **Step 4: Verify:** Playwright `/world` 1440×900, wait 5s, screenshot → dusk sky + water visible behind overlay; scroll to bottom, screenshot → camera has moved. Console has 0 errors. Emulate `prefers-reduced-motion: reduce` → fallback branch rendered (image may 404 until Task 9; alt text present).
- [ ] **Step 5:** Commit `feat(world): canvas, tiers, sky, sea, camera rig`.

### Task 6: Mountain, wordmark, hub and light-lines

**Files:**
- Create: `scene/mountain.tsx`, `scene/wordmark.tsx`, `scene/hub-and-lines.tsx`
- Modify: `components/world/world-canvas.tsx`

**Interfaces:**
- Consumes: `landmarkPosition` (Task 2), `PALETTE`.
- Produces: `<Mountain />` (static), `<Wordmark />`, `<HubAndLines count activeRef />` where `activeRef: MutableRefObject<number>` = active project index or −1.

- [ ] **Step 1:** Mountain: plane 220×120 segments, displaced by layered noise (simplex via `three/examples/jsm/math/SimplexNoise`) shaped as one broad stratovolcano with a summit near `[0, 38, -90]` and gentle secondary ridges; charcoal with warm rim light from the sun side; seeded so it's deterministic.
- [ ] **Step 2:** Wordmark: drei `<Text>` "FADIDEV", bold display font (self-host one `.woff` in `public/world/fonts/`), at `[0, 3, -8]`, warm off-white, emissive; reflection via a mirrored low-opacity copy below the waterline (no reflector pass in lite).
- [ ] **Step 3:** Hub: small glowing studio structure at origin. Lines: one `QuadraticBezierLine` per landmark in `#6366F1`, dashed animation; active line brightens.
- [ ] **Step 4: Verify:** Playwright screenshot at progress 0 shows mountain silhouette, FADIDEV on water, hub + 4 lines. FPS check in Playwright: `browser_evaluate` sampling `requestAnimationFrame` for 2s → ≥ 50 fps on full tier on dev machine.
- [ ] **Step 5:** Commit `feat(world): mountain, wordmark, hub and light-lines`.

### Task 7: Project landmarks

**Files:**
- Create: `scene/landmarks/{zigex,camland,globaltrack,roxy,beacon}.tsx`, `scene/landmarks/index.ts`, `scene/landmarks/index.test.ts`
- Modify: `components/world/world-canvas.tsx`

**Interfaces:**
- Consumes: `landmarkPosition`, `activeRef`, tier.
- Produces: `landmarkFor(slug: string): ComponentType<LandmarkProps>`; `type LandmarkProps = { active: boolean; tier: Tier; onSelect: () => void }`.

- [ ] **Step 1: Failing test:** `landmarkFor('zigex')`, `'camland'`, `'logistics-tracking'`, `'pet-rental'` return the four specific components; `landmarkFor('unknown')` returns `Beacon`.
- [ ] **Step 2:** FAIL → implement map → PASS.
- [ ] **Step 3:** Build each (procedural):
  - Zigex — ~60 floating nodes (15 lite); when active, pairs animate together and links draw between matched pairs.
  - CamLand — stepped terraced plot rising from the water, parcel outlines as indigo edge lines; active lights parcels in sequence.
  - GlobalTrack (`logistics-tracking`) — arc route over water with 4 waypoint buoys and a moving package marker along a `CatmullRomCurve3`; active speeds it up and lights waypoints.
  - Roxy Puppy Club (`pet-rental`) — small shore kiosk with warm lantern glow and awning; active pulses the lantern.
  - Beacon — simple lit buoy.
  Hover → cursor pointer + scale 1.05; click → `onSelect` → `lenis.scrollTo('#'+slug)`.
- [ ] **Step 4: Verify:** Playwright: scroll to each project section, screenshot; the matching landmark is framed centre-ish and highlighted; overlay card readable (contrast: card has `bg-black/50 backdrop-blur`).
- [ ] **Step 5:** Commit `feat(world): project landmarks`.

### Task 8: Polish — loader, postprocessing, perf budget

**Files:**
- Create: `components/world/loader.tsx`
- Modify: `components/world/world-canvas.tsx`, `components/world/world-page.tsx`

- [ ] **Step 1:** Loader: drei `useProgress` → "Loading the bay NN%" line bottom-left, fades out; never blocks overlay text (overlay renders under it at full opacity).
- [ ] **Step 2:** Full tier only: `EffectComposer` with `Bloom` (luminanceThreshold 0.6, intensity 0.8) and `Vignette` (darkness 0.5). Keep only if FPS check (Task 6 Step 4 method) stays ≥ 50.
- [ ] **Step 3:** Lite tier verification: Playwright at 390×844 with `hasTouch`/coarse pointer emulation → scene renders, no bloom, scrolling moves camera, no horizontal overflow.
- [ ] **Step 4:** Budget: `npm run build`; sum the `/world` route's client chunks from `.next` build output → ≤ 3 MB. Lighthouse-ish check not required.
- [ ] **Step 5:** Commit `feat(world): loader, bloom, perf tiers`.

### Task 9: Static fallback image

**Files:**
- Create: `public/world/fallback.jpg`

- [ ] **Step 1:** Playwright at 1600×1000 on `/world`, progress 0, overlay hidden via `browser_evaluate` (set `[data-world-overlay]` and sections to `visibility:hidden`), wait 6s, screenshot as JPEG quality 80 → save to `public/world/fallback.jpg` (≤ 300 KB).
- [ ] **Step 2: Verify:** emulate reduced motion → `/world` shows the image behind content, no `<canvas>`.
- [ ] **Step 3:** Commit `feat(world): static fallback image`.

### Task 10: Swap onto `/` and clean up — **only after Abdul has reviewed `/world`**

**Files:**
- Modify: `app/page.tsx` (render the world page), `components/site-chrome.tsx` (`WORLD_ROUTES = ['/', '/world']`), `app/sitemap.ts` if it lists `/world` (it must not)
- Delete: `app/world/` (or redirect `/world` → `/` in `next.config.ts`), and now-unused components: `bento-hero`, `bento-projects`, `bento-process`, `bento-footer`, `bento-blog`, `skills-grid`, `testimonials-section` — delete only those `grep -r` shows unimported.

- [ ] **Step 1:** Swap; `npm test && npm run lint && npm run build` pass.
- [ ] **Step 2: Verify:** `curl -s localhost:3000/ | grep -c "Available for roles &amp; freelance"` ≥1; `/blog`, `/projects`, `/projects/zigex`, `/resume` still render with aurora; OG image route still works (`/opengraph-image` 200).
- [ ] **Step 3:** Commit `feat: 3D world homepage replaces bento homepage`.

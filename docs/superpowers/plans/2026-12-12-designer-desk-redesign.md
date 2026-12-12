# Designer's Desk Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild every page of Abdul's portfolio as one "designer's desk" design system, with a 3D lanyard ID badge carrying his photo as the homepage hero.

**Architecture:** Shared desk primitives (surface, card, label tape, buttons, pill nav, footer) under `components/desk/`, used by every route. Content lives in typed modules (`lib/profile.ts`, existing `lib/projects.ts`, `lib/blog.ts`), all server-rendered. Only the badge uses WebGL: a `next/dynamic` (`ssr:false`) R3F + Rapier scene chosen by capability tier, with a 2D CSS badge for the `static` tier and for failures.

**Tech Stack:** Next.js 16.1.1, React 19.2.3, Tailwind 4, framer-motion 12, Lenis, three 0.187, @react-three/fiber 9, @react-three/drei 10, **@react-three/rapier 2 (new)**, Vitest 5 + Testing Library (jsdom).

**Spec:** `docs/superpowers/specs/2026-12-12-designer-desk-redesign-design.md`

## Global Constraints

- Pitch, verbatim: `Abdul Fadiga — UI/UX-focused full-stack developer. Available for roles & freelance.`
- Badge text: name `Abdul Fadiga`, role `UI/UX Engineer & Full-Stack Developer`, studio `FadidevStudio`; back: `Available for roles & freelance`, email `fadidevstudio@gmail.com`, location `Bamenda, Cameroon`.
- Portrait assets (already produced and approved): `public/badge/portrait.jpg` (800×1000, on backdrop) and `public/badge/portrait-cutout.png` (transparent). Natural colour, never a duotone.
- Palette (CSS vars in `app/globals.css`): `--desk #111113`, `--card #1a1a1e`, `--hairline rgba(255,255,255,0.08)`, `--ink #f2efe9`, `--muted #a1a1aa`, `--accent #6366F1`, `--signal #F4A259`.
- Fonts via `next/font/google`: Inter (body), Inter Tight 700 (display, `--font-display`), JetBrains Mono (`--font-mono`, label tape and widget data).
- Motion: ease `cubic-bezier(0.16, 1, 0.3, 1)`, entrances 500–800 ms, hover tilt max 8°; all motion off under `prefers-reduced-motion`.
- Nav: Work → `/projects`, About → `/#about`, Blog → `/blog`, Resume → `/resume`, Contact → `/#contact`, plus ⌘K (opens existing `CommandCenter`). No `/about` route.
- Phones (portrait): pitch + Hire me first, badge below, no drag, `touch-action: pan-y` on the badge area.
- three.js must never be in the first load of any page (enforced by `scripts/check-bundle.mjs`).
- Do not change: content data, contact API, RSS, sitemap, OG images, JSON-LD, metadata.
- Remove site-wide: aurora background, noise overlay, `CustomCursor`, `MobileFAB`, the `/world` route and its scene.
- Dark only. Every commit ends with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- Review checkpoints with Abdul: after Task 8 (homepage) and after Task 11 (other pages). Nothing merges to `main` until Abdul has reviewed the whole site locally.

## Review Focus

1. **Scrolling a phone with a thumb on the badge** — the page must scroll, not get stuck. Pinned in Task 6 (`touch-action: pan-y`, no drag on `lite`).
2. **Clicking Contact or About from `/blog` or `/projects/x`** — must land on the homepage at that section, not do nothing. Pinned in Task 3 (`navHref` returns `/#contact` off-home).
3. **WebGL lost, or the portrait texture fails to load** — the 2D badge must show; never a blank hero or a stuck loader. Pinned in Task 6 (error boundary + `onError` test).
4. **A project with no live link or no screenshots** (e.g. CamLand, In Progress) — no dead "Live site" button, no empty gallery. Pinned in Tasks 8 and 9.
5. **Printing the résumé** — prints a plain white sheet, no desk, nav or footer. Pinned in Task 11 (`print:hidden` on chrome).

---

## File Structure

```
lib/tier.ts                       moved from lib/world/tier.ts (unchanged API)
lib/profile.ts                    PITCH, BADGE, BIO, EXPERIENCE, SKILLS, TESTIMONIALS, CONTACT, SOCIALS
lib/nav.ts                        NAV_ITEMS, navHref(), activeNavId()
lib/time.ts                       bamendaTime(), isDaytime()
lib/motion.ts                     EASE, tiltFromPointer()
components/desk/desk-surface.tsx  fixed background: dot grid + grain
components/desk/desk-card.tsx     raised card, optional tilt (client)
components/desk/label-tape.tsx    mono caption chip
components/desk/desk-button.tsx   primary/ghost buttons (link-based)
components/desk/site-nav.tsx      floating pill nav (client)
components/desk/site-footer.tsx   shared footer
components/desk/page-transition.tsx  route fade/slide (client)
components/badge/badge-card.tsx   2D badge, front/back, flip (client)
components/badge/badge-hero.tsx   tier switch + dynamic import + error boundary (client)
components/badge/badge-scene.tsx  R3F + Rapier lanyard (client, lazy only)
components/home/hero.tsx, widgets.tsx, work.tsx, about.tsx, testimonials.tsx, contact.tsx
components/projects/project-card.tsx, dossier.tsx, screenshot-fan.tsx
components/blog/post-card.tsx
scripts/check-bundle.mjs          replaces check-world-bundle.mjs; checks /, /projects, /blog, /resume
```

Tests sit beside their module as `*.test.ts(x)` (existing Vitest config picks them up).

---

### Task 1: Clear the old world and set up the branch

**Files:**
- Delete: `app/world/`, `components/world/`, `lib/world/` (except tier), `public/world/`, `scripts/check-world-bundle.mjs`, `docs/superpowers/plans/2026-12-11-3d-world-homepage.md` stays (history)
- Move: `lib/world/tier.ts` → `lib/tier.ts`, `lib/world/tier.test.ts` → `lib/tier.test.ts`
- Create: `scripts/check-bundle.mjs`
- Modify: `package.json` (script `check:bundle`, remove `check:world-bundle`; add `@react-three/rapier@^2`; remove `@react-three/postprocessing`)
- Modify: `components/site-chrome.tsx` (drop `WORLD_ROUTES`)

**Interfaces:**
- Produces: `lib/tier.ts` exporting `Tier`, `Caps`, `pickTier(caps: Caps): Tier`, `detectCaps(): Caps` (same as before); `npm run check:bundle`.

- [ ] **Step 1:** `git branch -m feat/3d-world feat/designer-desk`; commit the spec and `public/badge/*` first (`docs: designer desk spec + approved portrait`).
- [ ] **Step 2:** `git mv` tier + test to `lib/`, fix the import in the test, delete the rest listed above.
- [ ] **Step 3:** Write `scripts/check-bundle.mjs`: for each of `index`, `projects`, `blog`, `resume`, read `.next/server/app/<name>.html`, collect `/_next/static/chunks/*.js`, fail if any contains `WebGLRenderer`; print `OK: <route> <n> eager chunks` per route. Fail loudly if an HTML file is missing.
- [ ] **Step 4:** `npm i @react-three/rapier@^2 && npm rm @react-three/postprocessing`.
- [ ] **Step 5:** Verify: `npm test` (tier tests pass from new path), `npx tsc --noEmit` clean, `npm run build && npm run check:bundle` → 4 OK lines.
- [ ] **Step 6:** Commit `chore: remove 3D world, move tier, add bundle check`.

### Task 2: Design tokens, desk surface and global chrome

**Files:**
- Modify: `app/globals.css` (add palette vars + `@theme` mappings `--color-desk`, `--color-card`, `--color-ink`, `--color-muted`, `--color-accent`, `--color-signal`, `--font-display`, `--font-mono`; delete `.aurora-bg`, `.aurora-mesh`, `.noise-overlay` rules)
- Modify: `app/layout.tsx` (add Inter Tight + JetBrains Mono `next/font` variables on `<body>`; remove `CustomCursor`; body bg `bg-desk text-ink`)
- Modify: `components/site-chrome.tsx` (render `<DeskSurface/>`, `<CommandCenter/>`, children; no aurora/noise/FAB)
- Create: `components/desk/desk-surface.tsx`, `lib/motion.ts`
- Delete: `components/custom-cursor.tsx`, `components/mobile-fab.tsx`, `lib/haptics.ts` (only if `grep -r haptics` finds no other importer)
- Test: `components/site-chrome.test.tsx`, `lib/motion.test.ts`

**Interfaces:**
- Produces: `EASE = [0.16, 1, 0.3, 1] as const`; `tiltFromPointer(px: number, py: number, rect: {left:number;top:number;width:number;height:number}, max = 8, reduced = false): { rotateX: number; rotateY: number }`; `<DeskSurface/>` (aria-hidden, `fixed inset-0 -z-10`).

- [ ] **Step 1: Failing tests**
```ts
// lib/motion.test.ts
const rect = { left: 0, top: 0, width: 200, height: 100 };
expect(tiltFromPointer(100, 50, rect)).toEqual({ rotateX: 0, rotateY: 0 });   // centre
expect(tiltFromPointer(200, 50, rect).rotateY).toBe(8);                         // right edge
expect(tiltFromPointer(100, 0, rect).rotateX).toBe(8);                          // top edge tilts back
expect(tiltFromPointer(200, 0, rect, 8, true)).toEqual({ rotateX: 0, rotateY: 0 }); // reduced motion
expect(Math.abs(tiltFromPointer(9999, -9999, rect).rotateY)).toBeLessThanOrEqual(8); // clamped
```
```tsx
// components/site-chrome.test.tsx  (mock next/navigation usePathname → '/')
it('renders the desk surface and no aurora, noise or FAB', ...)
  // container.querySelector('.aurora-bg') === null, '.noise-overlay' === null,
  // getByTestId('desk-surface') present
```
- [ ] **Step 2:** Run `npx vitest run lib/motion.test.ts components/site-chrome.test.tsx` → FAIL (module missing).
- [ ] **Step 3:** Implement. Surface: radial dot grid (`radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)` at 24px) + an SVG-noise data-URI at ~4% opacity.
- [ ] **Step 4:** Tests pass; `npm run build` passes; open `/blog` in the browser: desk background, no cursor follower, no FAB.
- [ ] **Step 5:** Commit `feat(desk): tokens, fonts, desk surface; drop aurora, cursor, FAB`.

### Task 3: Shared primitives, pill nav and footer

**Files:**
- Create: `components/desk/desk-card.tsx`, `label-tape.tsx`, `desk-button.tsx`, `site-nav.tsx`, `site-footer.tsx`, `lib/nav.ts`
- Modify: `components/site-chrome.tsx` (render `<SiteNav/>` above children, `<SiteFooter/>` below)
- Modify: `components/command-center.tsx` (export `openCommandCenter()` via a window `CustomEvent('command-center:open')` listener, so the nav button can open it)
- Test: `lib/nav.test.ts`, `components/desk/site-nav.test.tsx`

**Interfaces:**
- Produces:
  - `type NavId = 'work' | 'about' | 'blog' | 'resume' | 'contact'`
  - `NAV_ITEMS: { id: NavId; label: string; href: string }[]` in order Work, About, Blog, Resume, Contact with hrefs `/projects`, `/#about`, `/blog`, `/resume`, `/#contact`
  - `navHref(item, pathname: string): string` → on `/` anchors become `#about` / `#contact`; elsewhere unchanged
  - `activeNavId(pathname: string, homeSection: string | null): NavId | null` → `/projects*`→work, `/blog*`→blog, `/resume`→resume, `/` → `homeSection` if it is `about`|`contact`, else null
  - `<DeskCard tilt?: boolean className? as?: 'div'|'article'|'li'>` (tilt uses `tiltFromPointer`, framer `useReducedMotion`)
  - `<LabelTape>{text}</LabelTape>` (mono, uppercase, 11px, tracking 0.2em)
  - `<DeskButton href variant: 'primary'|'ghost'>` (primary = accent pill)
  - `<SiteNav/>`, `<SiteFooter/>`

- [ ] **Step 1: Failing tests**
```ts
expect(navHref(NAV_ITEMS[4], '/blog/x')).toBe('/#contact');
expect(navHref(NAV_ITEMS[4], '/')).toBe('#contact');
expect(navHref(NAV_ITEMS[0], '/')).toBe('/projects');
expect(activeNavId('/projects/zigex', null)).toBe('work');
expect(activeNavId('/blog', null)).toBe('blog');
expect(activeNavId('/', 'contact')).toBe('contact');
expect(activeNavId('/', 'work')).toBe(null);
```
```tsx
// site-nav.test.tsx (mock usePathname)
// on '/blog': link "Blog" has aria-current="page"; link "Contact" href '/#contact'
// home link has accessible name "Abdul Fadiga — home" and contains img alt ""
// button "Open command menu" dispatches 'command-center:open'
// at 390px all five links are present (no `hidden` class on any nav link)
```
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement. Nav: fixed top, centred pill (`rounded-full border-hairline bg-card/80 backdrop-blur`), 28px round portrait thumbnail (`/badge/portrait.jpg`, `object-position: 50% 25%`) as home link on the left, links in the middle (scrollable row on phones), ⌘K button. On `/`, section highlight comes from an `IntersectionObserver` on `#about` and `#contact`. Anchor clicks on `/` use Lenis `scrollTo` when available. Footer: links (Projects, Blog, Resume, GitHub, LinkedIn), email, `© {year} Abdul Fadiga`; reuse the link set and URLs from the existing `components/bento-footer.tsx` verbatim. Both get `print:hidden`.
- [ ] **Step 4:** Tests pass; `npm test` all green.
- [ ] **Step 5:** Commit `feat(desk): primitives, pill nav, footer`.

### Task 4: Profile content module

**Files:**
- Create: `lib/profile.ts`, `lib/profile.test.ts`, `lib/time.ts`, `lib/time.test.ts`

**Interfaces:**
- Produces:
  - `PITCH: string` (verbatim, Global Constraints)
  - `BADGE: { name; role; studio; availability; email; location }` (values from Global Constraints)
  - `BIO: string` — moved verbatim from the bio paragraph in `components/bento-hero.tsx`
  - `EXPERIENCE: { role: string; org: string; period: string; summary: string }[]` — moved from `components/resume-client.tsx` (role, org, period, first bullet as summary)
  - `SKILLS: string[]` — names from `SKILLS` in `components/skills-grid.tsx`
  - `TESTIMONIALS: { name; role; comment; initials }[]` — the three in `components/testimonials-section.tsx`, verbatim
  - `CONTACT = { email: 'fadidevstudio@gmail.com' }`, `SOCIALS: { label; href }[]` — GitHub `https://github.com/fadigatardzenyuy`, LinkedIn `https://www.linkedin.com/in/abdul-fadiga-775a5a284/`
  - `bamendaTime(d: Date): string` → `HH:mm` in `Africa/Douala`; `isDaytime(d: Date): boolean` → 06:00 ≤ local < 18:00

- [ ] **Step 1: Failing tests**
```ts
expect(PITCH).toBe('Abdul Fadiga — UI/UX-focused full-stack developer. Available for roles & freelance.');
expect(TESTIMONIALS.map(t => t.name)).toEqual(['Vivian Tangem', 'Nkeng Stephane', 'Bongfen Eric']);
expect(BADGE.role).toBe('UI/UX Engineer & Full-Stack Developer');
expect(EXPERIENCE.length).toBeGreaterThan(0);
expect(bamendaTime(new Date('2026-12-12T21:30:00Z'))).toBe('22:30');
expect(isDaytime(new Date('2026-12-12T11:00:00Z'))).toBe(true);
expect(isDaytime(new Date('2026-12-12T19:00:00Z'))).toBe(false);
```
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implement (`Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Douala', hour: '2-digit', minute: '2-digit', hour12: false })`). **Step 4:** PASS.
- [ ] **Step 5:** Commit `feat(content): profile module`.

### Task 5: 2D badge card

**Files:**
- Create: `components/badge/badge-card.tsx`, `components/badge/badge-card.test.tsx`

**Interfaces:**
- Consumes: `BADGE` (Task 4), `LabelTape` (Task 3).
- Produces: `<BadgeCard flipped?: boolean onFlip?: () => void className? />` — front: `next/image` `/badge/portrait.jpg` alt `Abdul Fadiga`, name, role, studio, decorative barcode (`aria-hidden`); back: availability, email (mailto link), location. Card is a `button`-wrapped flip (`aria-pressed={flipped}`, label "Flip badge"), CSS 3D `rotateY(180deg)`, `backface-visibility: hidden`. Also used as the `static` tier, the error fallback, and (scaled) the résumé corner badge.

- [ ] **Step 1: Failing test** — renders img alt `Abdul Fadiga`, text `UI/UX Engineer & Full-Stack Developer`, `FadidevStudio`; clicking "Flip badge" calls `onFlip`; back face contains link `mailto:fadidevstudio@gmail.com` and text `Bamenda, Cameroon`; front face has `aria-hidden="true"` when `flipped`.
- [ ] **Step 2:** FAIL. **Step 3:** Implement; ID-card proportions 54×86 (CR80 portrait), hole + clip at top, portrait fills top 62%. **Step 4:** PASS.
- [ ] **Step 5:** Commit `feat(badge): 2D badge card`.

### Task 6: 3D lanyard badge

**Files:**
- Create: `components/badge/badge-hero.tsx`, `components/badge/badge-scene.tsx`, `components/badge/badge-hero.test.tsx`

**Interfaces:**
- Consumes: `pickTier`, `detectCaps` (Task 1), `BadgeCard` (Task 5).
- Produces: `<BadgeHero className? />` — the only component pages import. Internals: `BadgeErrorBoundary`; `BadgeScene` loaded with `dynamic(() => import('./badge-scene'), { ssr: false })`; props `{ tier: 'full' | 'lite'; onReady: () => void; onError: () => void }`.

Behaviour:
- Tier via `useSyncExternalStore` (server snapshot `null` → render a same-size placeholder to avoid layout shift).
- `static` → `<BadgeCard/>` with gentle CSS tilt off.
- `full` → Rapier: fixed anchor at the top, 3 rope joints (`useRopeJoint`), spherical joint to the card; card is a rounded box with the portrait texture (`/badge/portrait-cutout.png` over a `#1a1a1e` card face, text via drei `Text` loading `public/badge/fonts/InterTight-Bold.ttf`, since WebGL can't use `next/font`), lanyard strap as a `MeshLine`-style tube along a Catmull-Rom curve through the joints; pointer drag (`onPointerDown` → kinematic, release → dynamic), flicks spin it so the back shows.
- `lite` → same scene, no drag: idle sway + tap toggles a 180° flip.
- Wrapper always has `style={{ touchAction: 'pan-y' }}`; canvas `eventPrefix="client"`, DPR `[1, 2]` full / `[1, 1.5]` lite.
- Texture or context failure → `onError` → `<BadgeCard/>`; `webglcontextlost` listener does the same.
- Fonts: download Inter Tight Bold TTF (OFL) to `public/badge/fonts/`.

- [ ] **Step 1: Failing tests** (mock `@/lib/tier` and the dynamic scene):
  - static tier renders `BadgeCard` (img alt `Abdul Fadiga`) and no `canvas`
  - wrapper has `touch-action: pan-y`
  - when the scene calls `onError`, `BadgeCard` replaces it
  - an error thrown inside the scene is caught and shows `BadgeCard`
- [ ] **Step 2:** FAIL. **Step 3:** Implement. **Step 4:** PASS.
- [ ] **Step 5:** Visual check on a scratch route `app/badge-test/page.tsx` (delete before commit): 1440×900 full tier — badge swings in, drag + flick works, back face readable; 390×844 touch — page scrolls with a finger on the badge, tap flips; reduced motion → 2D card. Measure fps with `requestAnimationFrame` sampling ≥ 55 on full tier.
- [ ] **Step 6:** `npm run build && npm run check:bundle` → all OK. Commit `feat(badge): 3D lanyard badge with tiers and fallback`.

### Task 7: Homepage hero and desk widgets

**Files:**
- Create: `components/home/hero.tsx`, `components/home/widgets.tsx`, `components/home/hero.test.tsx`, `components/home/widgets.test.tsx`

**Interfaces:**
- Consumes: `PITCH`, `SKILLS`, `bamendaTime`, `isDaytime` (Task 4); `BadgeHero` (Task 6); `DeskCard`, `LabelTape`, `DeskButton` (Task 3); `BlogPost` from `lib/blog.ts`; `PROJECTS`.
- Produces: `<Hero />` (server), `<Widgets latestPost?: BlogPost />` (client parts only where live).

Layout: desktop two columns — left: `LabelTape` "FadidevStudio — portfolio 2026", `h1` = PITCH (display font, 56–72px), buttons **Hire me** (`#contact`, primary) and **See my work** (`#work`, ghost); right: `BadgeHero` (min-h 640px). Phones: single column, pitch + buttons first, badge below (h 520px). Widgets row below hero: Bamenda clock (updates every 30 s, sun/moon dot), "Open to work" (pulsing `--signal` dot), latest post card (`/blog/[slug]`, title + read time), "Currently building" = first project with `status === 'In Progress'` (title → `/projects/[slug]`; widget omitted if none), stack chips (`SKILLS`).

- [ ] **Step 1: Failing tests**
  - Hero: `h1` text equals PITCH; link "Hire me" href `#contact`; link "See my work" href `#work`; in DOM order the h1 precedes the badge container (`data-testid="badge-slot"`).
  - Widgets: with `vi.setSystemTime(new Date('2026-12-12T21:30:00Z'))` shows `22:30`; latest post title links to `/blog/<slug>`; "Currently building" links to `/projects/camland`; with no post, the post widget is absent.
- [ ] **Step 2:** FAIL. **Step 3:** Implement. **Step 4:** PASS.
- [ ] **Step 5:** Commit `feat(home): hero and desk widgets`.

### Task 8: Homepage sections, assembly and cleanup — **checkpoint with Abdul**

**Files:**
- Create: `components/home/work.tsx`, `about.tsx`, `testimonials.tsx`, `contact.tsx`, `components/projects/project-card.tsx`, tests beside them
- Modify: `app/page.tsx` (Hero, Widgets, Work, About, Testimonials, Contact; `latestPost = getAllPosts()[0]`)
- Delete (after `grep` shows no importer): `bento-hero`, `bento-projects`, `bento-process`, `bento-footer`, `bento-blog`, `skills-grid`, `skills-section`, `testimonials-section`, `tech-stack-card`, `header-presence`, `presence-card`, `magnetic`, `hero-section`, `about-section`, `experience-section`, `leadership-section`, `philosophy-section`, `process-section`, `project-section`, `work-section`, `contact-section` in `components/`

**Interfaces:**
- Consumes: `Project` / `PROJECTS`, `BIO`, `EXPERIENCE`, `TESTIMONIALS`, `CONTACT`, `SOCIALS`, existing `ContactForm` (`components/contact-form.tsx`, unchanged).
- Produces: `<ProjectCard project: Project index: number />` (used again in Task 9): cover `next/image`, `LabelTape` `N°0{index+1} · {category} · {year}`, title (`h3`), tagline, stack chips, status, **View case study** → `/projects/[slug]`, **Live site** only when `project.href`. Tilts on hover (`DeskCard tilt`).

Sections: `#work` (`h2` "Selected work", cards rise/fan in with framer `whileInView`, alternating ±2° rest rotation, off under reduced motion); `#about` (`h2` "About", BIO + EXPERIENCE timeline); testimonials as pinned notes (`figure`/`blockquote`/`figcaption`, initials avatar, slight rotation, a pin dot); `#contact` (`h2` "Let's work together", `ContactForm` on a card, mailto, socials).

- [ ] **Step 1: Failing tests**
  - page sections exist with ids `work`, `about`, `contact`
  - one `ProjectCard` per project; each links to `/projects/<slug>`
  - `ProjectCard` for a project without `href` has no "Live site" link; with `href` it has one (target `_blank`, `rel` includes `noopener`)
  - testimonials render all three names and quotes in `blockquote`
  - contact contains the form and `mailto:fadidevstudio@gmail.com`
- [ ] **Step 2:** FAIL. **Step 3:** Implement and delete old components. **Step 4:** PASS; `npm run lint`, `npx tsc --noEmit`, `npm run build`, `npm run check:bundle` all clean.
- [ ] **Step 5:** Browser check at 1440×900 and 390×844: screenshots of hero, widgets, work, about, testimonials, contact; no horizontal overflow; Hire me scrolls to contact; nav highlights About/Contact while scrolling.
- [ ] **Step 6:** Commit `feat(home): designer desk homepage`.
- [ ] **Step 7: CHECKPOINT** — stop and ask Abdul to review the homepage at `http://localhost:3000/` on his own dev server. Apply requested changes before Task 9.

### Task 9: Projects index and case-study dossier

**Files:**
- Modify: `app/projects/page.tsx`, `app/projects/[slug]/page.tsx` (keep `generateMetadata`, `generateStaticParams`, JSON-LD as they are)
- Create: `components/projects/dossier.tsx`, `components/projects/screenshot-fan.tsx`, tests beside them

**Interfaces:**
- Consumes: `ProjectCard` (Task 8), `Project`, `getProjectBySlug`, `getAllProjects`.
- Produces: `<ScreenshotFan images: string[] title: string />` (client; fanned stack, click opens a lightbox `dialog` with Esc/close button and arrow keys; returns null for an empty array); `<Dossier project: Project next: Project />`.

Index: header (`LabelTape` "Work", `h1` "Projects", one-line intro kept from current page) + grid of `ProjectCard`. Case study: header card (title `h1`, tagline, client, year, status, stack, Live site / GitHub links when present) beside `ScreenshotFan` (`screenshots ?? [coverImage]`); cards for Problem, Approach, Outcome, Key capabilities, Technical highlights (each only when present); "Next project" card → next in `PROJECTS` order, wrapping to the first.

- [ ] **Step 1: Failing tests** — dossier renders `h1` = title and an `h2` per present section; omits "Key capabilities" when the field is absent; next card links to the following project and wraps from last to first; `ScreenshotFan([])` renders nothing; clicking a screenshot opens a dialog that closes on Escape.
- [ ] **Step 2:** FAIL. **Step 3:** Implement. **Step 4:** PASS; build.
- [ ] **Step 5:** Commit `feat(projects): desk index and dossier case studies`.

### Task 10: Blog index and article

**Files:**
- Modify: `app/blog/page.tsx`, `app/blog/[slug]/page.tsx` (keep metadata, JSON-LD, markdown pipeline, `ReadingProgress`, `TableOfContents`)
- Create: `components/blog/post-card.tsx`, test beside it
- Delete: `components/blog-card.tsx`, `components/blog-list.tsx` if no longer imported

**Interfaces:**
- Consumes: `BlogPost`, `getAllPosts`, `getPostBySlug`, `DeskCard`, `LabelTape`.
- Produces: `<PostCard post: BlogPost />` — index card with a category tab, `h2` title linking to `/blog/[slug]`, excerpt, date, read time.

Article: centred paper column (`max-w-[68ch]`, `bg-card`, generous padding, existing prose styles), header (category tape, `h1`, date, read time, back link "All posts"); TOC as a sticky side card at ≥ lg, hidden below; no motion inside the article body; related posts at the end as `PostCard`s.

- [ ] **Step 1: Failing tests** — `PostCard` links to `/blog/<slug>` and shows read time; index renders one card per post (use `getAllPosts` with the real `content/posts`, 4 posts).
- [ ] **Step 2:** FAIL. **Step 3:** Implement. **Step 4:** PASS; build; open one article in the browser and confirm code blocks, headings, TOC links and the progress bar still work.
- [ ] **Step 5:** Commit `feat(blog): desk index and paper article`.

### Task 11: Résumé sheet — **checkpoint with Abdul**

**Files:**
- Modify: `components/resume-client.tsx` (wrap the existing content in a paper sheet on the desk; content unchanged), `app/globals.css` (print rules)
- Test: `components/resume-client.test.tsx`

**Interfaces:**
- Consumes: `BadgeCard` (Task 5) scaled to ~120px as a clipped corner badge (decorative: `aria-hidden`, not focusable), `SiteNav`/`SiteFooter` already `print:hidden`.

Screen: the existing white résumé as a sheet (`max-w-[820px]`, slight 0.4° rotation, paper shadow) on the desk, mini badge clipped top-right, "Save as PDF" button kept. Print: `@media print` → body background white, desk surface, nav, footer, badge and buttons hidden, sheet un-rotated with no shadow or padding offset.

- [ ] **Step 1: Failing test** — "Save as PDF" button calls `window.print`; corner badge wrapper has `print:hidden` and `aria-hidden="true"`; résumé `h1` "Abdul Fadiga" still present.
- [ ] **Step 2:** FAIL. **Step 3:** Implement. **Step 4:** PASS; in the browser use `page.emulateMedia({ media: 'print' })` and screenshot: plain white sheet only.
- [ ] **Step 5:** Commit `feat(resume): paper sheet on the desk`.
- [ ] **Step 6: CHECKPOINT** — ask Abdul to review `/projects`, a case study, `/blog`, an article and `/resume`.

### Task 12: Page transitions and final verification

**Files:**
- Create: `components/desk/page-transition.tsx` (client; wraps children in `site-chrome.tsx`; framer `motion.div` keyed by pathname, fade + 12px rise, 500 ms, `EASE`; no animation when reduced motion)
- Test: `components/desk/page-transition.test.tsx`

- [ ] **Step 1: Failing test** — with `useReducedMotion` mocked true, the wrapper renders children with no `initial` animation style (opacity not 0).
- [ ] **Step 2:** FAIL. **Step 3:** Implement. **Step 4:** PASS.
- [ ] **Step 5: Whole-site verification** — `npm test`, `npm run lint`, `npx tsc --noEmit`, `npm run build`, `npm run check:bundle` all clean; browser pass at 1440×900 and 390×844 over `/`, `/projects`, `/projects/zigex`, `/projects/camland`, `/blog`, one article, `/resume`, a 404: no console errors, no horizontal overflow, keyboard tab order reaches nav, Hire me and the form; reduced-motion pass shows the 2D badge and no transitions; home fps ≥ 55 on full tier; first-load JS of `/` reported by the build.
- [ ] **Step 6:** Commit `feat(desk): page transitions`. Then final branch review and `superpowers:finishing-a-development-branch` (merge only with Abdul's go-ahead).

# "Designer's Desk" Site Redesign — Design

Date: 2026-12-12
Status: Draft, awaiting approval
Supersedes: `2026-12-11-3d-world-homepage-design.md` (the Mount Cameroon `/world` scene is dropped — see "What happens to /world")

## Intent and why

Abdul's verdict on the 3D world: "it's a portfolio, we need to see the person's face." The redesign
puts **Abdul's face first**, makes the site itself **proof of UI/UX craft**, keeps **good animation and
some 3D**, and applies **one consistent design system to every page**, not just the homepage.

Goals (unchanged from before, all three at once):
1. **Land clients** — who he is, what he does and how to hire him, in ~2 seconds.
2. **Get hired** — real projects and resume one click away; his face builds trust.
3. **Show off creative skill** — the badge physics and polished micro-interactions are the proof.

Abdul asked Claude to choose the direction and to make it cover all pages.

## Reference

Studied in-browser 2026-12-12: **carterogunsola.com** (Awwwards Site of the Day, 19 Nov 2026). Its About page
sets the owner's portrait on a tilted physical card surrounded by tactile UI objects in 3D perspective
(a turntable, a live status panel), on a dark textured surface with a floating pill nav. We take the
*pattern* — portrait on a physical object, a desk of real UI components, one consistent surface across
pages — not its objects, art or copy (no postage stamp, no turntable, no "TELEMETRY" panel).

## The concept

The whole site is **Abdul's studio desk**: a dark graphite surface (faint dot grid + fine grain) on
which every piece of content is a physical object — cards with real depth and shadow that tilt toward
the cursor, mono "label-tape" captions, and a 3D **lanyard ID badge** carrying his photo.

## Goals

### Homepage (`/`)
1. **Hero — the badge.** A 3D lanyard ID badge hangs from the top edge on the right half of the screen
   and swings into place on load. Visitors can grab, drag and flick it (rope physics); it settles back.
   - Front: Abdul's photo (head-and-shoulders crop, duotone treatment), name "Abdul Fadiga",
     role "UI/UX Engineer & Full-Stack Developer", "FadidevStudio", a small decorative barcode.
   - Back (seen when it spins): "Available for roles & freelance", email, location "Bamenda, Cameroon".
   - Left half (HTML, server-rendered): the pitch, verbatim —
     **"Abdul Fadiga — UI/UX-focused full-stack developer. Available for roles & freelance."** —
     plus **Hire me** (→ `#contact`) and **See my work** (→ `#work`).
2. **Desk widgets** — a row of small live UI cards that prove UI craft:
   - Local time in Bamenda (WAT, live clock) with a day/night dot.
   - Availability status ("Open to work" with a pulsing dot).
   - Latest blog post card (title + read time → `/blog/[slug]`).
   - "Currently building" → CamLand (In Progress), with link.
   - Stack chips (from the skills already on the site).
3. **Selected work (`#work`)** — each project from `lib/projects.ts` is a large tilted card with its cover
   screenshot, title, tagline, stack, status, **View case study** and **Live site**. On scroll the cards
   rise and fan in (CSS 3D + framer-motion), and tilt toward the cursor on hover.
4. **About snapshot** — short bio + experience timeline (from the existing resume/experience content).
5. **Testimonials** — existing testimonials restyled as pinned notes on the desk.
6. **Contact (`#contact`)** — existing contact form on a card, email, socials; then the shared footer.

### Every page shares
- **Desk surface** background, **floating pill nav** (Work, About, Blog, Resume, Contact, ⌘K) with
  the active page highlighted, a small badge thumbnail of Abdul's face as the home link, and the
  **shared footer** (links, socials, © line).
- Same type scale, card component, label-tape captions, button styles and motion rules.
- Page transitions: a short fade/slide between routes.

### `/projects` and `/projects/[slug]`
- Index: grid of the same tilted project cards.
- Case study as a **dossier**: header card (title, tagline, client, year, status, stack, links) beside a
  fanned stack of the project's screenshots (click to enlarge); Problem / Approach / Outcome /
  Key capabilities / Technical highlights as stacked cards; next-project card at the end.

### `/blog` and `/blog/[slug]`
- Index: posts as index cards (category tab, title, excerpt, date, read time).
- Article: **reading comes first** — a calm, wide-margin paper column with the existing typography,
  syntax highlighting, reading-progress bar and table of contents (as a side card on desktop).
  Desk styling only in the margins and header; no motion inside the text.

### `/resume`
- The résumé as a **sheet of paper** on the desk with a mini badge clipped to its corner; same content
  as today; **Download PDF / Print** keeps working (print stylesheet = plain sheet, no desk).

## Non-goals
- No CMS, sound, light mode or i18n in this redesign (site is dark-only, as today).
- No changes to content data, the contact API, RSS, sitemap, OG images or JSON-LD (only visual).

## Anti-goals (failure even if it "works")
- Face looks bad: awkward crop, restaurant background showing, or a filter that makes him look uncanny.
- The badge blocks the pitch or the Hire me button, or fights page scroll on touch.
- Reading a blog post is harder than today.
- Feels like a copy of carterogunsola.com.
- Janky (< ~50 fps on a mid-range laptop) or the homepage's first load pulls in three.js for visitors
  who never see the 3D badge.

## Constraints
- Same stack: Next.js 16, React 19, Tailwind 4, framer-motion, Lenis, Vercel.
- Only the badge uses WebGL: `three` + `@react-three/fiber` + `@react-three/drei` (already installed)
  + `@react-three/rapier` for the rope physics. Everything else is CSS 3D + framer-motion.
- The photo stays on Abdul's machine/site: **no upload to external services** for background removal.
- Keep all text content server-rendered (SEO already built) and accessible (real headings, keyboard,
  reduced motion).

## Approaches considered
1. **Designer's desk with 3D ID badge (CHOSEN, Claude's pick at Abdul's request)** — face first,
   UI/UX-flavoured, one physics "wow"; extends naturally to every page as a design system.
2. Full-bleed portrait with liquid WebGL distortion + kinetic type — biggest face, least UI/UX
   flavour, little 3D, harder to extend to blog/resume.
3. Keep the Mount Cameroon world and add the portrait — face stays small; doesn't fix the problem.

## Decided how (Claude's calls, stated to Abdul)
- **Photo treatment (no external service):** a crop plus colour filter cannot hide the restaurant
  (TV behind his head, chairs at his shoulders), and a duotone risks flattening facial detail. So the
  photo is a **cut-out on a plain studio backdrop, in natural colour** with a light warm grade, never
  a duotone. The cut-out comes from either a plain-background photo Abdul supplies, or a background
  removal model run **locally** on his machine (result committed as `public/badge/portrait.png`).
  **Checkpoint:** Abdul approves the treated portrait before the badge, nav thumbnail, résumé badge
  and 2D fallback are built on it.
- **Fallback tiers** (reuse `lib/world/tier.ts`): `full` = badge with physics + subtle lighting;
  `lite` (touch / ≤4 cores) = badge without drag physics (gentle idle sway, tap to flip); `static`
  (no WebGL / reduced motion) = a 2D CSS badge card with the same photo and text, tilted, no motion.
  Badge code is loaded with `next/dynamic` (`ssr:false`) so three.js is never in the first load
  (reuse `scripts/check-world-bundle.mjs` idea for `/`).
- **Palette:** desk `#111113`, raised card `#1a1a1e`, hairline `rgba(255,255,255,0.08)`, text `#f2efe9`,
  muted `#a1a1aa`, brand accent indigo `#6366F1` (kept from today), warm signal amber `#F4A259` for live
  dots/highlights.
- **Type:** Inter (body, already used), **Inter Tight** bold for display headings, **JetBrains Mono** for
  label-tape captions and widget data — all via `next/font`.
- **Global chrome changes:** remove aurora background, noise overlay, `CustomCursor` and `MobileFAB`
  site-wide (the desk surface and pill nav replace them; native cursor is better UX for a UI/UX
  portfolio). Keep `CommandCenter` (⌘K), opened from the nav.
- **Motion rules:** ease `cubic-bezier(0.16, 1, 0.3, 1)`, entrances 500–800 ms, hover tilt max 8°,
  everything off under `prefers-reduced-motion`.
- **What happens to `/world`:** the route, its scene components and the Mount Cameroon assets are
  removed. Reused: `lib/world/tier.ts` (moved to `lib/tier.ts`), Vitest setup, the bundle-check
  script pattern, the error-boundary/static-fallback pattern. The old bento homepage components are
  deleted once the new homepage replaces them.
- **Nav targets:** Work → `/projects`, About → `/#about`, Blog → `/blog`, Resume → `/resume`,
  Contact → `/#contact`. No new `/about` route. Active state follows the route; on the homepage
  About and Contact highlight by scroll position. Anchor links from other pages go to `/` and then
  scroll to the anchor.
- **Phones (portrait):** pitch and **Hire me** come first (above the fold). The badge sits below them,
  smaller, with tap-to-flip and idle sway only (no drag), and `touch-action: pan-y` so it never
  blocks scrolling.
- **Testimonials:** Abdul confirmed 2026-12-12 the three testimonials are real; kept, restyled as pinned notes.
- **Delivery:** built on the current `feat/3d-world` branch (renamed `feat/designer-desk`), page by page,
  with no old/new chrome living side by side. Review checkpoints: the portrait, then the homepage, then
  the other pages. Everything ships to `main` together, in one merge, only after Abdul has reviewed the
  whole site locally.

## Left to the builder
- Exact badge geometry, strap material, rope segment count and physics tuning.
- Widget visual details, card shadows/grain intensity, exact transition choreography.
- Barcode art and the badge back-face layout.

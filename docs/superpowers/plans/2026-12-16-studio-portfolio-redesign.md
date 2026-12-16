# Studio Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild every page of Abdul's portfolio in the structure and interaction style of ashishtewari.in, using his own content, his real photo and the Forest & Lime palette.

**Architecture:** Light "paper" site with forest-green dark sections. Shared chrome lives under `components/site/` (pill nav, cursor, intro loader, footer). The homepage is assembled from section components under `components/home/`. All content comes from typed modules (`lib/profile.ts`, `lib/projects.ts`, `lib/blog.ts`). Motion uses framer-motion and CSS sticky. There is no WebGL anywhere.

**Tech Stack:** Next.js 16.1.1, React 19.2.3, Tailwind 4, framer-motion 12, Lenis, Vitest 5 + Testing Library (jsdom).

**Spec:** `docs/superpowers/specs/2026-12-16-studio-portfolio-redesign-design.md`

## Global Constraints

- **Palette:** forest `#14372B`, lime `#C8F135`, paper `#F3F1EA`, white `#FFFFFF`, ink `#0F1A16`, muted `#5B6660`, hairline `rgba(20,55,43,0.12)`. Lime only on forest/dark backgrounds; accent text on light backgrounds is forest.
- **Fonts (via `next/font/google`, variables on `<html>`):**
  - Anton, for the giant name and wordmark (`--font-name`)
  - Inter Tight 600/700 for display headings (`--font-display`)
  - Inter for body (`--font-inter`)
  - JetBrains Mono for labels (`--font-mono`)
- **Pitch, verbatim (the homepage `h1`):** `Abdul Fadiga — UI/UX-focused full-stack developer. Available for roles & freelance.`
- **Portrait:** `public/badge/portrait-cutout.png` (transparent, 800×1000) for the hero and CTA; `public/badge/portrait.jpg` for avatars.
- **No invented copy.** Text comes from `lib/profile.ts`, `lib/projects.ts`, `lib/blog.ts`, plus section labels of three words or fewer.
- **Motion:**
  - Ease `cubic-bezier(0.16, 1, 0.3, 1)` (`EASE` in `lib/motion.ts`).
  - Reduced motion means: no loader, no cursor, no stacking animation, text fully filled.
- **Loader:** shown once per browser session (`sessionStorage` key `intro-seen`), at most 1.6 s, skippable by click or any key.
- **Custom cursor:** only when `(pointer: fine)` and motion is allowed.
- **Nav:** Work `/projects`, About `/#about`, Blog `/blog`, Resume `/resume`, Contact `/#contact`, CTA "Start a project" → `/#contact`.
- **No three.js:** `three`, `@react-three/*`, `@types/three` are not dependencies.
- **Do not change:** the contact API, RSS, sitemap, OG images, JSON-LD, metadata.
- **Commits** end with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- **Checkpoints with Abdul:** after Task 8 (homepage), and after Task 10 (other pages). Nothing merges to `main` until Abdul has reviewed the whole site locally.

## Review Focus

1. **Repeat visit in the same session:** the loader must not play again. Pinned in Task 4 (`shouldShowIntro`).
2. **Touch device:** no custom cursor, no hover-only content. Services preview images must be visible inline. Pinned in Tasks 3 and 7.
3. **Reduced motion:** no loader, statement fully visible, project cards readable in normal flow. Pinned in Tasks 4, 6 and 7.
4. **Contact or Start a project clicked from `/blog/x`:** must land on `/#contact`. Pinned in Task 2 (`navHref`).
5. **Narrow phones, 360 px:** the giant "ABDUL" fits the card and the face isn't covered. No horizontal overflow on any page. Pinned in Task 5 (test) and Task 8 (browser check).

---

## File Structure

```
lib/stack.ts                         stackCounts(projects)
lib/intro.ts                         shouldShowIntro(), INTRO_KEY
lib/cursor.ts                        cursorLabel(el)
lib/services.ts                      SERVICES (title, tools[], image)
lib/profile.ts                       + PROCESS (moved from bento-process)
components/site/site-nav.tsx         floating pill nav + CTA (replaces components/desk/site-nav.tsx)
components/site/site-footer.tsx      big email, columns, giant wordmark
components/site/cursor.tsx           dot + "View case" bubble
components/site/intro-loader.tsx     name, progress line, counter
components/site/section-label.tsx    mono label
components/home/hero.tsx, statement.tsx, work-stack.tsx, services.tsx,
                process.tsx, testimonials.tsx, cta.tsx, about.tsx
components/projects/case-study.tsx
```

Deleted along the way:
- `components/desk/*`
- `components/badge/*`
- `lib/tier.ts`
- `scripts/check-bundle.mjs`
- the old bento and section components, once nothing imports them

---

### Task 1: Light foundation, drop 3D

**Files:**
- Modify: `app/globals.css` (palette `@theme`: `--color-forest`, `--color-lime`, `--color-paper`, `--color-ink`, `--color-muted`, `--color-hairline`, font vars; remove `.desk-surface`; `html`/body background paper)
- Modify: `app/layout.tsx` (add Anton `--font-name`; body `bg-paper text-ink`)
- Modify: `components/site-chrome.tsx` (no DeskSurface)
- Modify: `package.json` (remove `three`, `@react-three/fiber`, `@react-three/drei`, `@react-three/rapier`, `@types/three`, script `check:bundle`)
- Delete: `components/desk/desk-surface.tsx`, `components/badge/`, `lib/tier.ts`, `lib/tier.test.ts`, `scripts/check-bundle.mjs`
- Test: `lib/deps.test.ts`; update `components/site-chrome.test.tsx`

- [ ] **Step 1: Failing tests.**
  - `lib/deps.test.ts` reads `package.json` and expects no key matching `/^(three|@react-three\/|@types\/three)/` in `dependencies` or `devDependencies`.
  - The chrome test expects no `[data-testid="desk-surface"]`.
- [ ] **Step 2:** Run `npx vitest run lib/deps.test.ts components/site-chrome.test.tsx`. Expected: FAIL.
- [ ] **Step 3:** Implement the changes above (`npm rm ...`).
- [ ] **Step 4:** `npm test`, `npx tsc --noEmit` and `npm run build` all pass.
- [ ] **Step 5:** Commit `chore: light Forest & Lime foundation, remove 3D deps`.

### Task 2: Pill nav with CTA, and big footer

**Files:**
- Create: `components/site/site-nav.tsx`, `components/site/site-footer.tsx`, `components/site/section-label.tsx`
- Move tests: `components/desk/site-nav.test.tsx` → `components/site/site-nav.test.tsx`
- Delete: `components/desk/` (move `desk-button`, `desk-card` and `label-tape` to `components/site/` as `button.tsx`, `card.tsx` and `section-label.tsx`, restyled light)
- Modify: `components/site-chrome.tsx`

**Interfaces:**
- Consumes: `NAV_ITEMS`, `navHref`, `activeNavId` (`lib/nav.ts`, unchanged); `CONTACT`, `SOCIALS` (`lib/profile.ts`); `openCommandCenter`.
- Produces:
  - `<SiteNav />`
  - `<SiteFooter />`
  - `<SectionLabel>{text}</SectionLabel>`
  - `<Button href variant: 'solid' | 'outline' | 'lime'>`
  - `<Card className? as?>`

**Behaviour:**
- **Nav:** a fixed top bar.
  - Left: "Abdul" wordmark, linking to `/`.
  - Centre: white pill with the five links.
  - Right: forest "Start a project" pill with a lime arrow circle.
  - The ⌘K button sits in the pill at `md` and up.
  - On `/`, the bar is hidden (`opacity-0 pointer-events-none`) until `scrollY > window.innerHeight * 0.6`, because the hero has its own nav. Elsewhere it's always visible.
  - Phones: links scroll horizontally inside the pill; the CTA becomes a 40 px circle with the arrow (`aria-label="Start a project"`).
- **Footer:** forest background.
  - "Say hello" label, the email at `clamp(32px, 6vw, 88px)` with a lime arrow button, and the availability line (`BADGE.availability`).
  - Columns: Site (Work, About, Blog, Resume, Contact) and Follow (`SOCIALS`).
  - A giant "Abdul" wordmark in Anton at full width (`aria-hidden`).
  - A bottom row: `© {year} Abdul Fadiga` and "Back to top".
  - `print:hidden`.

- [ ] **Step 1: Failing tests** (moved nav test, updated):
  - Blog is `aria-current="page"` on `/blog`.
  - The "Start a project" link has `href="/#contact"` on `/blog` and `"#contact"` on `/`.
  - On `/`, the header has `data-visible="false"` at scrollY 0 and `"true"` after `window.scrollY = 2000` plus a scroll event.
  - Footer: link `mailto:fadidevstudio@gmail.com`; the text `Available for roles & freelance`; the footer is `print:hidden`.
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implement. **Step 4:** PASS, then `npm test`.
- [ ] **Step 5:** Commit `feat(site): pill nav with CTA, big footer`.

### Task 3: Custom cursor

**Files:**
- Create: `lib/cursor.ts`, `components/site/cursor.tsx`, tests beside them
- Modify: `components/site-chrome.tsx` (render `<Cursor />`)

**Interfaces:**
- Produces:
  - `cursorLabel(el: Element | null): string | null`: the nearest ancestor's `data-cursor` value, or null.
  - `<Cursor />`: renders nothing unless `matchMedia('(pointer: fine)')` matches and reduced motion is off.
  - Any element with `data-cursor="View case"` turns the dot into an 88 px lime circle with that label in forest.

- [ ] **Step 1: Failing tests.**
  - `cursorLabel` returns `'View case'` for a child of `<div data-cursor="View case">`, and null for an element without one.
  - `<Cursor/>` renders nothing when `matchMedia` returns `matches:false` for `(pointer: fine)`.
- [ ] **Step 2:** FAIL. **Step 3:** Implement (pointermove → framer `useSpring` x/y; `aria-hidden`; `pointer-events-none`; `z-[60]`). **Step 4:** PASS.
- [ ] **Step 5:** Commit `feat(site): dot cursor with View case bubble`.

### Task 4: Intro loader

**Files:**
- Create: `lib/intro.ts`, `components/site/intro-loader.tsx`, tests beside them
- Modify: `components/site-chrome.tsx` (render `<IntroLoader />` on `/` only)

**Interfaces:**
- Produces:
  - `INTRO_KEY = 'intro-seen'`
  - `shouldShowIntro(storage: Pick<Storage,'getItem'> | null, reducedMotion: boolean): boolean`: false if reduced motion, if storage is null, or if the key is set.
  - `<IntroLoader />`

**Behaviour:**
- A full-screen paper overlay with "Abdul" in Inter Tight 200 at `clamp(96px, 20vw, 320px)`, bottom-left, and a forest hairline with a lime progress fill.
- A mono counter `000 → 100` top-right.
- After 1.4 s (or a click or keypress), the overlay slides up (600 ms, `EASE`) and sets the key.
- `aria-hidden`; the page content underneath is rendered and focusable throughout.

- [ ] **Step 1: Failing tests.**
  - `shouldShowIntro({getItem:()=>null}, false)` is true.
  - `({getItem:()=>'1'}, false)` is false.
  - `(…null…, true)` is false.
  - `(null, false)` is false.
  - The component, with `sessionStorage` holding `intro-seen`, renders nothing.
  - With fake timers and an empty storage, it renders, and after 2000 ms `sessionStorage.getItem('intro-seen') === '1'`.
- [ ] **Step 2:** FAIL. **Step 3:** Implement. **Step 4:** PASS.
- [ ] **Step 5:** Commit `feat(site): intro loader, once per session`.

### Task 5: Hero

**Files:**
- Create: `components/home/hero.tsx`, `components/home/hero.test.tsx`

**Interfaces:**
- Consumes: `PITCH`, `BADGE`, `TESTIMONIALS`, `NAV_ITEMS`, `Button`, `SectionLabel`.
- Produces: `<Hero />` (server component, with small client parts for the hero nav anchors).

**Layout (desktop, ≥ 1024 px):**
- A rounded `28px` forest card, `calc(100svh - 24px)` tall, with a 12 px margin, in a grid of `1.6fr 1fr`.
- **Left:**
  - "ABDUL" in Anton, lime, `font-size: min(26vw, 30svh * 1.6)`, `leading-[0.85]`, `aria-hidden`, at the top-left.
  - The portrait cut-out (`next/image`, `priority`, alt `Abdul Fadiga`), anchored to the bottom and centred at 58%, with a height of 92% of the card. It sits in front of the name.
  - Bottom-left: a mono "UI/UX ENGINEER & FULL-STACK" label in lime/70.
  - Buttons: "View my work" (`#work`, paper) and "Get in touch" (`#contact`, link style).
  - "Trusted by" initials row: the three testimonial initials in overlapping circles, plus "Trusted by teams at SEED, GDG and StartupCMR". Those orgs come from the testimonial roles; build the string from the data, no new copy.
- **Right panel** (paper, rounded 20 px):
  - The nav links in a row.
  - `h1` = PITCH, with "Abdul Fadiga" and "UI/UX-focused" wrapped in `<span class="text-forest">`.
  - A mono list: `— {BADGE.role}`, `— {BADGE.location}`.
  - A résumé card: name, role, "View résumé" → `/resume`.
  - An availability line: a lime dot on forest + `BADGE.availability`.

**Phones:**
- The card is `min-h-[100svh]` with the panel stacked **above** the photo area (pitch first).
- The name is `font-size: 30vw`.
- The photo area is 70 svh.

**Steps:**
- [ ] **Step 1: Failing tests.**
  - The `h1` text equals PITCH.
  - Image alt `Abdul Fadiga` exists.
  - "View my work" href `#work`, "Get in touch" href `#contact`, "View résumé" href `/resume`.
  - The giant name element has `aria-hidden="true"`.
  - Three trusted-by initials `VT`, `NS`, `BE`.
  - In DOM order the panel `h1` precedes the image (phones read the pitch first).
- [ ] **Step 2:** FAIL. **Step 3:** Implement. **Step 4:** PASS.
- [ ] **Step 5:** Commit `feat(home): hero`.

### Task 6: Statement with scroll-filled text

**Files:**
- Create: `lib/stack.ts`, `components/home/statement.tsx`, tests beside them

**Interfaces:**
- Produces:
  - `stackCounts(projects: Project[]): { tech: string; count: number }[]`: counts projects per `stack` entry, sorted by count descending, then by name.
  - `<Statement />`

**Behaviour:**
- **Headline:**
  - The text is `BIO`'s first sentence ("I care as much about how something looks and feels as how it's built.") at `clamp(40px, 7vw, 104px)`, Inter Tight 600, tracking −0.04em.
  - Each word's opacity goes 0.15 → 1 as the section scrolls through 20%–70% of the viewport (framer `useScroll` + `useTransform` per word).
  - Under reduced motion every word is at opacity 1.
- **Chips:** one per `stackCounts(PROJECTS)` entry: tech name plus `{count} live` in mono, styled as white pills.
- **Columns** (hairline-topped, three across):
  - "Now": the EXPERIENCE roles.
  - "Based in": `BADGE.location` + the live Bamenda time (`bamendaTime`).
  - "Open to": `BADGE.availability`.

**Steps:**
- [ ] **Step 1: Failing tests.**
  - `stackCounts` on two fake projects (`['React','Next.js']`, `['React']`) returns `[{tech:'React',count:2},{tech:'Next.js',count:1}]`.
  - `<Statement/>` renders every word of the sentence (joined text equals the sentence).
  - With `useReducedMotion` mocked true, no word has an inline opacity below 1.
- [ ] **Step 2:** FAIL. **Step 3:** Implement. **Step 4:** PASS.
- [ ] **Step 5:** Commit `feat(home): scroll-filled statement and stack chips`.

### Task 7: Stacked work, services, process, testimonials, CTA

**Files:**
- Create:
  - `components/home/work-stack.tsx`, `services.tsx`, `process.tsx`, `testimonials.tsx`, `cta.tsx`, `about.tsx`
  - `lib/services.ts`
  - tests beside them
- Modify: `lib/profile.ts` (add `PROCESS` moved verbatim from `components/bento-process.tsx`)

**Interfaces:**
- Produces:
  - `<WorkStack projects: Project[] />` (also used on `/projects`)
  - `SERVICES: { title: string; tools: string[]; image: string }[]` with titles UI/UX design, Frontend engineering, Full-stack products, Design systems, Mentoring & workshops. Tools come from `SKILLS`; images are existing `public/projects/*` screenshots.
  - `<Services/>`, `<Process/>`, `<Testimonials/>`, `<Cta/>`, `<About/>`

**Behaviour:**
- **WorkStack** (`id="work"`, heading "Selected work" + count):
  - Each project is an `article` with `position: sticky; top: calc(96px + index * 14px)`, so the cards stack, and an alternating background (white / paper-dark `#E9E6DC` / forest with paper text).
  - Left column: `NN / TT` counter, status chip, title (Inter Tight 64 px), tagline, stack chips, "View case study" button → `/projects/[slug]`, and "Live site" only when `href` is set.
  - Right column: the cover `next/image` inside a link to the case study with `data-cursor="View case"`.
  - Under reduced motion the cards are `position: static`.
- **Services:**
  - Rows with an index `01–05` and the title at `clamp(36px, 6vw, 88px)`.
  - The hovered or focused row inverts (forest background, paper text), and a sticky preview `next/image` on the right shows that row's image.
  - On touch or narrow screens each row shows its image inline below the title, and there is no sticky preview.
- **Process:** `PROCESS` steps as numbered columns under the heading "How I work".
- **Testimonials:** white cards with `blockquote`, the name, the role and an initials avatar.
- **About** (`id="about"`): `BIO` + an EXPERIENCE timeline.
- **Cta** (`id="contact"`):
  - A split card. Left, forest: the headline "Let's build something useful." in paper with "useful" in lime, then the existing `ContactForm` and a mailto link.
  - Right, lime: the portrait cut-out.

**Steps:**
- [ ] **Step 1: Failing tests.**
  - WorkStack renders one `article` per project, each with a link to `/projects/<slug>` and a counter `01 / 04`.
  - A project without `href` has no "Live site" link.
  - Image links carry `data-cursor="View case"`.
  - With reduced motion mocked, the articles have `position` static (style/class check).
  - Services renders 5 rows, and each row's image is in the DOM (inline variant present for touch).
  - Testimonials renders the three names inside `figure`s with `blockquote`.
  - Cta has `id="contact"`, the form, and `mailto:fadidevstudio@gmail.com`.
  - About has `id="about"` and BIO.
- [ ] **Step 2:** FAIL. **Step 3:** Implement. **Step 4:** PASS.
- [ ] **Step 5:** Commit `feat(home): stacked work, services, process, testimonials, about, CTA`.

### Task 8: Assemble the homepage and clean up — **checkpoint with Abdul**

**Files:**
- Modify: `app/page.tsx` (order: Hero, Statement, WorkStack, Services, Process, About, Testimonials, Cta)
- Delete (after `grep` shows no importer):
  - `bento-*`, `skills-grid`, `skills-section`, `testimonials-section`, `tech-stack-card`, `header-presence`, `presence-card`, `magnetic`, `hero-section`, `about-section`, `experience-section`, `leadership-section`, `philosophy-section`, `process-section`, `project-section`, `work-section`, `contact-section`
  - `lib/haptics.ts`

- [ ] **Step 1:** Write a failing page test (`app/page.test.tsx`): the sections `#work`, `#about` and `#contact` exist, and there is exactly one `h1`.
- [ ] **Step 2:** FAIL. **Step 3:** Assemble and delete. **Step 4:** PASS. `npm test`, `npm run lint`, `npx tsc --noEmit` and `npm run build` are clean.
- [ ] **Step 5: Browser check** at 1440×900 and 360×800 (production server):
  - Screenshots of each section.
  - Loader plays once, then doesn't on reload in the same tab.
  - Cursor bubble shows over project images.
  - Cards stack while scrolling.
  - Services hover swaps the preview.
  - No horizontal overflow.
  - About and Contact anchors work.
  - Frame rate ≥ 55 measured with the tab in front.
- [ ] **Step 6:** Commit `feat(home): studio homepage`.
- [ ] **Step 7: CHECKPOINT.** Stop and ask Abdul to review `/` on his own `npm run dev`. Apply his changes before Task 9.

### Task 9: Projects index and case study

**Files:**
- Modify: `app/projects/page.tsx` (header + `<WorkStack projects={getAllProjects()} />`)
- Modify: `app/projects/[slug]/page.tsx` (keep `generateMetadata`, `generateStaticParams`, JSON-LD)
- Create: `components/projects/case-study.tsx`, test beside it

**Interfaces:**
- Produces: `<CaseStudy project: Project next: Project />`.

**Layout:**
- **Header:**
  - A forest card with the title in Inter Tight at `clamp(48px, 9vw, 140px)` in paper, the tagline, and a meta row (client, year, status, stack).
  - Live site / GitHub buttons when present.
- **Gallery:** the `screenshots ?? [coverImage]` images, full width, rounded 20 px.
- **Sections:** Problem, Approach, Outcome, Key capabilities and Technical highlights, each only when present. They use a two-column grid: label on the left, text on the right.
- **Next project:** a big row "Next project → {title}", wrapping from the last project to the first.

**Steps:**
- [ ] **Step 1: Failing tests.**
  - The `h1` is the project title.
  - There is one `h2` per present section, and "Key capabilities" is omitted when absent.
  - The next link targets the following slug and wraps from last to first.
  - The gallery renders the cover when `screenshots` is undefined.
- [ ] **Step 2:** FAIL. **Step 3:** Implement. **Step 4:** PASS; build.
- [ ] **Step 5:** Commit `feat(projects): stacked index and case study`.

### Task 10: Blog and résumé — **checkpoint with Abdul**

**Files:**
- Modify: `app/blog/page.tsx`, `app/blog/[slug]/page.tsx` (keep metadata, JSON-LD, the markdown pipeline, `ReadingProgress`, `TableOfContents`)
- Modify: `components/blog-card.tsx`, `components/blog-list.tsx` (light styling)
- Modify: `components/resume-client.tsx` (sheet on paper; print plain)
- Tests: `components/blog-card.test.tsx`, `components/resume-client.test.tsx`

**Behaviour:**
- **Blog index:** heading "Writing" in Inter Tight, a filter row, and post cards (white, image, category label, title, excerpt, read time).
- **Article:**
  - `max-w-[68ch]` prose in ink on paper, a forest progress bar, and the TOC in a sticky side card at `lg`.
  - Code blocks keep their existing highlighting.
- **Résumé:**
  - The existing content on a white sheet with a hairline border, and "Save as PDF" as a forest button.
  - `@media print` prints a plain white sheet; nav, footer, cursor and loader are hidden.

**Steps:**
- [ ] **Step 1: Failing tests.**
  - `BlogCard` links to `/blog/<slug>` and shows the read time.
  - Résumé: "Save as PDF" calls `window.print`; the `h1` "Abdul Fadiga" is present.
- [ ] **Step 2:** FAIL. **Step 3:** Implement. **Step 4:** PASS.
- [ ] **Step 5:** Browser check:
  - An article renders code, headings and TOC links.
  - The print emulation of `/resume` shows only the sheet.
- [ ] **Step 6:** Commit `feat(blog,resume): studio styling`.
- [ ] **Step 7: CHECKPOINT.** Ask Abdul to review `/projects`, a case study, `/blog`, an article and `/resume`.

### Task 11: Final verification

- [ ] **Step 1:** `npm test`, `npm run lint`, `npx tsc --noEmit` and `npm run build` are all clean.
- [ ] **Step 2: Browser pass** at 1440×900 and 360×800 over `/`, `/projects`, `/projects/zigex`, `/projects/camland`, `/blog`, one article, `/resume` and a 404:
  - no console errors, apart from Vercel analytics running locally
  - no horizontal overflow
  - keyboard tab order reaches the nav, Start a project, the hero CTAs and the form
  - reduced-motion pass: no loader, no cursor, cards in normal flow
- [ ] **Step 3:** Final whole-branch review, then `superpowers:finishing-a-development-branch`. Merge only with Abdul's go-ahead.

---

## Revision 2 (2026-12-16): exact match to the reference

Abdul, after the homepage checkpoint: "everything should be exact as the website". The remaining work, Tasks 9 to 11 above, is replaced by R1 to R12 below.

**Rule:** match the reference's layout, section order, components, interactions and spacing on every page. Content stays Abdul's.

**Still different from the reference:**
- Abdul's own text and photos, not Ashish's copy or illustration.
- Forest & Lime colours: forest replaces the reference's black and orange, lime replaces its orange accents.
- Blog stays in the nav.
- The 3 testimonials move to `/about`.

**Copy Abdul hasn't written** lives in `lib/copy.ts`, each entry marked `// DRAFT`, so he can edit it in one place.

**Photos he hasn't supplied** are placeholders: `portrait.jpg` and project screenshots, until he sends real ones.

**Common constraints:** reuse the Task 1 to 8 primitives. Every task: failing test first, then `npm test`, lint on touched files, build, browser check at 1440 and 360, commit.

- **R1, Chrome**
  - Loader: near-black `#0F1A16` background, paper-coloured thin "Abdul", lime progress line, counter top-right, and a mono word cycling top-left (Discover / Design / Build / Launch). It plays once per session on the first page load of any route.
  - Nav:
    - Logo on the left. On every route except `/`, a lime dot with `BADGE.availability` and the email beside the logo.
    - Pill: Works `/projects`, Services ▾ (dropdown of the 5 services → `/services#<slug>`), About `/about`, Blog `/blog`, Contact `/contact`.
    - CTA "Start a project" → `/contact`.
  - Footer:
    - Columns: Site, Services, Follow.
    - Email in large type plus availability and "Working with clients worldwide" (DRAFT).
    - Wordmark "Abdul" in Inter Tight, not Anton.
- **R2, Hero:**
  - An avatar + "Abdul" logo chip top-left in the card.
  - Mono `<h1>` / `</h1>` tags around the giant name.
  - Pitch with forest-coloured words and no underline.
  - Three mono strengths (DRAFT).
  - Résumé card: name, role, "Download CV" (→ `/resume` until a PDF exists), "View PDF · 1 page".
  - "AVAILABLE FOR WORK" plus `BADGE.availability`.
- **R3, Statement:**
  - Words go muted-grey → ink as you scroll (colour, not opacity).
  - A decorative lime-and-forest geometric pattern on the right.
  - Chips with tech icons.
  - Columns "What I do / Who it's for / What you get" (DRAFT) plus an "About me" link.
- **R4, Work stack:**
  - Header blurb plus an "All N projects" link.
  - Category label top-right on each card.
  - A bottom stat row: big lime number = `keyCapabilities.length`, labelled "features, designed and built".
  - "View case study" on the right of that row.
- **R5, Services:**
  - Each row has its description beside the title (DRAFT).
  - The hovered row turns forest.
  - The preview has a counter.
  - Section header "Five things I do well" plus an "All services" link.
- **R6, Process:**
  - 2×2 bento: photo, dark, white and photo cards, using the 4 phases Discover/Design/Build/Launch & grow, built from PROCESS.
  - Timing labels are DRAFT.
  - Header and subtitle.
- **R7, Home About + Résumé:**
  - Photo left, two-tone headline (BIO split), paragraph.
  - "My résumé": a dark card (Download CV / View in browser) plus rows Now / Before / Education / Tools, using data from `resume-client.tsx`.
- **R8, FAQ and CTA:**
  - FAQ accordion with +/− (DRAFT answers), plus a "Still deciding?" card with avatar and "Write to me".
  - CTA: split card (forest headline card with a zigzag line pattern, lime portrait card), and no form.
- **R9, `/contact`:**
  - Headline, big email, Where / Reply / Now facts.
  - 4-step form (Services → Scope → Details → Review) posting to the existing `/api/contact` with the same fields plus the chosen services and scope folded into the message.
- **R10, `/about` and `/services`:** reference section structure, filled with Abdul's content and DRAFT copy.
- **R11, `/projects` and case study:**
  - Staggered two-column grid: image, title, "N features · category", stack label.
  - Case study in the reference structure.
- **R12, Blog + `/resume` restyle,** then final verification and the whole-branch review.

**Checkpoints with Abdul:** after R8 (homepage), and after R11.

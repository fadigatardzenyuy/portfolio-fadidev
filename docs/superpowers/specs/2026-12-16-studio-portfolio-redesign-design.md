# Studio Portfolio Redesign: Design

Date: 2026-12-16
Status: Draft, awaiting approval
Supersedes: `2026-12-12-designer-desk-redesign-design.md`. The dark "designer's desk" and the 3D lanyard badge are dropped. The badge work is parked in `git stash` as "wip: 3D lanyard badge".

## Intent and why

Abdul pointed at **ashishtewari.in** and said "this is exactly what we are to build". He then chose a colour scheme of his own. The site should still do three things:

1. **Land clients:** say who he is, what he does and how to hire him within ~2 seconds.
2. **Get hired:** real projects, his face and his résumé are all one click away.
3. **Show creative skill:** the motion and interaction craft is the proof.

## Reference: how ashishtewari.in works (studied in the browser, 2026-12-16)

We follow its **structure and interaction patterns**. We do not copy its copy, illustration, logo or orange palette.

1. **Intro loader:** the owner's name in huge thin type, an accent progress line and a counter. It then opens into the hero.
2. **Hero:**
   - A large rounded colour card: the name in giant condensed letters, with the owner's portrait in front so the head overlaps the letters.
   - A light side panel holding the nav, a pitch with accent-coloured words, a mono list of strengths, a résumé card (Download CV) and an availability line.
   - CTAs, plus a "trusted by" avatar row.
3. **Statement:** a huge headline that fills in word by word on scroll, chips for the tools used with live-site counts, and three columns (what I do / who it's for / what you get).
4. **Selected work:** large split cards (text left, image right, "01 / 07"). They are **sticky and stack** as you scroll, and over the images the cursor becomes a **"View case" bubble**.
5. **Services:** huge text rows. The hovered row inverts to dark, and a sticky preview image beside the list swaps to match.
6. **Process, FAQ,** and a split CTA card (headline on dark, portrait on colour).
7. **Footer:** the email in large type, link columns and a **giant name wordmark**.
8. **Throughout:**
   - A floating pill nav that appears after the hero, with a solid "Start a project" button.
   - A small dot cursor and smooth scroll.
   - A light warm background.

## Decisions (Abdul, 2026-12-16)

- **Palette "Forest & Lime"**:
  - forest `#14372B` (hero card, dark sections, primary ink)
  - lime `#C8F135` (giant name, highlights, accents on dark)
  - paper `#F3F1EA` (page background and panels)
  - white `#FFFFFF` (raised cards)
  - ink `#0F1A16` (body text)
  - muted `#5B6660`
  - hairline `rgba(20,55,43,0.12)`
  - On light backgrounds, accent text uses forest, never lime: lime on paper fails contrast.
- Light site (paper background), with dark forest sections for contrast, as in the reference.

## Decided by Claude (stated to Abdul; changeable)

- **Name behind the photo:** "ABDUL" in a condensed display face (Anton, OFL, self-hosted via `next/font`), sized to the card width.
- **Portrait:** his real photo cut-out (`public/badge/portrait-cutout.png`, already approved), standing in front of the name, in natural colour.
- **3D badge dropped.** three.js, R3F, drei and Rapier are removed from the project, so no page ships WebGL. The "wow" comes from the loader, the scroll-driven type, the stacked cards, the cursor bubble and the services hover.
- **No invented content.** Every claim comes from the site's existing content:
  - pitch and bio (`lib/profile.ts`)
  - projects (`lib/projects.ts`)
  - process steps (from `components/bento-process.tsx`)
  - skills and testimonials
  - experience (résumé)
- **Content changes against the reference:**
  - There is no FAQ section; the reference's FAQ answers would need copy Abdul hasn't written.
  - Tool chips count Abdul's real projects per technology from `lib/projects.ts`.
  - "Trusted by" shows the three real testimonial authors' initials.
- **Services list**, built from what he does today:
  - UI/UX design
  - Frontend engineering
  - Full-stack products
  - Design systems
  - Mentoring & workshops
- **Pages (existing routes only; no new routes):**
  - `/`: everything above
  - `/projects`: stacked work cards
  - `/projects/[slug]`: case study
  - `/blog` and `/blog/[slug]`: same system, reading first
  - `/resume`: sheet + Download (print stays plain)
  - Nav items: Work, About (`/#about`), Blog, Resume, Contact (`/#contact`) and **Start a project** (`/#contact`).
- **Reduced motion:**
  - The loader is skipped.
  - Text shows fully filled.
  - Cards don't stack-animate; they sit in normal flow.
  - No cursor bubble.
- **Touch devices:** no custom cursor; the services preview is replaced by an inline image per row.

## Non-goals

- No CMS, light/dark toggle, i18n or sound.
- No changes to the contact API, RSS, sitemap, OG images, JSON-LD or metadata.
- No new copy beyond short section labels.

## Anti-goals (failure even if it "works")

- It reads as a clone of ashishtewari.in: same orange, same wording, same illustration.
- His face is cropped awkwardly or hidden behind the name.
- Lime text on light backgrounds (unreadable).
- The loader blocks repeat visitors. It shows once per session, ≤ 1.6 s, and can be skipped.
- Janky scroll, below ~50 fps on a mid-range laptop.
- Blog reading gets harder.

## Kept from the current branch

- `lib/profile.ts`, `lib/nav.ts` (extended), `lib/motion.ts`, `lib/time.ts`
- Vitest setup, `components/command-center.tsx` (⌘K)
- The portrait assets

Restyled to the light system: the desk tokens, nav and footer.

Removed:
- dark desk surface
- `BadgeCard`
- `lib/tier.ts`
- the three/R3F/drei/rapier dependencies
- `scripts/check-bundle.mjs`, which becomes a "no three.js anywhere" dependency check

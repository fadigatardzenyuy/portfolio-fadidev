import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BADGE, PITCH, TESTIMONIALS } from "@/lib/profile";
import { NAV_ITEMS } from "@/lib/nav";
import { Button } from "@/components/site/button";
import { COPY } from "@/lib/copy";
import { HeroMotion } from "./hero-motion";
import { MenuButton } from "@/components/site/menu-button";
import { Menu } from "lucide-react";

/** Organisations behind the testimonials ("Role · Org"), in order. */
export function trustedOrgs(): string[] {
  return TESTIMONIALS.map((t) => t.role.split("·").pop()!.trim());
}

const listJoin = (items: string[]) =>
  items.length < 2
    ? items.join("")
    : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`;

// Words in the pitch shown in forest green.
const HIGHLIGHTS = ["Abdul Fadiga", "fast, reliable"];

function Pitch() {
  const parts: (string | { hl: string })[] = [];
  let rest = PITCH;
  for (const hl of HIGHLIGHTS) {
    const i = rest.indexOf(hl);
    if (i < 0) continue;
    parts.push(rest.slice(0, i), { hl });
    rest = rest.slice(i + hl.length);
  }
  parts.push(rest);
  return (
    <h1 className="font-display text-[clamp(26px,2.4vw,38px)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">
      {parts.map((p, i) =>
        typeof p === "string" ? (
          p
        ) : (
          <span key={i} data-hl className="text-leaf">
            {p.hl}
          </span>
        ),
      )}
    </h1>
  );
}

export function Hero() {
  return (
    <section id="top" className="p-2 md:p-3">
      <div className="relative grid min-h-[calc(100svh-16px)] overflow-hidden rounded-[28px] bg-forest md:min-h-[calc(100svh-24px)] lg:grid-cols-[1.6fr_1fr]">
        <Link
          href="/"
          aria-label="Abdul — home"
          className="absolute left-5 top-5 z-20 flex items-center gap-2.5 font-display text-lg font-bold tracking-[-0.03em] text-paper md:left-8 md:top-7"
        >
          <Image
            src="/badge/hero.jpg"
            alt=""
            width={36}
            height={36}
            className="h-9 w-9 rounded-full object-cover object-[50%_20%] ring-2 ring-paper/80"
          />
          Abdul
        </Link>
        <MenuButton
          label="Open menu"
          className="absolute right-4 top-4 z-20 grid h-12 w-12 place-items-center rounded-full bg-paper text-ink shadow-[0_8px_24px_-8px_rgba(0,0,0,0.4)] lg:hidden"
        >
          <Menu aria-hidden="true" className="h-5 w-5" />
        </MenuButton>

        {/* Panel first in the DOM so phones and screen readers get the pitch first. */}
        <div
          data-hero-panel
          className="relative z-10 order-2 m-2 flex flex-col gap-6 rounded-[22px] bg-paper p-6 md:m-3 md:p-8 lg:mt-3"
        >
          <nav
            aria-label="Hero"
            className="hidden flex-wrap justify-end gap-x-5 gap-y-1 text-sm font-medium text-ink lg:flex"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.id}
                href={item.href.replace(/^\/#/, "#")}
                className="hover:text-forest hover:underline"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="lg:mt-10">
            <div data-hero-line>
              <Pitch />
            </div>
            <ul
              data-hero-line
              className="mt-6 space-y-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted"
            >
              {COPY.heroStrengths.map((s) => (
                <li key={s}>
                  <span className="text-leaf">—</span> {s}
                </li>
              ))}
            </ul>
          </div>

          <div data-hero-line className="mt-auto space-y-5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                Résumé
              </p>
              <div className="mt-2 rounded-2xl bg-paper-dark p-4">
                <p className="font-display text-lg font-semibold text-ink">
                  {BADGE.name}
                </p>
                <p className="text-sm text-muted">{COPY.heroRole}</p>
                <Link
                  href="/resume"
                  data-track="cv_download"
                  className="group mt-3 flex items-center justify-between rounded-full bg-forest py-1.5 pl-4 pr-1.5 text-sm font-semibold text-paper"
                >
                  Download CV
                  <span
                    aria-hidden="true"
                    className="grid h-8 w-8 place-items-center rounded-full bg-lime text-forest transition-transform group-hover:translate-x-0.5"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              </div>
              <Link
                href="/resume"
                className="mt-2 inline-block font-mono text-[10px] uppercase tracking-[0.18em] text-muted hover:text-ink"
              >
                View in browser · 1 page
              </Link>
            </div>
            <div className="border-t border-hairline pt-4">
              <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-leaf">
                <span aria-hidden="true" className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-80 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-leaf" />
                </span>
                <span>Available for work</span>
              </p>
              <p className="mt-1.5 text-sm text-muted">
                {COPY.heroAvailabilityDetail}
              </p>
            </div>
          </div>
        </div>

        {/* Photo stage */}
        <div className="relative order-1 flex flex-col overflow-hidden [container-type:inline-size] [perspective:1200px] lg:block">
          {/* Phones: a fixed-ratio stage; desktop: fills the card. */}
          <div
            data-hero-stage
            className="relative h-[125cqw] shrink-0 [transform-style:preserve-3d] lg:absolute lg:inset-0 lg:h-auto"
          >
            <div
              aria-hidden="true"
              data-depth="-0.35"
              className="pointer-events-none absolute inset-x-[4%] top-[9%] select-none"
            >
              <span
                data-code-tag
                className="block font-mono text-[11px] text-lime/60"
              >
                {"<h1>"}
              </span>
              <div
                data-giant-name
                aria-hidden="true"
                className="text-center font-name text-[38cqw] uppercase leading-[0.82] text-lime"
              >
                {"ABDUL".split("").map((ch, i) => (
                  <span key={i} data-hero-letter className="inline-block">
                    {ch}
                  </span>
                ))}
              </div>
              <span
                data-code-tag
                className="block text-right font-mono text-[11px] text-lime/60"
              >
                {"</h1>"}
              </span>
            </div>
            <div
              data-hero-photo
              data-depth="1"
              className="absolute inset-x-0 bottom-0 h-[86%] will-change-transform lg:h-[90%]"
            >
              <Image
                src="/badge/hero-cutout.png"
                alt="Abdul Fadiga"
                fill
                priority
                sizes="(min-width: 1024px) 62vw, 100vw"
                className="object-contain object-bottom"
              />
            </div>
          </div>

          <div
            data-hero-line
            className="relative flex flex-col gap-4 p-5 md:p-8 lg:absolute lg:inset-x-0 lg:bottom-0 lg:bg-gradient-to-t lg:from-forest lg:via-forest/70 lg:to-transparent lg:pt-32"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-lime/80">
              — Full-stack & DevOps engineer
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <Button href="#work" variant="paper">
                View my work
              </Button>
              <a
                href="/contact"
                className="text-sm font-semibold text-paper underline decoration-lime decoration-2 underline-offset-[6px] hover:text-lime"
              >
                Get in touch
              </a>
            </div>
            {/* Desktop only, like the reference: phones go straight from the buttons to the pitch card. */}
            <div data-trusted className="flex items-center gap-3 max-md:hidden">
              <div className="flex -space-x-2">
                {TESTIMONIALS.map((t) => (
                  <span
                    key={t.initials}
                    className="grid h-9 w-9 place-items-center rounded-full border-2 border-forest bg-lime text-[11px] font-bold text-forest"
                  >
                    {t.initials}
                  </span>
                ))}
              </div>
              <p className="max-w-[260px] text-xs leading-snug text-paper/80">
                Trusted by teams at {listJoin(trustedOrgs())}
              </p>
            </div>
          </div>
        </div>
      </div>
      <HeroMotion />
    </section>
  );
}

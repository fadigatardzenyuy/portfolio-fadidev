import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BADGE, PITCH, TESTIMONIALS } from "@/lib/profile";
import { NAV_ITEMS } from "@/lib/nav";
import { Button } from "@/components/site/button";

/** Organisations behind the testimonials ("Role · Org"), in order. */
export function trustedOrgs(): string[] {
  return TESTIMONIALS.map((t) => t.role.split("·").pop()!.trim());
}

const listJoin = (items: string[]) =>
  items.length < 2
    ? items.join("")
    : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`;

// Words in the pitch shown in forest green.
const HIGHLIGHTS = ["Abdul Fadiga", "UI/UX-focused"];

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
          <span
            key={i}
            className="text-forest underline decoration-lime decoration-[6px] underline-offset-[-1px] [text-decoration-skip-ink:none]"
          >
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
      <div className="grid min-h-[calc(100svh-16px)] overflow-hidden rounded-[28px] bg-forest md:min-h-[calc(100svh-24px)] lg:grid-cols-[1.6fr_1fr]">
        {/* Panel first in the DOM so phones and screen readers get the pitch first. */}
        <div className="relative z-10 m-2 flex flex-col gap-6 rounded-[22px] bg-paper p-6 md:m-3 md:p-8 lg:order-2">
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
            <Pitch />
            <ul className="mt-6 space-y-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              <li>— {BADGE.role}</li>
              <li>— {BADGE.location}</li>
              <li>— {BADGE.studio}</li>
            </ul>
          </div>

          <div className="mt-auto space-y-4">
            <div className="rounded-2xl bg-paper-dark p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                Résumé
              </p>
              <p className="mt-2 font-display text-lg font-semibold text-ink">
                {BADGE.name}
              </p>
              <p className="text-sm text-muted">{BADGE.role}</p>
              <Link
                href="/resume"
                className="group mt-3 flex items-center justify-between rounded-full bg-forest py-1.5 pl-4 pr-1.5 text-sm font-semibold text-paper"
              >
                View résumé
                <span
                  aria-hidden="true"
                  className="grid h-8 w-8 place-items-center rounded-full bg-lime text-forest transition-transform group-hover:translate-x-0.5"
                >
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </div>
            <p className="flex items-center gap-2 text-sm font-medium text-forest">
              <span aria-hidden="true" className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-80 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#7fae0f]" />
              </span>
              {BADGE.availability}
            </p>
          </div>
        </div>

        {/* Photo stage */}
        <div className="relative flex flex-col overflow-hidden [container-type:inline-size] lg:order-1 lg:block">
          {/* Phones: a fixed-ratio stage; desktop: fills the card. */}
          <div className="relative h-[125cqw] shrink-0 lg:absolute lg:inset-0 lg:h-auto">
            <div
              data-giant-name
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-[4%] select-none text-center font-name text-[41cqw] uppercase leading-[0.82] text-lime"
            >
              ABDUL
            </div>
            <div className="absolute bottom-0 left-1/2 h-[84%] w-full -translate-x-1/2 lg:h-[88%] lg:w-[min(100%,72cqw)] lg:-translate-x-[42%]">
              <Image
                src="/badge/portrait-cutout.png"
                alt="Abdul Fadiga"
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-contain object-bottom"
              />
            </div>
          </div>

          <div className="relative flex flex-col gap-4 p-5 md:p-8 lg:absolute lg:inset-x-0 lg:bottom-0 lg:bg-gradient-to-t lg:from-forest lg:via-forest/70 lg:to-transparent lg:pt-32">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-lime/80">
              — UI/UX engineer & full-stack
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <Button href="#work" variant="paper">
                View my work
              </Button>
              <a
                href="#contact"
                className="text-sm font-semibold text-paper underline decoration-lime decoration-2 underline-offset-[6px] hover:text-lime"
              >
                Get in touch
              </a>
            </div>
            <div className="flex items-center gap-3">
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
    </section>
  );
}

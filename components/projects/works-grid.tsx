import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/lib/projects';

/** Staggered two-column grid of project cards (reference Works page). */
export function WorksGrid({ projects }: { projects: Project[] }) {
  return (
    <main className="px-5 pb-10 pt-32 md:px-8 md:pt-40">
      <header className="flex items-end justify-between gap-6 border-b border-ink/70 pb-6">
        <h1 data-reveal-words className="font-display text-[clamp(64px,10vw,160px)] font-semibold leading-[0.85] tracking-[-0.06em] text-ink">Work</h1>
        <p className="pb-2 font-mono text-[13px] text-muted">
          Showing <span className="text-ink">({projects.length})</span> projects
        </p>
      </header>

      <div className="mt-16 grid gap-x-10 gap-y-20 md:grid-cols-2">
        {projects.map((p, i) => {
          // Stagger like the reference: wide, then narrow and pushed down, alternating sides.
          const narrow = i % 4 === 1 || i % 4 === 2;
          const offset = i % 2 === 1 ? 'md:mt-32' : '';
          return (
            <article key={p.slug} data-reveal data-work-card className={`${offset} ${narrow ? 'md:mx-auto md:w-[78%]' : ''}`}>
              <Link
                href={`/projects/${p.slug}`}
                data-cursor="View case"
                className="group block"
                aria-label={`${p.title} — ${p.tagline}`}
              >
                <div className={`relative overflow-hidden rounded-[22px] bg-paper-dark ${narrow ? 'aspect-square' : 'aspect-[4/3]'}`}>
                  <Image
                    src={p.coverImage}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <h2 className="font-display text-[28px] font-semibold tracking-[-0.04em] text-ink">{p.title}</h2>
                  <span className="font-mono text-[13px] text-muted">{p.stack[0]}</span>
                </div>
                <p className="mt-1 text-[16px] text-ink/80">
                  <span data-stat-number className="font-semibold text-leaf">
                    {p.keyCapabilities?.length ?? 0}
                  </span>{' '}
                  features · {p.category}
                </p>
              </Link>
            </article>
          );
        })}
      </div>
    </main>
  );
}

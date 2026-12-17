'use client';

import Link from 'next/link';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef, type ComponentType } from 'react';
import {
  SiDjango,
  SiExpress,
  SiGooglemaps,
  SiJavascript,
  SiLeaflet,
  SiNextdotjs,
  SiPostgresql,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';
import { Braces } from 'lucide-react';
import { BIO } from '@/lib/profile';
import { PROJECTS } from '@/lib/projects';
import { topStack } from '@/lib/stack';
import { COPY } from '@/lib/copy';
import { Pattern } from './pattern';

/** First sentence of the bio. */
export const STATEMENT = BIO.split(/(?<=\.)\s/)[0];

const ICONS: Record<string, ComponentType<{ className?: string }>> = {
  'Next.js': SiNextdotjs,
  React: SiReact,
  'Tailwind CSS': SiTailwindcss,
  TypeScript: SiTypescript,
  'Django REST Framework': SiDjango,
  Express: SiExpress,
  'Google Maps API': SiGooglemaps,
  JavaScript: SiJavascript,
  Leaflet: SiLeaflet,
  PostgreSQL: SiPostgresql,
  PostGIS: SiPostgresql,
  Supabase: SiSupabase,
};

// Unrevealed words are pale; they darken to ink as the heading scrolls through.
const PALE = '#CFCBBF';
const INK = '#0F1A16';

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const color = useTransform(progress, range, [PALE, INK]);
  return (
    <motion.span data-word style={{ color }} className="inline-block motion-reduce:!text-ink">
      {word}&nbsp;
    </motion.span>
  );
}

const COLUMNS = [
  { title: 'What I do', body: COPY.whatIDo },
  { title: "Who it's for", body: COPY.whoItsFor },
  { title: 'What you get', body: COPY.whatYouGet, link: true },
];

export function Statement() {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.4'] });
  const words = STATEMENT.split(' ');
  const chips = topStack(PROJECTS, 7);

  return (
    <section aria-labelledby="statement-heading" className="relative overflow-hidden px-5 pb-10 pt-24 md:px-8 md:pt-32">
      <Pattern id="statement-ndop" className="pointer-events-none absolute -right-20 top-0 h-[640px] w-[60%] text-lime/40" />
      <h2
        id="statement-heading"
        ref={ref}
        className="relative max-w-[18ch] font-display text-[clamp(40px,6.4vw,96px)] font-semibold leading-[0.98] tracking-[-0.05em] text-ink"
      >
        {words.map((w, i) => (
          <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
        ))}
      </h2>

      <ul aria-label="Technologies across my projects" data-reveal className="relative mt-12 flex flex-wrap gap-2.5 max-md:grid max-md:grid-cols-2">
        {chips.map((c, i) => {
          const Icon = ICONS[c.tech] ?? Braces;
          return (
            <li
              key={c.tech}
              className={`${i === chips.length - 1 && chips.length % 2 ? 'max-md:col-span-2 ' : ''}flex items-center gap-2.5 rounded-full border border-hairline bg-white px-4 py-2.5 text-[15px] font-medium text-ink shadow-[0_1px_2px_rgba(20,55,43,0.06)] max-md:min-h-[52px] max-md:rounded-2xl max-md:px-3.5 max-md:py-2 max-md:text-[14px] max-md:leading-tight`}
            >
              <Icon className="h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
              {c.tech}
              <span className="ml-auto shrink-0 font-mono text-[12px] italic text-muted">
                {c.count}
                <span className="max-md:sr-only"> {c.count === 1 ? 'project' : 'projects'}</span>
              </span>
            </li>
          );
        })}
      </ul>

      <div className="relative mt-20 grid border-t border-ink/70 md:grid-cols-3">
        {COLUMNS.map((col, i) => (
          <div key={col.title} data-reveal className={`py-7 ${i < 2 ? 'border-hairline md:border-r md:pr-8' : ''} ${i > 0 ? 'md:pl-8' : ''}`}>
            <h3 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-ink">{col.title}</h3>
            <p className="mt-3 max-w-[38ch] text-[17px] leading-relaxed text-muted">
              {col.body}
              {col.link && (
                <>
                  {' '}
                  <Link href="/about" className="font-medium text-ink underline underline-offset-4 hover:text-leaf">
                    About me
                  </Link>
                </>
              )}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

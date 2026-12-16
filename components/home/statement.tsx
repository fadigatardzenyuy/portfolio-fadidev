'use client';

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef, useSyncExternalStore } from 'react';
import { BADGE, BIO, EXPERIENCE } from '@/lib/profile';
import { PROJECTS } from '@/lib/projects';
import { stackCounts } from '@/lib/stack';
import { bamendaTime } from '@/lib/time';
import { SectionLabel } from '@/components/site/section-label';

/** First sentence of the bio. */
export const STATEMENT = BIO.split(/(?<=\.)\s/)[0];

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span data-word style={{ opacity }} className="inline-block">
      {word}&nbsp;
    </motion.span>
  );
}

const subscribeClock = (cb: () => void) => {
  const id = window.setInterval(cb, 30_000);
  return () => window.clearInterval(id);
};

function BamendaClock() {
  const time = useSyncExternalStore(subscribeClock, () => bamendaTime(new Date()), () => '');
  return <span className="font-mono tabular-nums">{time}</span>;
}

export function Statement() {
  const reduced = useReducedMotion() ?? false;
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const words = STATEMENT.split(' ');
  const chips = stackCounts(PROJECTS);

  return (
    <section aria-labelledby="statement-heading" className="px-5 pb-10 pt-24 md:px-10 md:pt-36">
      <SectionLabel>Approach</SectionLabel>
      <h2
        id="statement-heading"
        ref={ref}
        className="mt-6 max-w-[17ch] font-display text-[clamp(40px,7vw,104px)] font-semibold leading-[0.98] tracking-[-0.045em] text-forest"
      >
        {reduced
          ? words.map((w, i) => (
              <span key={i} data-word className="inline-block">
                {w}&nbsp;
              </span>
            ))
          : words.map((w, i) => (
              <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
            ))}
      </h2>

      <ul aria-label="Technologies across my projects" className="mt-12 flex flex-wrap gap-2.5">
        {chips.map((c) => (
          <li key={c.tech} className="flex items-center gap-2 rounded-full border border-hairline bg-white px-4 py-2.5 text-sm font-medium text-ink">
            {c.tech}
            <span className="font-mono text-[11px] italic text-muted">
              {c.count} {c.count === 1 ? 'project' : 'projects'}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-20 grid border-t border-forest/80 md:grid-cols-3">
        <div className="border-hairline py-6 md:border-r md:pr-8">
          <h3 className="font-display text-xl font-semibold text-ink">Now</h3>
          <ul className="mt-3 space-y-2 text-muted">
            {EXPERIENCE.map((e) => (
              <li key={e.org}>
                {e.role}, {e.org.split(' — ')[0]}
              </li>
            ))}
          </ul>
        </div>
        <div className="border-hairline py-6 md:border-r md:px-8">
          <h3 className="font-display text-xl font-semibold text-ink">Based in</h3>
          <p className="mt-3 text-muted">
            {BADGE.location} · <BamendaClock />
          </p>
        </div>
        <div className="py-6 md:pl-8">
          <h3 className="font-display text-xl font-semibold text-ink">Open to</h3>
          <p className="mt-3 text-muted">{BADGE.availability}</p>
        </div>
      </div>
    </section>
  );
}

'use client';

import Image from 'next/image';
import { useState } from 'react';
import { BADGE } from '@/lib/profile';

type Props = {
  /** Controlled flip state. Leave undefined to let the card flip itself. */
  flipped?: boolean;
  onFlip?: () => void;
  className?: string;
};

// Decorative barcode: fixed bar widths so server and client render the same.
const BARS = [2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 1, 2, 3, 1];

/**
 * 2D ID badge (CR80 proportions). Used for the static tier, as the fallback when
 * WebGL fails, and scaled down on the résumé.
 */
export function BadgeCard({ flipped, onFlip, className = '' }: Props) {
  const [ownFlip, setOwnFlip] = useState(false);
  const isFlipped = flipped ?? ownFlip;

  const flip = () => {
    if (flipped === undefined) setOwnFlip((f) => !f);
    onFlip?.();
  };

  return (
    <div className={`relative aspect-[54/86] w-[260px] [perspective:1200px] ${className}`}>
      <button
        type="button"
        aria-label="Flip badge"
        aria-pressed={isFlipped}
        onClick={flip}
        className="absolute inset-0 rounded-[18px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      />
      <div
        className="pointer-events-none relative h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] [transform-style:preserve-3d] motion-reduce:transition-none"
        style={{ transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
      >
        {/* Front */}
        <div
          data-face="front"
          aria-hidden={isFlipped ? 'true' : undefined}
          className="absolute inset-0 flex flex-col rounded-[18px] border border-white/10 bg-[#1d1c22] p-3 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] [backface-visibility:hidden]"
        >
          <div aria-hidden="true" className="mx-auto mb-2 h-2 w-12 rounded-full bg-black/60 ring-1 ring-white/10" />
          <div className="relative h-[62%] overflow-hidden rounded-[12px]">
            <Image
              src="/badge/portrait.jpg"
              alt={BADGE.name}
              fill
              sizes="260px"
              className="object-cover object-[50%_20%]"
              priority
            />
          </div>
          <div className="mt-3 flex flex-1 flex-col px-1">
            <p className="font-display text-[22px] font-bold leading-none tracking-tight text-ink">{BADGE.name}</p>
            <p className="mt-1.5 text-[11px] leading-snug text-muted">{BADGE.role}</p>
            <div className="mt-auto flex items-end justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">{BADGE.studio}</span>
              <div aria-hidden="true" className="flex h-6 items-stretch gap-[1.5px] opacity-70">
                {BARS.map((w, i) => (
                  <span key={i} className="bg-ink" style={{ width: w }} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Back */}
        <div
          data-face="back"
          aria-hidden={isFlipped ? undefined : 'true'}
          className="absolute inset-0 flex flex-col rounded-[18px] border border-white/10 bg-[#1d1c22] p-5 [backface-visibility:hidden] [transform:rotateY(180deg)]"
        >
          <div aria-hidden="true" className="mx-auto mb-6 h-2 w-12 rounded-full bg-black/60 ring-1 ring-white/10" />
          <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-signal">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-signal" />
            Status
          </span>
          <p className="mt-3 font-display text-[26px] font-bold leading-[1.05] tracking-tight text-ink">
            {BADGE.availability}
          </p>
          <div className="mt-auto space-y-3 text-[13px]">
            <a
              href={`mailto:${BADGE.email}`}
              tabIndex={isFlipped ? 0 : -1}
              className="pointer-events-auto relative block font-mono text-ink underline decoration-white/20 underline-offset-4 hover:text-accent"
            >
              {BADGE.email}
            </a>
            <p className="text-muted">{BADGE.location}</p>
          </div>
        </div>
      </div>

    </div>
  );
}

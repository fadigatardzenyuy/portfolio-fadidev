'use client';

import { useProgress } from '@react-three/drei';

/**
 * "Loading the bay NN%" line, bottom-left. Purely decorative: the overlay
 * text is server-rendered and readable underneath the whole time.
 */
export function Loader({ ready }: { ready: boolean }) {
  const { progress, active } = useProgress();
  const done = ready && !active;
  const pct = done ? 100 : Math.min(99, Math.round(progress));

  return (
    <div
      aria-hidden
      className={`pointer-events-none fixed bottom-6 left-5 z-30 flex items-center gap-4 text-[11px] font-bold uppercase tracking-[0.3em] text-white/70 transition-opacity duration-700 md:left-10 ${done ? 'opacity-0' : 'opacity-100'}`}
    >
      <span>Loading the bay {String(pct).padStart(2, '0')}%</span>
      <span className="h-px w-32 bg-white/15">
        <span className="block h-px bg-white/80 transition-[width] duration-300" style={{ width: `${pct}%` }} />
      </span>
    </div>
  );
}

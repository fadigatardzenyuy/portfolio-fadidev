'use client';

import type { Stop } from '@/lib/world/stops';
import { WorldOverlay } from './world-overlay';
import { WorldSections } from './world-sections';
import { useScrollProgress } from './use-scroll-progress';

type Props = {
  stops: Stop[];
  latestPost?: { slug: string; title: string };
};

export function WorldPage({ stops, latestPost }: Props) {
  const { active } = useScrollProgress(stops.length);

  return (
    <main className="relative min-h-screen bg-[#05070f] text-white">
      {/* canvas mounts here (Task 5) */}
      <WorldOverlay active={active} stops={stops} />
      <WorldSections stops={stops} latestPost={latestPost} />
    </main>
  );
}

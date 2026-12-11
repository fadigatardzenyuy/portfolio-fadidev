'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useLenis } from 'lenis/react';
import dynamic from 'next/dynamic';
import type { Stop } from '@/lib/world/stops';
import { detectCaps, pickTier, type Tier } from '@/lib/world/tier';

let cachedTier: Tier | null = null;
const getTier = () => (cachedTier ??= pickTier(detectCaps()));
const noopSubscribe = () => () => {};
import { WorldOverlay } from './world-overlay';
import { WorldSections } from './world-sections';
import { useScrollProgress } from './use-scroll-progress';

const WorldCanvas = dynamic(() => import('./world-canvas'), { ssr: false });
// The loader uses drei's useProgress, which pulls in three.js: keep it out of the first load.
const Loader = dynamic(() => import('./loader').then((m) => m.Loader), { ssr: false });

type Props = {
  stops: Stop[];
  latestPost?: { slug: string; title: string };
};

export function WorldPage({ stops, latestPost }: Props) {
  const { progressRef, active } = useScrollProgress(stops.length);
  // null on the server; detected once on the client.
  const tier = useSyncExternalStore<Tier | null>(noopSubscribe, getTier, () => null);
  const activeRef = useRef(-1);
  const [ready, setReady] = useState(false);
  const markReady = useCallback(() => setReady(true), []);
  const lenis = useLenis();
  const goTo = useCallback(
    (slug: string) => {
      if (lenis) lenis.scrollTo(`#${slug}`, { duration: 1.6 });
      else document.getElementById(slug)?.scrollIntoView({ behavior: 'smooth' });
    },
    [lenis],
  );

  useEffect(() => {
    activeRef.current = stops[active]?.kind === 'project' ? active - 1 : -1;
  }, [active, stops]);

  return (
    <main className="relative min-h-screen bg-[#05070f] text-white">
      {tier && <WorldCanvas stops={stops} progressRef={progressRef} activeRef={activeRef} tier={tier} onSelect={goTo} onReady={markReady} />}
      {tier && tier !== 'static' && <Loader ready={ready} />}
      <WorldOverlay active={active} stops={stops} />
      <WorldSections stops={stops} latestPost={latestPost} />
    </main>
  );
}

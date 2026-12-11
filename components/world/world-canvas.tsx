'use client';

import { Component, Suspense, useEffect, useState, type ReactNode } from 'react';
import Image from 'next/image';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import type { Stop } from '@/lib/world/stops';
import type { Tier } from '@/lib/world/tier';
import { SkyAndSea } from './scene/sky-and-sea';
import { CameraRig } from './scene/camera-rig';
import { Mountain } from './scene/mountain';
import { Wordmark } from './scene/wordmark';
import { HubAndLines } from './scene/hub-and-lines';
import { SUN_DIR } from './scene/shared';
import { landmarkFor } from './scene/landmarks';
import { Effects } from './scene/effects';
import { landmarkPosition } from '@/lib/world/camera-path';

export type WorldCanvasProps = {
  stops: Stop[];
  progressRef: { current: number };
  /** Index of the active project (0-based), or -1 at intro/contact. */
  activeRef: { current: number };
  tier: Tier;
  /** Called with a project slug when its landmark is clicked. */
  onSelect?: (slug: string) => void;
  /** Called once the first frame has rendered. */
  onReady?: () => void;
};

export class CanvasErrorBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/** Tells the page the scene has settled (here: given up), so the loader hides. */
function Settled({ onSettled }: { onSettled?: () => void }) {
  useEffect(() => {
    onSettled?.();
  }, [onSettled]);
  return null;
}

export function StaticFallback() {
  return (
    <div className="fixed inset-0 -z-0">
      <Image src="/world/fallback.jpg" alt="Mount Cameroon at dusk over the Atlantic" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
    </div>
  );
}

function Landmarks({ stops, activeRef, tier, onSelect }: Pick<WorldCanvasProps, 'stops' | 'activeRef' | 'tier' | 'onSelect'>) {
  const projects = stops.filter((s) => s.kind === 'project');
  return (
    <>
      {projects.map((stop, i) => {
        const Landmark = landmarkFor(stop.slug!);
        const [x, y, z] = landmarkPosition(i, projects.length);
        return (
          <group key={stop.id} position={[x, y, z]} rotation-y={Math.atan2(-x, -z)}>
            <Landmark index={i} activeRef={activeRef} tier={tier} onSelect={() => onSelect?.(stop.slug!)} />
          </group>
        );
      })}
    </>
  );
}

export default function WorldCanvas({ stops, progressRef, activeRef, tier, onSelect, onReady }: WorldCanvasProps) {
  const [lost, setLost] = useState(false);
  const fallback = (
    <>
      <StaticFallback />
      <Settled onSettled={onReady} />
    </>
  );
  if (tier === 'static' || lost) return fallback;

  return (
    <CanvasErrorBoundary fallback={fallback}>
      <div className="fixed inset-0 z-0" style={{ touchAction: 'pan-y' }}>
        <Canvas
          dpr={tier === 'lite' ? [1, 1.5] : [1, 2]}
          camera={{ fov: 45, near: 0.1, far: 2000, position: [0, 6, 42] }}
          gl={{ antialias: tier === 'full', powerPreference: 'high-performance', preserveDrawingBuffer: process.env.NODE_ENV !== 'production' }}
          onCreated={({ gl }) => {
            gl.toneMapping = THREE.ACESFilmicToneMapping;
            gl.domElement.addEventListener('webglcontextlost', () => setLost(true));
            requestAnimationFrame(() => onReady?.());
          }}
        >
          <Suspense fallback={null}>
            <fog attach="fog" args={['#8a5a62', 70, 380]} />
            <ambientLight color="#b08aa0" intensity={0.55} />
            <hemisphereLight args={['#6a4f7c', '#0B1630', 1.1]} />
            <directionalLight position={[0, 20, 60]} color="#E76F51" intensity={0.6} />
            <directionalLight position={SUN_DIR.clone().multiplyScalar(200).toArray()} color="#F4A259" intensity={2.4} />
            <SkyAndSea tier={tier} />
            <Mountain tier={tier} />
            <Suspense fallback={null}>
              <Wordmark />
            </Suspense>
            <HubAndLines count={stops.length - 2} activeRef={activeRef} />
            <Landmarks stops={stops} activeRef={activeRef} tier={tier} onSelect={onSelect} />
            {tier === 'full' && <Effects />}
            <CameraRig stops={stops} progressRef={progressRef} tier={tier} />
          </Suspense>
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}

'use client';

import { Component, Suspense, useState, type ReactNode } from 'react';
import Image from 'next/image';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import type { Stop } from '@/lib/world/stops';
import type { Tier } from '@/lib/world/tier';
import { SkyAndSea } from './scene/sky-and-sea';
import { CameraRig } from './scene/camera-rig';

export type WorldCanvasProps = {
  stops: Stop[];
  progressRef: { current: number };
  /** Index of the active project (0-based), or -1 at intro/contact. */
  activeRef: { current: number };
  tier: Tier;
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

export function StaticFallback() {
  return (
    <div className="fixed inset-0 -z-0">
      <Image src="/world/fallback.jpg" alt="Mount Cameroon at dusk over the Atlantic" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
    </div>
  );
}

export default function WorldCanvas({ stops, progressRef, activeRef, tier }: WorldCanvasProps) {
  const [lost, setLost] = useState(false);
  if (tier === 'static' || lost) return <StaticFallback />;

  return (
    <CanvasErrorBoundary fallback={<StaticFallback />}>
      <div className="fixed inset-0 z-0" style={{ touchAction: 'pan-y' }}>
        <Canvas
          dpr={tier === 'lite' ? [1, 1.5] : [1, 2]}
          camera={{ fov: 45, near: 0.1, far: 2000, position: [0, 6, 42] }}
          gl={{ antialias: tier === 'full', powerPreference: 'high-performance', preserveDrawingBuffer: process.env.NODE_ENV !== 'production' }}
          onCreated={({ gl }) => {
            gl.toneMapping = THREE.ACESFilmicToneMapping;
            gl.domElement.addEventListener('webglcontextlost', () => setLost(true));
          }}
        >
          <Suspense fallback={null}>
            <SkyAndSea tier={tier} />
            <CameraRig stops={stops} progressRef={progressRef} tier={tier} />
          </Suspense>
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}

'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PALETTE } from '@/lib/world/palette';
import type { LandmarkProps } from './types';
import { useLandmark } from './use-landmark';

const TERRACES = [
  { size: 7.5, y: 0.35, color: '#2c3b2a' },
  { size: 5.8, y: 1.05, color: '#34472f' },
  { size: 4.1, y: 1.75, color: '#3d5434' },
  { size: 2.4, y: 2.45, color: '#47613a' },
];
const H = 0.7;

/** CamLand: terraced highland plot whose land parcels light up in sequence. */
export function CamLand(props: LandmarkProps) {
  const { group, activation, handlers } = useLandmark(props);
  const parcels = useRef<THREE.Mesh[]>([]);

  const parcelSpecs = useMemo(
    () =>
      TERRACES.flatMap((t, ti) => {
        const n = ti === 3 ? 1 : 3;
        const cell = t.size / n;
        return Array.from({ length: n * n }, (_, j) => ({
          x: -t.size / 2 + cell * ((j % n) + 0.5),
          z: -t.size / 2 + cell * (Math.floor(j / n) + 0.5),
          y: t.y + H / 2 + 0.01,
          cell: cell * 0.86,
          order: ti * 9 + j,
        }));
      }),
    [],
  );

  useFrame(({ clock }) => {
    const k = activation.current;
    const t = clock.elapsedTime;
    parcels.current.forEach((m, i) => {
      if (!m) return;
      const wave = 0.5 + 0.5 * Math.sin(t * 2.2 - parcelSpecs[i].order * 0.45);
      (m.material as THREE.MeshBasicMaterial).opacity = 0.06 + k * (0.15 + wave * 0.6);
    });
  });

  return (
    <group ref={group} {...handlers}>
      {TERRACES.map((t) => (
        <group key={t.size} position={[0, t.y, 0]}>
          <mesh>
            <boxGeometry args={[t.size, H, t.size]} />
            <meshStandardMaterial color={t.color} emissive={t.color} emissiveIntensity={0.55} roughness={0.9} />
          </mesh>
          <lineSegments>
            <edgesGeometry args={[new THREE.BoxGeometry(t.size, H, t.size)]} />
            <lineBasicMaterial color={PALETTE.accent} transparent opacity={0.7} toneMapped={false} />
          </lineSegments>
        </group>
      ))}
      {parcelSpecs.map((p, i) => (
        <mesh
          key={i}
          ref={(m) => {
            if (m) parcels.current[i] = m;
          }}
          position={[p.x, p.y, p.z]}
          rotation-x={-Math.PI / 2}
        >
          <planeGeometry args={[p.cell, p.cell]} />
          <meshBasicMaterial color={PALETTE.accent} transparent opacity={0.06} depthWrite={false} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

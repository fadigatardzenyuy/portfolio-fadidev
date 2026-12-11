'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import { PALETTE } from '@/lib/world/palette';
import type { LandmarkProps } from './types';
import { useLandmark } from './use-landmark';

const ROUTE = new THREE.CatmullRomCurve3([
  new THREE.Vector3(-5.5, 0.4, 2.5),
  new THREE.Vector3(-2.5, 1.6, -1.5),
  new THREE.Vector3(1, 0.9, 1.8),
  new THREE.Vector3(4, 2.2, -1),
  new THREE.Vector3(5.8, 0.5, 2),
]);
const WAYPOINTS = [0, 0.33, 0.66, 1];

/** GlobalTrack: a parcel travelling a route across the water, past waypoint buoys. */
export function GlobalTrack(props: LandmarkProps) {
  const { group, activation, handlers } = useLandmark(props);
  const parcel = useRef<THREE.Mesh>(null);
  const buoys = useRef<THREE.MeshBasicMaterial[]>([]);
  const u = useRef(0);
  const points = useMemo(() => ROUTE.getPoints(80), []);
  const buoyPos = useMemo(() => WAYPOINTS.map((w) => ROUTE.getPointAt(w)), []);

  useFrame((_, dt) => {
    const k = activation.current;
    u.current = (u.current + dt * (0.05 + k * 0.12)) % 1;
    const p = ROUTE.getPointAt(u.current);
    parcel.current?.position.set(p.x, p.y + 0.35, p.z);
    parcel.current?.rotation.set(0, u.current * Math.PI * 4, 0);
    buoys.current.forEach((m, i) => {
      if (!m) return;
      const near = Math.abs(u.current - WAYPOINTS[i]) < 0.06 ? 1 : 0;
      m.color.set(near && k > 0.3 ? PALETTE.horizon : PALETTE.accent);
    });
  });

  return (
    <group ref={group} {...handlers}>
      <Line points={points} color={PALETTE.accent} lineWidth={2.5} dashed dashSize={0.5} gapSize={0.25} toneMapped={false} />
      {buoyPos.map((p, i) => (
        <group key={i} position={[p.x, 0, p.z]}>
          <mesh position={[0, 0.3, 0]}>
            <cylinderGeometry args={[0.18, 0.28, 0.6, 12]} />
            <meshStandardMaterial color="#e9e2f0" emissive="#3a3560" emissiveIntensity={0.6} roughness={0.6} />
          </mesh>
          <mesh position={[0, 0.75, 0]}>
            <sphereGeometry args={[0.16, 12, 12]} />
            <meshBasicMaterial
              ref={(m) => {
                if (m) buoys.current[i] = m;
              }}
              color={PALETTE.accent}
              toneMapped={false}
            />
          </mesh>
          <mesh position={[0, (p.y + 0.75) / 2, 0]}>
            <cylinderGeometry args={[0.015, 0.015, p.y, 4]} />
            <meshBasicMaterial color={PALETTE.accent} transparent opacity={0.35} />
          </mesh>
        </group>
      ))}
      <mesh ref={parcel}>
        <boxGeometry args={[0.55, 0.45, 0.55]} />
        <meshStandardMaterial color={PALETTE.horizon} emissive={PALETTE.horizon} emissiveIntensity={0.6} />
      </mesh>
      <mesh position={[0, 1.4, 0]} visible={false}>
        <boxGeometry args={[12, 3, 6]} />
      </mesh>
    </group>
  );
}

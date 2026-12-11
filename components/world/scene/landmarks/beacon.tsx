'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PALETTE } from '@/lib/world/palette';
import type { LandmarkProps } from './types';
import { useLandmark } from './use-landmark';

/** Generic landmark for projects without a bespoke one. */
export function Beacon(props: LandmarkProps) {
  const { group, activation, handlers } = useLandmark(props);
  const top = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (top.current) top.current.scale.setScalar(1 + activation.current * 0.4 * (1 + Math.sin(clock.elapsedTime * 3)));
  });

  return (
    <group ref={group} {...handlers}>
      <mesh position={[0, 1, 0]}>
        <cylinderGeometry args={[0.4, 0.8, 2, 16]} />
        <meshStandardMaterial color="#26263a" />
      </mesh>
      <mesh ref={top} position={[0, 2.4, 0]}>
        <sphereGeometry args={[0.45, 16, 16]} />
        <meshBasicMaterial color={PALETTE.accent} toneMapped={false} />
      </mesh>
    </group>
  );
}

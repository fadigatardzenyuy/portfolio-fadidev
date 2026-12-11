'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { LandmarkProps } from './types';
import { useLandmark } from './use-landmark';

const WARM = '#ffb36b';

/** Roxy Puppy Club: a little shore kiosk with a warm lantern. */
export function Roxy(props: LandmarkProps) {
  const { group, activation, handlers } = useLandmark(props);
  const lantern = useRef<THREE.MeshBasicMaterial>(null);
  const light = useRef<THREE.PointLight>(null);

  useFrame(({ clock }) => {
    const k = activation.current;
    const pulse = 0.75 + 0.25 * Math.sin(clock.elapsedTime * (2 + k * 3));
    if (light.current) light.current.intensity = (6 + k * 18) * pulse;
    if (lantern.current) lantern.current.color.set(WARM).multiplyScalar(1 + k * pulse);
  });

  return (
    <group ref={group} {...handlers}>
      {/* sandy islet */}
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[4.2, 4.8, 0.6, 40]} />
        <meshStandardMaterial color="#8a6a4e" roughness={1} />
      </mesh>
      {/* kiosk */}
      <mesh position={[0, 1.55, 0]}>
        <boxGeometry args={[2.6, 2.2, 2]} />
        <meshStandardMaterial color="#efe3d3" roughness={0.8} />
      </mesh>
      <mesh position={[0, 1.3, 1.01]}>
        <planeGeometry args={[1.6, 1.1]} />
        <meshBasicMaterial color={WARM} toneMapped={false} />
      </mesh>
      {/* striped awning */}
      {[-1, -0.5, 0, 0.5, 1].map((x, i) => (
        <mesh key={x} position={[x * 1.2, 2.75, 1.25]} rotation-x={0.45}>
          <boxGeometry args={[0.52, 0.06, 1.1]} />
          <meshStandardMaterial color={i % 2 ? '#f6efe6' : '#E76F51'} />
        </mesh>
      ))}
      <mesh position={[0, 2.95, 0]}>
        <boxGeometry args={[2.9, 0.15, 2.3]} />
        <meshStandardMaterial color="#3a2b2b" />
      </mesh>
      {/* lantern post */}
      <mesh position={[2.3, 1.4, 1]}>
        <cylinderGeometry args={[0.05, 0.05, 2.4, 6]} />
        <meshStandardMaterial color="#2a2a33" />
      </mesh>
      <mesh position={[2.3, 2.7, 1]}>
        <sphereGeometry args={[0.28, 16, 16]} />
        <meshBasicMaterial ref={lantern} color={WARM} toneMapped={false} />
      </mesh>
      <pointLight ref={light} position={[2.3, 2.7, 1.2]} color={WARM} intensity={6} distance={12} decay={2} />
    </group>
  );
}

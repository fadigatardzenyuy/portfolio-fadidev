'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { QuadraticBezierLine } from '@react-three/drei';
import * as THREE from 'three';
import { landmarkPosition } from '@/lib/world/camera-path';
import { PALETTE } from '@/lib/world/palette';

type Props = { count: number; activeRef: { current: number } };

const HUB: [number, number, number] = [0, 0.8, 0];

type LineHandle = { material: THREE.ShaderMaterial & { dashOffset: number; opacity: number; linewidth: number } };

/** Central studio hub, linked to every landmark by indigo light-lines. */
export function HubAndLines({ count, activeRef }: Props) {
  const ring = useRef<THREE.Mesh>(null);
  const lines = useRef<(LineHandle | null)[]>([]);

  useFrame((_, dt) => {
    if (ring.current) ring.current.rotation.z += dt * 0.4;
    lines.current.forEach((line, i) => {
      if (!line) return;
      const active = activeRef.current === i;
      line.material.dashOffset -= dt * (active ? 2.4 : 0.8);
      line.material.opacity = THREE.MathUtils.lerp(line.material.opacity, active ? 1 : 0.45, 0.08);
    });
  });

  return (
    <group>
      {/* hub: floating platform with a spinning ring and a glowing core */}
      <mesh position={[0, 0.25, 0]}>
        <cylinderGeometry args={[2.2, 2.6, 0.5, 48]} />
        <meshStandardMaterial color="#2a2840" emissive={PALETTE.accent} emissiveIntensity={0.25} metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh ref={ring} position={[0, 2.4, 0]} rotation-x={Math.PI / 2.4}>
        <torusGeometry args={[1.5, 0.06, 12, 96]} />
        <meshBasicMaterial color={PALETTE.accent} toneMapped={false} />
      </mesh>
      <mesh position={[0, 2.4, 0]}>
        <icosahedronGeometry args={[0.55, 1]} />
        <meshStandardMaterial color="#ffffff" emissive={PALETTE.accent} emissiveIntensity={2.2} flatShading />
      </mesh>

      {Array.from({ length: count }, (_, i) => {
        const end = landmarkPosition(i, count);
        const mid: [number, number, number] = [end[0] * 0.5, 5, end[2] * 0.5];
        return (
          <QuadraticBezierLine
            key={i}
            ref={(el) => {
              lines.current[i] = el as unknown as LineHandle | null;
            }}
            start={HUB}
            end={[end[0], 0.8, end[2]]}
            mid={mid}
            color={PALETTE.accent}
            lineWidth={2}
            dashed
            dashScale={2}
            dashSize={1.2}
            gapSize={0.6}
            transparent
            opacity={0.45}
            toneMapped={false}
          />
        );
      })}
    </group>
  );
}

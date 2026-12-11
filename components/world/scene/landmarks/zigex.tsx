'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PALETTE } from '@/lib/world/palette';
import type { LandmarkProps } from './types';
import { useLandmark } from './use-landmark';

const STUDENT = new THREE.Color(PALETTE.accent);
const COMPANY = new THREE.Color(PALETTE.horizon);

function seededRandom(seed: number) {
  let state = seed;
  return () => (state = (state * 16807) % 2147483647) / 2147483647;
}

/** Zigex: a cloud of students and companies that snap into matched pairs. */
export function Zigex(props: LandmarkProps) {
  const { group, activation, handlers } = useLandmark(props);
  const pairs = props.tier === 'lite' ? 8 : 30;
  const nodes = useRef<THREE.InstancedMesh>(null);
  const links = useRef<THREE.LineSegments>(null);

  const data = useMemo(() => {
    const rand = seededRandom(7);
    const point = () =>
      new THREE.Vector3((rand() - 0.5) * 7, 1.2 + rand() * 4.5, (rand() - 0.5) * 5);
    return Array.from({ length: pairs }, () => {
      const a = point();
      const b = point();
      const mid = a.clone().add(b).multiplyScalar(0.5);
      const dir = b.clone().sub(a).normalize().multiplyScalar(0.35);
      return { a, b, aMatched: mid.clone().sub(dir), bMatched: mid.clone().add(dir), phase: rand() * Math.PI * 2 };
    });
  }, [pairs]);

  const linePositions = useMemo(() => new Float32Array(pairs * 6), [pairs]);
  const tmp = useMemo(() => ({ m: new THREE.Matrix4(), p: new THREE.Vector3(), q: new THREE.Vector3() }), []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const k = activation.current;
    const mesh = nodes.current;
    if (!mesh) return;
    data.forEach((d, i) => {
      const bob = Math.sin(t * 0.8 + d.phase) * 0.15;
      tmp.p.copy(d.a).lerp(d.aMatched, k);
      tmp.p.y += bob;
      tmp.q.copy(d.b).lerp(d.bMatched, k);
      tmp.q.y += bob;
      mesh.setMatrixAt(i * 2, tmp.m.makeTranslation(tmp.p.x, tmp.p.y, tmp.p.z));
      mesh.setMatrixAt(i * 2 + 1, tmp.m.makeTranslation(tmp.q.x, tmp.q.y, tmp.q.z));
      linePositions.set([tmp.p.x, tmp.p.y, tmp.p.z, tmp.q.x, tmp.q.y, tmp.q.z], i * 6);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (links.current) {
      links.current.geometry.attributes.position.needsUpdate = true;
      (links.current.material as THREE.LineBasicMaterial).opacity = 0.08 + k * 0.8;
    }
  });

  return (
    <group ref={group} {...handlers}>
      <instancedMesh
        ref={(m) => {
          nodes.current = m;
          if (m) for (let i = 0; i < pairs * 2; i++) m.setColorAt(i, i % 2 ? COMPANY : STUDENT);
        }}
        args={[undefined, undefined, pairs * 2]}
      >
        <icosahedronGeometry args={[0.16, 1]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
      <lineSegments ref={links}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#c7c8ff" transparent opacity={0.08} toneMapped={false} />
      </lineSegments>
      {/* invisible hit area so the sparse cloud is easy to hover/click */}
      <mesh position={[0, 3.4, 0]} visible={false}>
        <boxGeometry args={[7.5, 5, 5.5]} />
      </mesh>
    </group>
  );
}

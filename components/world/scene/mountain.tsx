'use client';

import { useMemo } from 'react';
import * as THREE from 'three';
import { SimplexNoise } from 'three/examples/jsm/math/SimplexNoise.js';
import type { Tier } from '@/lib/world/tier';

/** Deterministic PRNG so the mountain is identical on every visit. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const CENTER = new THREE.Vector2(-20, -240);
const PEAK = 58;
const HALF_LEN = 200; // Mount Cameroon is a long SW–NE massif, not a lone cone
const HALF_WIDTH = 90;

export function Mountain({ tier }: { tier: Tier }) {
  const geometry = useMemo(() => {
    const noise = new SimplexNoise({ random: mulberry32(4040) });
    const seg = tier === 'lite' ? 120 : 220;
    const geo = new THREE.PlaneGeometry(HALF_LEN * 2.4, HALF_WIDTH * 2.6, seg, Math.round(seg / 2));
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const colors = new Float32Array(pos.count * 3);
    const low = new THREE.Color('#2a2234');
    const high = new THREE.Color('#4a3a4f');
    const c = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      // slight rotation of the ridge axis
      const rx = x * 0.96 + z * 0.28;
      const rz = -x * 0.28 + z * 0.96;
      const r = Math.hypot(rx / HALF_LEN, rz / HALF_WIDTH);
      const base = Math.pow(Math.max(0, 1 - r), 1.35);
      const ridges = noise.noise(x * 0.02, z * 0.02) * 0.45 + noise.noise(x * 0.06, z * 0.06) * 0.12;
      const crater = Math.exp(-((rx + 8) ** 2 + rz ** 2) / 60) * 3;
      const y = PEAK * base * (1 + ridges * 0.22) - crater * base - 2;
      pos.setY(i, y);
      c.copy(low).lerp(high, THREE.MathUtils.clamp(y / PEAK, 0, 1));
      colors.set([c.r, c.g, c.b], i * 3);
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    return geo;
  }, [tier]);

  return (
    <mesh geometry={geometry} position={[CENTER.x, 0, CENTER.y]}>
      <meshStandardMaterial vertexColors roughness={0.92} metalness={0} />
    </mesh>
  );
}

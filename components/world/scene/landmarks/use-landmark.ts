'use client';

import { useRef, useState } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import type { LandmarkProps } from './types';

/**
 * Shared behaviour: hover scale, pointer cursor, click to select, and an
 * eased 0..1 `activation` value (ref) that each landmark uses to animate.
 */
export function useLandmark({ index, activeRef, onSelect }: LandmarkProps) {
  const group = useRef<THREE.Group>(null);
  const activation = useRef(0);
  const [hovered, setHovered] = useState(false);

  useFrame((_, dt) => {
    const goal = activeRef.current === index ? 1 : 0;
    activation.current = THREE.MathUtils.damp(activation.current, goal, 3, dt);
    if (group.current) {
      const s = THREE.MathUtils.damp(group.current.scale.x, hovered ? 1.06 : 1, 8, dt);
      group.current.scale.setScalar(s);
    }
  });

  const handlers = {
    onPointerOver: (e: ThreeEvent<PointerEvent>) => {
      e.stopPropagation();
      setHovered(true);
      document.body.style.cursor = 'pointer';
    },
    onPointerOut: () => {
      setHovered(false);
      document.body.style.cursor = '';
    },
    onClick: (e: ThreeEvent<MouseEvent>) => {
      e.stopPropagation();
      onSelect();
    },
  };

  return { group, activation, handlers };
}

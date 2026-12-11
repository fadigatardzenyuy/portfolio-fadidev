'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { poseAt } from '@/lib/world/camera-path';
import type { Stop } from '@/lib/world/stops';
import type { Tier } from '@/lib/world/tier';

type Props = {
  stops: Stop[];
  progressRef: { current: number };
  tier: Tier;
};

const MAX_AZIMUTH = THREE.MathUtils.degToRad(25);
const MAX_POLAR = THREE.MathUtils.degToRad(10);

export function CameraRig({ stops, progressRef, tier }: Props) {
  const { camera, gl } = useThree();
  const pos = useMemo(() => new THREE.Vector3(...poseAt(progressRef.current, stops).position), []); // eslint-disable-line react-hooks/exhaustive-deps
  const target = useMemo(() => new THREE.Vector3(...poseAt(progressRef.current, stops).target), []); // eslint-disable-line react-hooks/exhaustive-deps
  const goalPos = useMemo(() => new THREE.Vector3(), []);
  const goalTarget = useMemo(() => new THREE.Vector3(), []);
  const offset = useMemo(() => new THREE.Vector3(), []);
  const spherical = useMemo(() => new THREE.Spherical(), []);
  const orbit = useRef({ az: 0, polar: 0, dragging: false, lastX: 0, lastY: 0 });
  const lastStop = useRef(-1);

  // Drag-to-orbit (full tier only). Pointer events only reach the canvas in
  // empty areas because the HTML sections are pointer-events-none.
  useEffect(() => {
    if (tier !== 'full') return;
    const el = gl.domElement;
    const o = orbit.current;
    const down = (e: PointerEvent) => {
      o.dragging = true;
      o.lastX = e.clientX;
      o.lastY = e.clientY;
    };
    const move = (e: PointerEvent) => {
      if (!o.dragging) return;
      o.az = THREE.MathUtils.clamp(o.az - (e.clientX - o.lastX) * 0.004, -MAX_AZIMUTH, MAX_AZIMUTH);
      o.polar = THREE.MathUtils.clamp(o.polar - (e.clientY - o.lastY) * 0.003, -MAX_POLAR, MAX_POLAR);
      o.lastX = e.clientX;
      o.lastY = e.clientY;
    };
    const up = () => (o.dragging = false);
    el.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    return () => {
      el.removeEventListener('pointerdown', down);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
  }, [gl, tier]);

  useFrame((state, dt) => {
    const k = 1 - Math.pow(0.0001, dt); // frame-rate independent ~0.08 at 60fps
    const pose = poseAt(progressRef.current, stops);
    goalPos.set(...pose.position);
    goalTarget.set(...pose.target);

    const o = orbit.current;
    const stopNow = Math.round(progressRef.current * (stops.length - 1));
    if (stopNow !== lastStop.current) {
      lastStop.current = stopNow;
      o.dragging = false;
    }
    if (!o.dragging) {
      o.az *= 1 - k;
      o.polar *= 1 - k;
    }

    if (tier === 'full') {
      goalPos.x += state.pointer.x * 0.6;
      goalPos.y += state.pointer.y * 0.35;
    }

    pos.lerp(goalPos, k);
    target.lerp(goalTarget, k);

    offset.copy(pos).sub(target);
    spherical.setFromVector3(offset);
    spherical.theta += o.az;
    spherical.phi = THREE.MathUtils.clamp(spherical.phi + o.polar, 0.2, Math.PI / 2 - 0.02);
    offset.setFromSpherical(spherical);

    camera.position.copy(target).add(offset);
    camera.lookAt(target);
  });

  return null;
}

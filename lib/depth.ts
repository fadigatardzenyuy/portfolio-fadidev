import { tiltFromPointer } from './motion';

type Rect = { left: number; top: number; width: number; height: number };

const clampUnit = (v: number) => Math.max(-1, Math.min(1, v));
const round = (v: number) => Math.round(v * 100) / 100 || 0;

/**
 * Parallax offset for one layer of the 3D hero. Positive depth moves with the
 * pointer (closer to the viewer), negative depth moves against it (further back).
 */
export function depthOffset(px: number, py: number, rect: Rect, depth: number, maxPx: number): { x: number; y: number } {
  if (!rect.width || !rect.height) return { x: 0, y: 0 };
  const nx = clampUnit(((px - rect.left) / rect.width) * 2 - 1);
  const ny = clampUnit(((py - rect.top) / rect.height) * 2 - 1);
  return { x: round(nx * depth * maxPx), y: round(ny * depth * maxPx) };
}

/** Stage tilt toward the pointer, in degrees. */
export function tilt(px: number, py: number, rect: Rect, maxDeg: number): { rotateX: number; rotateY: number } {
  return tiltFromPointer(px, py, rect, maxDeg);
}

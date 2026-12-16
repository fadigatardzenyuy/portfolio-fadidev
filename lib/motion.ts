/** Spec easing curve: cubic-bezier(0.16, 1, 0.3, 1). */
export const EASE = [0.16, 1, 0.3, 1] as const;

type Rect = { left: number; top: number; width: number; height: number };

const clampUnit = (v: number) => Math.max(-1, Math.min(1, v));

/**
 * Card tilt toward the pointer, in degrees. Right edge turns +max around Y,
 * top edge tilts back +max around X. Flat when reduced motion is on.
 */
export function tiltFromPointer(
  px: number,
  py: number,
  rect: Rect,
  max = 8,
  reduced = false,
): { rotateX: number; rotateY: number } {
  if (reduced || rect.width === 0 || rect.height === 0) return { rotateX: 0, rotateY: 0 };
  const nx = clampUnit(((px - rect.left) / rect.width) * 2 - 1);
  const ny = clampUnit(((py - rect.top) / rect.height) * 2 - 1);
  // `|| 0` turns -0 into 0 so callers can compare plainly.
  return { rotateX: -ny * max || 0, rotateY: nx * max || 0 };
}

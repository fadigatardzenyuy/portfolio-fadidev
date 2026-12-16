import { describe, expect, it } from 'vitest';
import { EASE, tiltFromPointer } from './motion';

const rect = { left: 0, top: 0, width: 200, height: 100 };

describe('tiltFromPointer', () => {
  it('is flat at the centre', () => {
    expect(tiltFromPointer(100, 50, rect)).toEqual({ rotateX: 0, rotateY: 0 });
  });
  it('turns toward the right edge by the max', () => {
    expect(tiltFromPointer(200, 50, rect).rotateY).toBe(8);
  });
  it('tilts back at the top edge', () => {
    expect(tiltFromPointer(100, 0, rect).rotateX).toBe(8);
  });
  it('is flat under reduced motion', () => {
    expect(tiltFromPointer(200, 0, rect, 8, true)).toEqual({ rotateX: 0, rotateY: 0 });
  });
  it('clamps pointers far outside the card', () => {
    const t = tiltFromPointer(9999, -9999, rect);
    expect(Math.abs(t.rotateY)).toBeLessThanOrEqual(8);
    expect(Math.abs(t.rotateX)).toBeLessThanOrEqual(8);
  });
});

it('uses the spec easing curve', () => {
  expect(EASE).toEqual([0.16, 1, 0.3, 1]);
});

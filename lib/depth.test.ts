import { describe, expect, it } from 'vitest';
import { depthOffset, tilt } from './depth';

const rect = { left: 0, top: 0, width: 200, height: 100 };

describe('depthOffset', () => {
  it('is zero at the centre', () => {
    expect(depthOffset(100, 50, rect, 1, 30)).toEqual({ x: 0, y: 0 });
  });
  it('moves with the pointer for positive depth and against it for negative depth', () => {
    expect(depthOffset(200, 100, rect, 1, 30)).toEqual({ x: 30, y: 30 });
    expect(depthOffset(200, 100, rect, -0.5, 30)).toEqual({ x: -15, y: -15 });
  });
  it('clamps pointers outside the stage', () => {
    expect(depthOffset(9999, -9999, rect, 1, 30)).toEqual({ x: 30, y: -30 });
  });
});

describe('tilt', () => {
  it('turns toward the pointer up to the max angle', () => {
    expect(tilt(100, 50, rect, 6)).toEqual({ rotateX: 0, rotateY: 0 });
    expect(tilt(200, 50, rect, 6).rotateY).toBe(6);
    expect(tilt(100, 0, rect, 6).rotateX).toBe(6);
  });
});

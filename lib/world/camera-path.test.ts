import { describe, expect, it } from 'vitest';
import { fovForAspect, landmarkPosition, poseAt, poseForStop } from './camera-path';
import { buildStops } from './stops';

const projects = (n: number) => Array.from({ length: n }, (_, i) => ({ slug: `p${i}` }));

describe('poseAt', () => {
  const stops = buildStops(projects(4));

  it('matches the first and last stop poses at the ends', () => {
    expect(poseAt(0, stops)).toEqual(poseForStop(stops[0], 4));
    expect(poseAt(1, stops)).toEqual(poseForStop(stops.at(-1)!, 4));
  });

  it.each([2, 6])('never produces NaN with %i stops', (count) => {
    const s = buildStops(projects(count - 2));
    for (const p of [0, 0.13, 0.5, 0.999, 1]) {
      const pose = poseAt(p, s);
      for (const v of [...pose.position, ...pose.target]) expect(Number.isNaN(v)).toBe(false);
    }
  });
});

describe('landmarkPosition', () => {
  it.each([1, 4, 6])('places %i landmarks 28 units from the hub, all distinct', (n) => {
    const points = Array.from({ length: n }, (_, i) => landmarkPosition(i, n));
    for (const [x, y, z] of points) {
      expect(Math.hypot(x, y, z)).toBeCloseTo(28, 2);
    }
    expect(new Set(points.map((p) => p.map((v) => v.toFixed(3)).join())).size).toBe(n);
  });
});

describe('portrait framing', () => {
  const stops = buildStops(projects(4));

  it('centres the landmark and aims below it so it sits above the HTML card', () => {
    const [x, , z] = landmarkPosition(1, 4);
    const pose = poseForStop(stops[2], 4, { portrait: true });
    expect(pose.target[0]).toBeCloseTo(x, 5);
    expect(pose.target[2]).toBeCloseTo(z, 5);
    expect(pose.target[1]).toBeLessThan(poseForStop(stops[2], 4).target[1]);
  });

  it('passes the option through poseAt', () => {
    expect(poseAt(0.4, stops, { portrait: true })).not.toEqual(poseAt(0.4, stops));
  });
});

describe('fovForAspect', () => {
  it('keeps 45° on landscape screens', () => {
    expect(fovForAspect(16 / 10)).toBe(45);
  });
  it('widens on portrait screens but never past 75°', () => {
    const phone = fovForAspect(390 / 844);
    expect(phone).toBeGreaterThan(45);
    expect(phone).toBeLessThanOrEqual(75);
    expect(fovForAspect(0.2)).toBe(75);
  });
});

import { describe, expect, it } from 'vitest';
import { weightWave } from './motion-math';

describe('weightWave (footer name thickness around the cursor)', () => {
  const centers = [0.1, 0.3, 0.5, 0.7, 0.9];

  it('makes the letter under the cursor the heaviest and keeps every weight in the font range', () => {
    const w = weightWave(centers, 0.5, 1, 450);
    expect(Math.max(...w)).toBe(w[2]);
    for (const x of w) {
      expect(x).toBeGreaterThanOrEqual(200);
      expect(x).toBeLessThanOrEqual(700);
    }
  });

  it('is flat at the base weight when the strength is 0', () => {
    expect(weightWave(centers, 0.2, 0, 600)).toEqual([600, 600, 600, 600, 600]);
  });

  it('follows the cursor', () => {
    const left = weightWave(centers, 0.1, 1, 450);
    expect(left.indexOf(Math.max(...left))).toBe(0);
  });
});

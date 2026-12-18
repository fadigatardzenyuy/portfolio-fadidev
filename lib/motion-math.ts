const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/**
 * Font weights for the footer name as the cursor moves over it (the reference's effect): letters near
 * the cursor get heavier, letters far from it lighter, around `base`. `centers` are each letter's
 * centre as a 0-1 fraction of the word; `x` is the cursor the same way; `strength` 0-1 eases it in.
 * Subtracting the mean keeps the total roughly constant, so the word holds its width.
 */
export function weightWave(centers: number[], x: number, strength: number, base: number, min = 200, max = 700): number[] {
  const g = centers.map((c) => Math.exp(-((c - x) ** 2) / (2 * 0.16 ** 2)));
  const mean = g.reduce((a, b) => a + b, 0) / g.length;
  return g.map((v) => Math.round(clamp(base + strength * 600 * (v - mean), min, max)));
}

import { describe, expect, it } from 'vitest';
import { PALETTE } from './palette';

describe('PALETTE', () => {
  it('uses the brand indigo as accent', () => {
    expect(PALETTE.accent).toBe('#6366F1');
  });

  it('only contains 6-digit hex colours', () => {
    for (const value of Object.values(PALETTE)) {
      expect(value).toMatch(/^#[0-9A-F]{6}$/i);
    }
  });
});

import { describe, expect, it } from 'vitest';
import { pickTier } from './tier';

const base = { webgl: true, reducedMotion: false, coarsePointer: false, cores: 8 };

describe('pickTier', () => {
  it('is static without WebGL', () => {
    expect(pickTier({ ...base, webgl: false })).toBe('static');
  });
  it('is static when the user prefers reduced motion, even with WebGL', () => {
    expect(pickTier({ ...base, reducedMotion: true })).toBe('static');
  });
  it('is lite on touch devices', () => {
    expect(pickTier({ ...base, coarsePointer: true })).toBe('lite');
  });
  it('is lite on 4 cores or fewer', () => {
    expect(pickTier({ ...base, cores: 4 })).toBe('lite');
  });
  it('is full on a fine pointer when core count is unknown', () => {
    expect(pickTier({ ...base, cores: undefined })).toBe('full');
  });
  it('is full on an 8-core desktop', () => {
    expect(pickTier(base)).toBe('full');
  });
});

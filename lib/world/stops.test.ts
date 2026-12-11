import { describe, expect, it } from 'vitest';
import { PROJECTS } from '@/lib/projects';
import { activeStopIndex, buildStops, clampProgress, progressFromScroll } from './stops';

describe('buildStops', () => {
  it('wraps the real projects with intro and contact, in PROJECTS order', () => {
    const stops = buildStops(PROJECTS);
    expect(stops).toHaveLength(PROJECTS.length + 2);
    expect(stops[0].kind).toBe('intro');
    expect(stops.at(-1)!.kind).toBe('contact');
    expect(stops.slice(1, -1).map((s) => s.slug)).toEqual(PROJECTS.map((p) => p.slug));
    expect(stops.map((s) => s.index)).toEqual(stops.map((_, i) => i));
  });

  it('returns just intro and contact when there are no projects', () => {
    expect(buildStops([]).map((s) => s.kind)).toEqual(['intro', 'contact']);
  });
});

describe('clampProgress', () => {
  it('maps NaN and out-of-range values into 0..1', () => {
    expect(clampProgress(NaN)).toBe(0);
    expect(clampProgress(-1)).toBe(0);
    expect(clampProgress(2)).toBe(1);
    expect(clampProgress(0.4)).toBe(0.4);
  });
});

describe('progressFromScroll', () => {
  it('is 0 at the top and 1 at the bottom', () => {
    expect(progressFromScroll(0, 5000, 1000)).toBe(0);
    expect(progressFromScroll(4000, 5000, 1000)).toBe(1);
    expect(progressFromScroll(2000, 5000, 1000)).toBe(0.5);
  });

  it('is 0 when the content is shorter than the viewport', () => {
    expect(progressFromScroll(100, 800, 1000)).toBe(0);
  });
});

describe('activeStopIndex', () => {
  it('rounds progress to the nearest stop', () => {
    expect(activeStopIndex(0, 6)).toBe(0);
    expect(activeStopIndex(1, 6)).toBe(5);
    expect(activeStopIndex(0.5, 6)).toBe(3);
  });
});

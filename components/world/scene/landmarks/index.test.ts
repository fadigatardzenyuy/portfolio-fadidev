import { describe, expect, it } from 'vitest';
import { landmarkFor } from './index';
import { Zigex } from './zigex';
import { CamLand } from './camland';
import { GlobalTrack } from './globaltrack';
import { Roxy } from './roxy';
import { Beacon } from './beacon';

describe('landmarkFor', () => {
  it.each([
    ['zigex', Zigex],
    ['camland', CamLand],
    ['logistics-tracking', GlobalTrack],
    ['pet-rental', Roxy],
  ])('maps %s to its own landmark', (slug, component) => {
    expect(landmarkFor(slug)).toBe(component);
  });

  it('falls back to the beacon for unknown projects', () => {
    expect(landmarkFor('something-new')).toBe(Beacon);
  });
});

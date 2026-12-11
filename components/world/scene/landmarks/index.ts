import type { ComponentType } from 'react';
import type { LandmarkProps } from './types';
import { Zigex } from './zigex';
import { CamLand } from './camland';
import { GlobalTrack } from './globaltrack';
import { Roxy } from './roxy';
import { Beacon } from './beacon';

export type { LandmarkProps } from './types';

const LANDMARKS: Record<string, ComponentType<LandmarkProps>> = {
  zigex: Zigex,
  camland: CamLand,
  'logistics-tracking': GlobalTrack,
  'pet-rental': Roxy,
};

export function landmarkFor(slug: string): ComponentType<LandmarkProps> {
  return LANDMARKS[slug] ?? Beacon;
}

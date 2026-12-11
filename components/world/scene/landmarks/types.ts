import type { Tier } from '@/lib/world/tier';

export type LandmarkProps = {
  /** This landmark's project index (0-based). */
  index: number;
  /** Active project index, -1 when at intro/contact. Read in useFrame. */
  activeRef: { current: number };
  tier: Tier;
  onSelect: () => void;
};

export type Tier = 'full' | 'lite' | 'static';

export type Caps = {
  webgl: boolean;
  reducedMotion: boolean;
  coarsePointer: boolean;
  cores: number | undefined;
};

export function pickTier(caps: Caps): Tier {
  if (!caps.webgl || caps.reducedMotion) return 'static';
  if (caps.coarsePointer || (caps.cores !== undefined && caps.cores <= 4)) return 'lite';
  return 'full';
}

/** Browser only. */
export function detectCaps(): Caps {
  let webgl = false;
  try {
    const canvas = document.createElement('canvas');
    webgl = !!(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    webgl = false;
  }
  return {
    webgl,
    reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    coarsePointer: window.matchMedia('(pointer: coarse)').matches,
    cores: navigator.hardwareConcurrency,
  };
}

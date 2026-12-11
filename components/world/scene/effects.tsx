'use client';

import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing';

/** Full tier only. */
export function Effects() {
  return (
    <EffectComposer multisampling={0}>
      <Bloom luminanceThreshold={0.6} intensity={0.8} mipmapBlur />
      <Vignette darkness={0.5} offset={0.3} />
    </EffectComposer>
  );
}

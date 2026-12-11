'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { Tier } from '@/lib/world/tier';
import { SKY, SUN_DIR } from './shared';

const skyShader = {
  vertex: /* glsl */ `
    varying vec3 vDir;
    void main() {
      vDir = normalize(position);
      vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      gl_Position = p.xyww; // always at the far plane
    }`,
  fragment: /* glsl */ `
    uniform vec3 uZenith, uMid, uHorizon, uSun, uSunDir;
    varying vec3 vDir;
    void main() {
      vec3 d = normalize(vDir);
      float h = d.y;
      float s = max(dot(d, uSunDir), 0.0);
      vec3 horizon = mix(uHorizon, uSun, pow(s, 3.0));
      vec3 col = mix(horizon, uMid, smoothstep(0.0, 0.18, h));
      col = mix(col, uZenith, smoothstep(0.16, 0.65, h));
      col += uSun * pow(s, 12.0) * 0.55;                         // glow
      col += vec3(1.0, 0.86, 0.64) * smoothstep(0.9988, 0.9996, s); // disc
      col = mix(col, uZenith * 0.6, smoothstep(0.0, -0.08, h));   // below horizon
      gl_FragColor = vec4(col, 1.0);
      #include <colorspace_fragment>
    }`,
};

const seaShader = {
  vertex: /* glsl */ `
    uniform float uTime;
    varying vec3 vWorld;
    varying vec3 vNormal;
    // sum of directional waves: returns height, writes slope
    float wave(vec2 p, vec2 dir, float freq, float amp, float speed, inout vec2 slope) {
      float ph = dot(p, dir) * freq + uTime * speed;
      slope += dir * freq * amp * cos(ph);
      return amp * sin(ph);
    }
    void main() {
      vec4 world = modelMatrix * vec4(position, 1.0);
      vec2 slope = vec2(0.0);
      float h = 0.0;
      h += wave(world.xz, normalize(vec2(1.0, 0.3)), 0.18, 0.22, 0.9, slope);
      h += wave(world.xz, normalize(vec2(-0.4, 1.0)), 0.31, 0.12, 1.3, slope);
      h += wave(world.xz, normalize(vec2(0.7, -0.8)), 0.57, 0.05, 1.9, slope);
      world.y += h;
      vWorld = world.xyz;
      vNormal = normalize(vec3(-slope.x, 1.0, -slope.y));
      gl_Position = projectionMatrix * viewMatrix * world;
    }`,
  fragment: /* glsl */ `
    uniform vec3 uWater, uHorizon, uSun, uMid, uSunDir;
    varying vec3 vWorld;
    varying vec3 vNormal;
    void main() {
      vec3 n = normalize(vNormal);
      vec3 v = normalize(cameraPosition - vWorld);
      float fres = pow(1.0 - max(dot(n, v), 0.0), 4.0);
      vec3 r = reflect(-v, n);
      float s = max(dot(r, uSunDir), 0.0);
      vec3 sky = mix(mix(uHorizon, uSun, pow(s, 4.0)), uMid, smoothstep(0.02, 0.3, r.y));
      vec3 col = mix(uWater, sky, clamp(fres * 0.9 + 0.05, 0.0, 1.0));
      col += vec3(1.0, 0.78, 0.5) * pow(s, 220.0) * 2.2;  // sun glitter path
      float dist = length(vWorld.xz - cameraPosition.xz);
      col = mix(col, mix(uHorizon, uMid, 0.55), smoothstep(120.0, 420.0, dist)); // haze
      gl_FragColor = vec4(col, 1.0);
      #include <colorspace_fragment>
    }`,
};

export function SkyAndSea({ tier }: { tier: Tier }) {
  const seaRef = useRef<THREE.ShaderMaterial>(null);

  const common = useMemo(
    () => ({
      uZenith: { value: SKY.zenith },
      uMid: { value: SKY.mid },
      uHorizon: { value: SKY.horizon },
      uSun: { value: SKY.sun },
      uSunDir: { value: SUN_DIR },
      uWater: { value: SKY.water },
    }),
    [],
  );
  const seaUniforms = useMemo(() => ({ ...common, uTime: { value: 0 } }), [common]);
  const segments = tier === 'lite' ? 96 : 220;

  useFrame((_, dt) => {
    if (seaRef.current) seaRef.current.uniforms.uTime.value += dt;
  });

  return (
    <>
      <mesh renderOrder={-1} frustumCulled={false}>
        <sphereGeometry args={[900, 32, 16]} />
        <shaderMaterial
          side={THREE.BackSide}
          depthWrite={false}
          uniforms={common}
          vertexShader={skyShader.vertex}
          fragmentShader={skyShader.fragment}
        />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, -120]}>
        <planeGeometry args={[900, 700, segments, segments]} />
        <shaderMaterial
          ref={seaRef}
          uniforms={seaUniforms}
          vertexShader={seaShader.vertex}
          fragmentShader={seaShader.fragment}
        />
      </mesh>
    </>
  );
}

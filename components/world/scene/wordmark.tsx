'use client';

import { Text } from '@react-three/drei';

const FONT = '/world/fonts/anton.ttf';
const common = {
  font: FONT,
  fontSize: 5.2,
  letterSpacing: 0.04,
  anchorX: 'center' as const,
  anchorY: 'bottom' as const,
};

/** FADIDEV standing on the water, with a soft reflection beneath. */
export function Wordmark() {
  return (
    <group position={[0, 0.2, -8]}>
      <Text {...common}>
        FADIDEV
        <meshBasicMaterial color="#fff1e6" toneMapped={false} />
      </Text>
      <Text {...common} scale={[1, -1, 1]} position={[0, -0.1, 0]}>
        FADIDEV
        <meshBasicMaterial color="#f4a259" transparent opacity={0.22} depthWrite={false} />
      </Text>
    </group>
  );
}

import { ImageResponse } from 'next/og';
import { LogoMark } from '@/lib/brand';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

/** Full-bleed square: iOS rounds the corners itself. */
export default function AppleIcon() {
  return new ImageResponse(<LogoMark size={180} radius={0} />, { ...size });
}

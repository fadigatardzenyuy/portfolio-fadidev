import { ImageResponse } from 'next/og';
import { LogoMark } from '@/lib/brand';

/** Full-bleed so it also works as a maskable icon. */
export async function GET() {
  return new ImageResponse(<LogoMark size={192} radius={0} />, { width: 192, height: 192 });
}

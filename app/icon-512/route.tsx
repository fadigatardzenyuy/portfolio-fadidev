import { ImageResponse } from 'next/og';
import { LogoMark } from '@/lib/brand';

/** Full-bleed so it also works as a maskable icon. */
export async function GET() {
  return new ImageResponse(<LogoMark size={512} radius={0} />, { width: 512, height: 512 });
}

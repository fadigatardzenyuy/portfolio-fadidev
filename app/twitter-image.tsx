import { ImageResponse } from 'next/og';
import { OgCard, ogContentType, ogFonts, ogSize, publicDataUrl } from '@/lib/og';
import { SITE_NAME, SITE_ROLE } from '@/lib/seo';

export const alt = `${SITE_NAME}, ${SITE_ROLE}`;
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return new ImageResponse(
    <OgCard
      eyebrow={SITE_ROLE}
      title="I design and build web products, end to end."
      subtitle="Co-founder & CTO at Zigex. Based in Bamenda, Cameroon."
      photo={await publicDataUrl('badge/hero-cutout.png')}
    />,
    { ...size, fonts: await ogFonts() },
  );
}

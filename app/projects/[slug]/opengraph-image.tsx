import { ImageResponse } from 'next/og';
import { getAllProjects, getProjectBySlug } from '@/lib/projects';
import { OgCard, ogContentType, ogFonts, ogSize, publicDataUrl } from '@/lib/og';

export const size = ogSize;
export const contentType = ogContentType;
export const alt = 'Project case study by Abdul Fadiga';

export function generateStaticParams() {
  return getAllProjects().map(({ slug }) => ({ slug }));
}

/** Each case study shares as its own card: the project's name, line and cover screenshot. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProjectBySlug(slug);
  if (!p) return new ImageResponse(<OgCard title="Case study" />, { ...size, fonts: await ogFonts() });
  return new ImageResponse(
    <OgCard eyebrow={`Case study · ${p.year}`} title={p.title} subtitle={p.tagline} shot={await publicDataUrl(p.coverImage.replace(/^\//, ''))} />,
    { ...size, fonts: await ogFonts() },
  );
}

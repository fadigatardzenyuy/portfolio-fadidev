import type { Metadata } from 'next';
import { PROJECTS } from '@/lib/projects';
import { getAllPosts } from '@/lib/blog';
import { buildStops } from '@/lib/world/stops';
import { WorldPage } from '@/components/world/world-page';

export const metadata: Metadata = {
  robots: { index: false }, // preview route until it replaces "/"
};

export default function World() {
  const post = getAllPosts()[0];
  return (
    <WorldPage
      stops={buildStops(PROJECTS)}
      latestPost={post ? { slug: post.slug, title: post.title } : undefined}
    />
  );
}

import { Rss } from 'lucide-react';
import { getAllPosts } from '@/lib/blog';
import { BlogList } from '@/components/blog-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Writing',
    description: 'Insights and thoughts on engineering, design systems, and the evolving web landscape by Abdul Fadiga.',
    alternates: { canonical: '/blog' },
};

export default function BlogListingPage() {
    const posts = getAllPosts();
    const categories = Array.from(new Set(posts.map((p) => p.category)));

    return (
        <main className="px-5 pb-10 pt-32 md:px-8 md:pt-40">
            <header className="flex flex-col gap-6 border-b border-ink/70 pb-6 md:flex-row md:items-end md:justify-between">
                <div>
                    <h1 data-reveal-words className="font-display text-[clamp(64px,10vw,160px)] font-semibold leading-[0.85] tracking-[-0.06em] text-ink">
                        Writing
                    </h1>
                    <p className="mt-5 max-w-[48ch] text-[19px] leading-relaxed text-ink/80">
                        Thoughts on engineering, design systems, and the evolving web landscape.
                    </p>
                </div>
                <div className="flex items-center gap-5 pb-2">
                    <p className="font-mono text-[13px] text-muted">
                        Showing <span className="text-ink">({posts.length})</span> posts
                    </p>
                    <a
                        href="/feed.xml"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-4 py-2 text-[13px] font-medium text-ink hover:bg-paper-dark"
                    >
                        <Rss aria-hidden="true" className="h-3.5 w-3.5" /> RSS
                    </a>
                </div>
            </header>
            <BlogList posts={posts} categories={categories} />
        </main>
    );
}

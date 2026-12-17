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
            <header className="grid gap-8 border-b border-ink/70 pb-10 md:grid-cols-[1fr_minmax(0,420px)] md:items-end">
                <h1 className="font-display text-[clamp(88px,14vw,220px)] font-semibold leading-[0.8] tracking-[-0.065em] text-ink">
                    {/* Only the word rises in; the count stays outside the reveal so its mask can't clip it. */}
                    <span data-reveal-words>Writing</span>
                    <sup className="ml-2 align-top font-mono text-[clamp(14px,1.4vw,20px)] font-normal tracking-normal text-muted">({String(posts.length).padStart(2, '0')})</sup>
                </h1>
                <div className="md:pb-3">
                    <p className="text-[18px] leading-relaxed text-ink/85 md:text-[20px]">
                        Notes on building web products: engineering, design systems and what I learn shipping them.
                    </p>
                    <a
                        href="/feed.xml"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex items-center gap-2 text-[16px] font-semibold text-ink underline underline-offset-[6px] hover:text-leaf"
                    >
                        <Rss aria-hidden="true" className="h-4 w-4" /> Follow by RSS
                    </a>
                </div>
            </header>
            <BlogList posts={posts} categories={categories} />
        </main>
    );
}

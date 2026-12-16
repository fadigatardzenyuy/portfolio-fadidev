import Image from 'next/image';
import Link from 'next/link';
import { PostCard } from '@/components/blog/post-card';
import { getPostBySlug, getAllPosts } from '@/lib/blog';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import { Metadata } from 'next';
import { ReadingProgress } from '@/components/reading-progress';
import { TableOfContents } from '@/components/table-of-contents';
import { parseHeadings } from '@/lib/utils';
import { JsonLd } from '@/components/JsonLd';

const SITE_URL = 'https://fadidev-studio.vercel.app';

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const post = getPostBySlug(slug);
    if (!post) return { title: 'Post Not Found' };

    return {
        title: post.title,
        description: post.excerpt,
        openGraph: {
            title: post.title,
            description: post.excerpt,
            type: 'article',
            url: `https://fadidev-studio.vercel.app/blog/${post.slug}`,
            images: [{ url: post.coverImage, width: 1200, height: 630, alt: post.title }],
            publishedTime: post.date,
            authors: ['Abdul Fadiga'],
        },
        twitter: {
            card: 'summary_large_image',
            title: post.title,
            description: post.excerpt,
            images: [post.coverImage],
        },
        alternates: { canonical: `/blog/${post.slug}` },
    };
}

const codeComponents = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    code({ className, children, ...props }: any) {
        const match = /language-(\w+)/.exec(className || '');
        const isBlock = match || (typeof children === 'string' && children.includes('\n'));
        if (isBlock) {
            return (
                <div className="relative my-6">
                    {match && (
                        <span className="absolute top-3 right-4 text-[10px] font-mono font-bold uppercase tracking-widest text-paper/40 select-none">
                            {match[1]}
                        </span>
                    )}
                    <pre className="bg-ink border border-hairline rounded-2xl p-6 overflow-x-auto">
                        <code className={`font-mono text-sm text-paper/90 ${className || ''}`} {...props}>
                            {children}
                        </code>
                    </pre>
                </div>
            );
        }
        return (
            <code className="text-forest bg-lime/30 px-1.5 py-0.5 rounded text-[0.875em] font-mono" {...props}>
                {children}
            </code>
        );
    },
};

export default async function BlogPostPage({ params }: Props) {
    const { slug } = await params;
    const post = await getPostBySlug(slug);
    if (!post) notFound();

    const allPosts = getAllPosts();
    const relatedPosts = allPosts
        .filter(p => p.slug !== slug && p.category === post.category)
        .slice(0, 3);
    const fallbackPosts = relatedPosts.length
        ? relatedPosts
        : allPosts.filter(p => p.slug !== slug).slice(0, 3);

    const headings = parseHeadings(post.content);

    return (
        <main className="pb-10 pt-28 md:pt-36">
            <JsonLd
                data={{
                    '@context': 'https://schema.org',
                    '@graph': [
                        {
                            '@type': 'BlogPosting',
                            headline: post.title,
                            description: post.excerpt,
                            image: [post.coverImage],
                            datePublished: post.date,
                            dateModified: post.date,
                            author: { '@type': 'Person', name: 'Abdul Fadiga', url: SITE_URL },
                            publisher: { '@id': `${SITE_URL}/#person` },
                            mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
                        },
                        {
                            '@type': 'BreadcrumbList',
                            itemListElement: [
                                { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
                                { '@type': 'ListItem', position: 2, name: 'Writing', item: `${SITE_URL}/blog` },
                                { '@type': 'ListItem', position: 3, name: post.title, item: `${SITE_URL}/blog/${post.slug}` },
                            ],
                        },
                    ],
                }}
            />
            <ReadingProgress />

            <header className="px-5 md:px-8">
                <div className="mx-auto max-w-5xl">
                    <div className="flex items-center justify-between font-mono text-[13px] text-muted">
                        <Link href="/blog" className="hover:text-ink">
                            ← All writing
                        </Link>
                        <span>
                            <span className="text-leaf">{post.category}</span> · {post.readTime}
                        </span>
                    </div>
                    <h1 className="mt-12 font-display text-[clamp(44px,6.4vw,96px)] font-semibold leading-[0.95] tracking-[-0.055em] text-ink">
                        {post.title}
                    </h1>
                    <p className="mt-8 max-w-[52ch] text-[clamp(18px,1.6vw,22px)] leading-relaxed text-ink/75">{post.excerpt}</p>
                </div>
                <div className="relative mx-auto mt-12 aspect-[21/9] max-w-6xl overflow-hidden rounded-[28px] bg-paper-dark">
                    <Image src={post.coverImage} alt="" fill priority sizes="(min-width: 1152px) 1152px, 100vw" className="object-cover" />
                </div>
            </header>

            <div className="px-5 py-16 md:px-8 md:py-24">
                <div className="mx-auto flex max-w-6xl items-start gap-16">
                    <article className="min-w-0 flex-1">
                        <div className="prose prose-lg mx-auto max-w-[68ch] md:prose-xl
                            prose-headings:font-display prose-headings:font-semibold prose-headings:tracking-[-0.035em] prose-headings:text-ink
                            prose-p:text-ink/80 prose-p:leading-relaxed
                            prose-a:text-leaf prose-a:underline prose-a:underline-offset-4
                            prose-li:text-ink/80 prose-strong:text-ink
                            prose-img:rounded-2xl
                            prose-code:before:content-none prose-code:after:content-none
                            [&_[data-rehype-pretty-code-figure]]:my-6
                            [&_pre]:overflow-x-auto
                            [&_[data-language]]:text-xs [&_[data-language]]:font-mono">
                            <ReactMarkdown
                                remarkPlugins={[remarkGfm]}
                                rehypePlugins={[rehypeSlug]}
                                components={codeComponents}
                            >
                                {post.content}
                            </ReactMarkdown>
                        </div>
                    </article>

                    <TableOfContents headings={headings} />
                </div>
            </div>

            {fallbackPosts.length > 0 && (
                <section aria-labelledby="more-writing" className="border-t border-hairline px-5 pt-16 md:px-8">
                    <h2 id="more-writing" className="font-display text-[clamp(32px,4vw,56px)] font-semibold tracking-[-0.045em] text-ink">
                        {relatedPosts.length ? `More in ${post.category}` : 'More writing'}
                    </h2>
                    <div className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-3">
                        {fallbackPosts.map((p) => (
                            <PostCard key={p.slug} post={p} />
                        ))}
                    </div>
                </section>
            )}
        </main>
    );
}

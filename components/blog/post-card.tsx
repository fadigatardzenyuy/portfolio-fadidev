import Image from 'next/image';
import Link from 'next/link';
import { format } from 'date-fns';
import type { BlogPost } from '@/lib/blog';

/** Blog post card: cover, category, title, excerpt, date · read time. */
export function PostCard({ post }: { post: BlogPost }) {
  return (
    <article data-reveal className="h-full">
      <Link href={`/blog/${post.slug}`} data-cursor="Read" className="group flex h-full flex-col">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-paper-dark">
          <Image
            src={post.coverImage}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
          />
        </div>
        <div className="mt-4 flex items-baseline justify-between gap-4 font-mono text-[12px] text-muted">
          <span className="text-leaf">{post.category}</span>
          <span>
            {format(new Date(post.date), 'MMM d, yyyy')} · {post.readTime}
          </span>
        </div>
        <h2 className="mt-2 font-display text-[24px] font-semibold leading-tight tracking-[-0.035em] text-ink group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
          {post.title}
        </h2>
        <p className="mt-2 line-clamp-2 text-[16px] leading-relaxed text-muted">{post.excerpt}</p>
      </Link>
    </article>
  );
}

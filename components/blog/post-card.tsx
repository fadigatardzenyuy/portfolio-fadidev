import Image from 'next/image';
import Link from 'next/link';
import { format } from 'date-fns';
import type { BlogPost } from '@/lib/blog';

/** Blog post card: cover, category, title, excerpt, date · read time. `featured` = wide card, image beside the text. */
export function PostCard({ post, featured = false }: { post: BlogPost; featured?: boolean }) {
  const meta = (
    <div className="flex items-baseline justify-between gap-4 font-mono text-[12px] text-muted">
      <span className="text-leaf">{post.category}</span>
      <span>
        {format(new Date(post.date), 'MMM d, yyyy')} · {post.readTime}
      </span>
    </div>
  );

  if (featured) {
    return (
      <article data-reveal data-featured>
        <Link href={`/blog/${post.slug}`} data-cursor="Read" className="group grid gap-6 md:grid-cols-[1.35fr_1fr] md:items-center md:gap-12">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[24px] bg-paper-dark">
            <Image
              src={post.coverImage}
              alt=""
              fill
              priority
              sizes="(min-width: 768px) 58vw, 100vw"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
            />
          </div>
          <div>
            <span className="inline-block rounded-full bg-lime px-3 py-1 font-mono text-[12px] text-forest">Latest</span>
            <div className="mt-5">{meta}</div>
            <h2 className="mt-3 font-display text-[clamp(30px,3.4vw,52px)] font-semibold leading-[1.02] tracking-[-0.045em] text-ink group-hover:underline group-hover:decoration-2 group-hover:underline-offset-[6px]">
              {post.title}
            </h2>
            <p className="mt-4 max-w-[46ch] text-[18px] leading-relaxed text-muted">{post.excerpt}</p>
            <span className="mt-6 inline-block text-[16px] font-semibold text-ink underline underline-offset-[6px] group-hover:text-leaf">Read the article</span>
          </div>
        </Link>
      </article>
    );
  }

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
        <div className="mt-4">{meta}</div>
        <h2 className="mt-2 font-display text-[24px] font-semibold leading-tight tracking-[-0.035em] text-ink group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
          {post.title}
        </h2>
        <p className="mt-2 line-clamp-2 text-[16px] leading-relaxed text-muted">{post.excerpt}</p>
      </Link>
    </article>
  );
}

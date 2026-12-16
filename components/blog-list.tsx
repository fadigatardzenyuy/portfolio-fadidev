'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import type { BlogPost } from '@/lib/blog';
import { PostCard } from '@/components/blog/post-card';

type BlogListProps = { posts: BlogPost[]; categories: string[] };

export function BlogList({ posts, categories }: BlogListProps) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter(
      (p) =>
        (activeCategory === 'All' || p.category === activeCategory) &&
        (!q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q)),
    );
  }, [posts, query, activeCategory]);

  return (
    <>
      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {['All', ...categories].map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-2 text-[14px] font-medium transition-colors ${
                activeCategory === cat ? 'bg-forest text-paper' : 'border border-hairline bg-white text-ink hover:bg-paper-dark'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <label className="relative w-full sm:max-w-xs">
          <span className="sr-only">Search articles</span>
          <Search aria-hidden="true" className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles…"
            className="w-full rounded-full border border-hairline bg-white py-2.5 pl-11 pr-4 text-[15px] text-ink outline-none placeholder:text-muted focus:border-forest focus:ring-2 focus:ring-lime"
          />
        </label>
      </div>

      {filtered.length === 0 ? (
        <p className="py-24 text-center font-mono text-[13px] text-muted">No articles found</p>
      ) : (
        <div className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </>
  );
}

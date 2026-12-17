'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import type { BlogPost } from '@/lib/blog';
import { PostCard } from '@/components/blog/post-card';
import { toSlug, useQueryParam } from '@/lib/use-query-param';

type BlogListProps = { posts: BlogPost[]; categories: string[] };

const chip = (on: boolean) =>
  `flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-[15px] font-medium transition-colors ${
    on ? 'border-ink bg-ink text-paper' : 'border-hairline bg-white/60 text-ink hover:border-ink/40'
  }`;

/** Category chips (kept in ?category=), search, the newest post featured wide, the rest in a grid. */
export function BlogList({ posts, categories }: BlogListProps) {
  const [query, setQuery] = useState('');
  const [slug, setSlug] = useQueryParam('category');
  const active = categories.find((c) => toSlug(c) === slug) ?? null;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter(
      (p) => (!active || p.category === active) && (!q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q)),
    );
  }, [posts, query, active]);

  // Feature the newest post only on the full, unsearched list.
  const feature = !active && !query.trim() && filtered.length > 1 ? filtered[0] : null;
  const rest = feature ? filtered.slice(1) : filtered;

  return (
    <>
      <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex min-w-0 items-center gap-4">
          <span className="hidden shrink-0 font-mono text-[13px] text-muted md:inline">Category</span>
          {/* Phones: one row that scrolls sideways, like the Works page. */}
          <div role="group" aria-label="Filter by category" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
            {[null, ...categories].map((c) => {
              const n = c ? posts.filter((p) => p.category === c).length : posts.length;
              const on = c === active;
              return (
                <button key={c ?? 'all'} type="button" aria-pressed={on} onClick={() => setSlug(c ? toSlug(c) : '')} className={chip(on)}>
                  {c ?? 'All'}{' '}
                  <sup className={`font-mono text-[11px] ${on ? 'text-paper/70' : 'text-muted'}`}>{n}</sup>
                </button>
              );
            })}
          </div>
        </div>
        <label className="relative w-full md:max-w-xs">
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
        <>
          {feature && (
            <div className="mt-12 border-b border-hairline pb-14 md:mt-14 md:pb-20">
              <PostCard post={feature} featured />
            </div>
          )}
          {rest.length > 0 && (
            <div className="mt-12 grid gap-x-8 gap-y-14 md:mt-14 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          )}
        </>
      )}
    </>
  );
}

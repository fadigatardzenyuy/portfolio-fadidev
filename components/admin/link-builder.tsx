'use client';

import { useMemo, useState } from 'react';
import { Check, Copy } from 'lucide-react';

import { cleanRef } from '@/lib/analytics/ref';

const PAGES = [
  ['/', 'Home'],
  ['/resume', 'CV'],
  ['/projects', 'Works'],
  ['/services', 'Services'],
  ['/about', 'About'],
  ['/contact', 'Contact'],
] as const;

/** Makes a link tagged for one company or person, ready to paste into an email or application. */
export function LinkBuilder({ site }: { site: string }) {
  const [who, setWho] = useState('');
  const [page, setPage] = useState('/');
  const [copied, setCopied] = useState(false);
  const ref = cleanRef(who);
  const url = useMemo(() => `${site}${page}?ref=${ref}`, [site, page, ref]);

  const copy = async () => {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  const field = 'mt-1.5 w-full rounded-[10px] border border-[#D9DFDA] bg-white px-3.5 py-2.5 text-[15px] text-ink outline-none focus:border-forest focus:ring-2 focus:ring-lime';

  return (
    <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_200px]">
      <label className="block">
        <span className="text-[13px] font-medium text-ink">Who is it for?</span>
        <input value={who} onChange={(e) => { setWho(e.target.value); setCopied(false); }} placeholder="e.g. Acme Corp" className={field} />
      </label>
      <label className="block">
        <span className="text-[13px] font-medium text-ink">Page</span>
        <select value={page} onChange={(e) => { setPage(e.target.value); setCopied(false); }} className={field}>
          {PAGES.map(([href, label]) => (
            <option key={href} value={href}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <div className="flex flex-col gap-3 rounded-[10px] bg-[#F2F4F2] p-3 sm:flex-row sm:items-center md:col-span-2">
        <code className="min-w-0 flex-1 break-all px-1 text-[14px] text-ink">{url}</code>
        <button
          type="button"
          onClick={copy}
          disabled={!ref}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-[10px] bg-forest px-4 py-2.5 text-[14px] font-semibold text-paper transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {copied ? <Check aria-hidden="true" className="h-4 w-4 text-lime" /> : <Copy aria-hidden="true" className="h-4 w-4" />}
          {copied ? 'Copied' : 'Copy link'}
        </button>
      </div>
    </div>
  );
}

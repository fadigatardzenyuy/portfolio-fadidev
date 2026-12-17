'use client';

import { useSyncExternalStore } from 'react';

// A filter kept in the URL (e.g. ?type=…, ?category=…) so a filtered view can be shared.
// Read through useSyncExternalStore: the server renders the unfiltered list, the client switches
// to the URL's value after hydration, with no mismatch.
const EVENT = 'query-param:change';

const subscribe = (cb: () => void) => {
  window.addEventListener('popstate', cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener('popstate', cb);
    window.removeEventListener(EVENT, cb);
  };
};

/** URL-safe form of a label, for ?type= / ?category= values. */
export const toSlug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

/** [current value ('' when absent), setter that replaces the URL without a navigation]. */
export function useQueryParam(name: string): [string, (value: string) => void] {
  const value = useSyncExternalStore(
    subscribe,
    () => new URLSearchParams(window.location.search).get(name) ?? '',
    () => '',
  );
  const set = (next: string) => {
    const url = new URL(window.location.href);
    if (next) url.searchParams.set(name, next);
    else url.searchParams.delete(name);
    window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
    window.dispatchEvent(new Event(EVENT));
  };
  return [value, set];
}

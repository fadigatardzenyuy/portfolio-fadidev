'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

import type { EventName } from '@/lib/analytics/core';

const ENDPOINT = '/api/collect';
const REF_KEY = 'pf_ref';

const optedOut = () => typeof navigator !== 'undefined' && (navigator.doNotTrack === '1' || (window as { doNotTrack?: string }).doNotTrack === '1');

/** The ?ref= tag of the link this visit started from (e.g. a CV link sent to a company), kept for the whole visit. */
function currentRef(): string {
  const fromUrl = new URLSearchParams(window.location.search).get('ref');
  try {
    if (fromUrl) sessionStorage.setItem(REF_KEY, fromUrl);
    return fromUrl ?? sessionStorage.getItem(REF_KEY) ?? '';
  } catch {
    return fromUrl ?? '';
  }
}

function send(body: Record<string, string>) {
  if (optedOut()) return;
  const json = JSON.stringify({ ...body, ref: currentRef() });
  try {
    if (navigator.sendBeacon?.(ENDPOINT, new Blob([json], { type: 'application/json' }))) return;
  } catch {
    // fall through to fetch
  }
  fetch(ENDPOINT, { method: 'POST', body: json, keepalive: true, headers: { 'content-type': 'application/json' } }).catch(() => {});
}

/** Record a key moment, e.g. track('contact_sent') after the enquiry form succeeds. */
export function track(name: EventName) {
  send({ type: 'event', name, path: window.location.pathname });
}

/**
 * Anonymous, cookie-free page-view tracking for the private /admin dashboard. Sends one page view per
 * route, and a key moment for clicks on any element with data-track="<event name>".
 */
export function Tracker() {
  const pathname = usePathname();
  const first = useRef(true);

  useEffect(() => {
    if (!pathname || pathname.startsWith('/admin')) return;
    // Only the first page of a visit has a meaningful external referrer; later ones are internal.
    send({ type: 'pageview', path: pathname, referrer: first.current ? document.referrer : '' });
    first.current = false;
  }, [pathname]);

  useEffect(() => {
    const click = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const tagged = target?.closest?.('[data-track]')?.getAttribute('data-track');
      if (tagged) return track(tagged as EventName);
      // Recognised without a tag: email links, and anything that leads to the contact page.
      const href = target?.closest?.('a')?.getAttribute('href') ?? '';
      if (href.startsWith('mailto:')) track('email_click');
      else if (href === '/contact' || href.startsWith('/contact?') || href.startsWith('/contact#')) track('start_project');
    };
    document.addEventListener('click', click, { capture: true });
    return () => document.removeEventListener('click', click, { capture: true });
  }, []);

  return null;
}

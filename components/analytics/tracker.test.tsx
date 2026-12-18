// @vitest-environment jsdom
import { render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

let pathname = '/';
vi.mock('next/navigation', () => ({ usePathname: () => pathname }));
const { Tracker, track } = await import('./tracker');

const beacon = vi.fn<(url: string, body: unknown) => boolean>(() => true);
const sent = () => beacon.mock.calls.map((c) => JSON.parse((c[1] as Blob & { __text: string }).__text));

beforeEach(() => {
  pathname = '/';
  sessionStorage.clear();
  beacon.mockClear();
  Object.defineProperty(navigator, 'sendBeacon', { value: beacon, configurable: true });
  Object.defineProperty(navigator, 'doNotTrack', { value: null, configurable: true });
  // Blob in jsdom has no sync text(); keep the JSON readable for the assertions.
  vi.stubGlobal('Blob', class { __text: string; constructor(parts: string[]) { this.__text = parts.join(''); } });
  window.history.replaceState(null, '', '/?ref=Acme');
});
afterEach(() => vi.unstubAllGlobals());

describe('Tracker', () => {
  it('sends a page view on load and on each page change, carrying the ref tag through the visit', () => {
    const { rerender } = render(<Tracker />);
    pathname = '/projects/zigex';
    window.history.replaceState(null, '', '/projects/zigex');
    rerender(<Tracker />);
    const [first, second] = sent();
    expect(first).toMatchObject({ type: 'pageview', path: '/', ref: 'Acme' });
    expect(second).toMatchObject({ type: 'pageview', path: '/projects/zigex', ref: 'Acme', referrer: '' });
    expect(beacon.mock.calls[0][0]).toBe('/api/collect');
  });

  it('records clicks on [data-track] elements as key moments', () => {
    render(<Tracker />);
    const a = document.createElement('a');
    a.setAttribute('data-track', 'cv_download');
    a.innerHTML = '<span>Download CV</span>';
    document.body.appendChild(a);
    (a.firstChild as HTMLElement).click();
    expect(sent().at(-1)).toMatchObject({ type: 'event', name: 'cv_download', path: '/' });
    a.remove();
  });

  it('respects Do Not Track', () => {
    Object.defineProperty(navigator, 'doNotTrack', { value: '1', configurable: true });
    render(<Tracker />);
    track('contact_sent');
    expect(beacon).not.toHaveBeenCalled();
  });
});

describe('Tracker key moments without tags', () => {
  it('records email links and links to /contact automatically', () => {
    render(<Tracker />);
    const mail = document.createElement('a');
    mail.href = 'mailto:fadidevstudio@gmail.com';
    const contact = document.createElement('a');
    contact.href = '/contact';
    document.body.append(mail, contact);
    mail.click();
    contact.click();
    const names = sent().filter((e) => e.type === 'event').map((e) => e.name);
    expect(names).toEqual(['email_click', 'start_project']);
    mail.remove();
    contact.remove();
  });
});

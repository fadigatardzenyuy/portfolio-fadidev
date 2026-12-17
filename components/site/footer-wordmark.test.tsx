// @vitest-environment jsdom
import { render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { fitFontSize, FooterWordmark } from './footer-wordmark';

const media = (reduced: boolean) =>
  vi.stubGlobal('matchMedia', (q: string) => ({
    matches: q.includes('no-preference') ? !reduced : q.includes('reduce') ? reduced : false,
    media: q,
    addListener() {},
    removeListener() {},
    addEventListener() {},
    removeEventListener() {},
  }));
afterEach(() => vi.unstubAllGlobals());

describe('FooterWordmark, like the reference', () => {
  it('puts each letter in its own mask, hidden from screen readers', () => {
    media(true);
    const { container } = render(<FooterWordmark word="Abdul" />);
    const mark = container.querySelector('[data-wordmark]') as HTMLElement;
    expect(mark.getAttribute('aria-hidden')).toBe('true');
    expect(mark.textContent).toBe('Abdul');
    const letters = [...mark.querySelectorAll('[data-letter]')] as HTMLElement[];
    expect(letters.map((l) => l.textContent)).toEqual(['A', 'b', 'd', 'u', 'l']);
    // Clip vertically only: the tightly tracked letters overhang each other and must not be sliced sideways.
    for (const l of letters) expect((l.parentElement as HTMLElement).className).toMatch(/overflow-x-visible overflow-y-clip/);
  });

  it('starts the letters below their masks when motion is allowed, ready to rise', () => {
    media(false);
    const { container } = render(<FooterWordmark word="Abdul" />);
    const first = container.querySelector('[data-letter]') as HTMLElement;
    expect(first.style.transform).toMatch(/translate\(0(%|px)?, 108%\)|translate3d\(0(%|px)?, 108%/);
  });

  it('leaves the letters in place when motion is reduced', () => {
    media(true);
    const { container } = render(<FooterWordmark word="Abdul" />);
    expect((container.querySelector('[data-letter]') as HTMLElement).style.transform).toBe('');
  });
});

describe('fitFontSize', () => {
  it('scales the font so the word spans the full width', () => {
    // A word that measures 300px wide at 100px font fills a 1200px footer at 400px.
    expect(fitFontSize(1200, 300, 100)).toBe(400);
    expect(fitFontSize(0, 300, 100)).toBeNull();
    expect(fitFontSize(1200, 0, 100)).toBeNull();
  });
});

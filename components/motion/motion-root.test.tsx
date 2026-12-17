// @vitest-environment jsdom
import { render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('next/navigation', () => ({ usePathname: () => '/' }));
vi.mock('lenis/react', () => ({ useLenis: () => undefined }));

const stubMedia = (reduced: boolean) =>
  vi.stubGlobal('matchMedia', (q: string) => {
    const matches = q.includes('reduce') && !q.includes('no-preference') ? reduced : q.includes('no-preference') ? !reduced : false;
    return { matches, media: q, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} };
  });

import { MotionRoot } from './motion-root';

function Page() {
  return (
    <main>
      <h2 data-reveal-words>Selected work</h2>
      <div data-reveal>Block</div>
    </main>
  );
}

afterEach(() => vi.unstubAllGlobals());

describe('MotionRoot', () => {
  it('leaves everything visible and untouched with reduced motion', () => {
    stubMedia(true);
    const { container } = render(
      <>
        <Page />
        <MotionRoot />
      </>,
    );
    const block = container.querySelector('[data-reveal]') as HTMLElement;
    expect(block.style.opacity).toBe('');
    expect(block.style.transform).toBe('');
  });

  it('prepares blocks to rise in when motion is allowed, and restores them on unmount', () => {
    stubMedia(false);
    const { container, unmount } = render(
      <>
        <Page />
        <MotionRoot />
      </>,
    );
    const block = container.querySelector('[data-reveal]') as HTMLElement;
    expect(block.style.opacity).toBe('0');
    unmount();
    expect(block.style.opacity).toBe('');
  });

  it('splits revealed headings into words without changing their text', () => {
    stubMedia(false);
    const { container } = render(
      <>
        <Page />
        <MotionRoot />
      </>,
    );
    const h2 = container.querySelector('h2') as HTMLElement;
    expect(h2.textContent?.replace(/\s+/g, ' ').trim()).toBe('Selected work');
    expect(h2.querySelectorAll('.reveal-word').length).toBe(2);
  });
});

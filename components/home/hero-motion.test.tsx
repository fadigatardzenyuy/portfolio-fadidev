// @vitest-environment jsdom
import { render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { HeroMotion, shouldWaitForIntro } from './hero-motion';

const stubMedia = (reduced: boolean) =>
  vi.stubGlobal('matchMedia', (q: string) => {
    const matches = q.includes('no-preference') ? !reduced : q.includes('reduce') ? reduced : false;
    return { matches, media: q, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} };
  });

function Stage() {
  return (
    <section id="top">
      <div data-hero-stage>
        <div data-depth="-0.35">
          <span data-hero-letter>A</span>
          <span data-hero-letter>B</span>
        </div>
        <div data-hero-photo data-depth="1" />
      </div>
      <p data-hero-line>Pitch</p>
      <HeroMotion />
    </section>
  );
}

afterEach(() => {
  vi.unstubAllGlobals();
  document.body.innerHTML = '';
});

describe('shouldWaitForIntro', () => {
  it('waits only while the intro overlay is on screen', () => {
    expect(shouldWaitForIntro(document)).toBe(false);
    document.body.innerHTML = '<div data-intro></div>';
    expect(shouldWaitForIntro(document)).toBe(true);
    document.documentElement.classList.add('intro-seen');
    expect(shouldWaitForIntro(document)).toBe(false);
    document.documentElement.classList.remove('intro-seen');
  });
});

describe('HeroMotion', () => {
  it('does nothing with reduced motion', () => {
    stubMedia(true);
    const { container } = render(<Stage />);
    for (const el of container.querySelectorAll<HTMLElement>('[data-hero-letter], [data-hero-photo], [data-hero-line]')) {
      expect(el.style.transform).toBe('');
      expect(el.style.opacity).toBe('');
    }
  });

  it('sets the letters, photo and lines up for the entrance when motion is allowed, and cleans up', () => {
    stubMedia(false);
    const { container, unmount } = render(<Stage />);
    const letter = container.querySelector<HTMLElement>('[data-hero-letter]')!;
    expect(letter.style.transform).not.toBe('');
    unmount();
    expect(letter.style.transform).toBe('');
  });
});

describe('HeroMotion tilt', () => {
  it('uses GSAP property names quickTo understands (rotationX/rotationY, not the rotateX alias)', async () => {
    const src = (await import('node:fs')).readFileSync('components/home/hero-motion.tsx', 'utf8');
    expect(src).not.toMatch(/quickTo\([^)]*'rotate[XY]'/);
  });
});

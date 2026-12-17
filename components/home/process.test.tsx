// @vitest-environment jsdom
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Process } from './process';

describe('Process images', () => {
  it('shows the two pictures as framed screenshots, matched to their step, not cropped behind the text', () => {
    const { container } = render(<Process />);
    const cards = [...container.querySelectorAll('[data-phase]')] as HTMLElement[];
    const shot = (i: number) => cards[i].querySelector('[data-browser-shot] img')?.getAttribute('src') ?? '';
    expect(decodeURIComponent(shot(0))).toContain('/projects/zigex/journey.png');
    expect(decodeURIComponent(shot(3))).toContain('/projects/rinork/home.png');
    expect(container.querySelectorAll('[data-phase] > img')).toHaveLength(0);
    expect(container.querySelectorAll('[data-phase] [data-browser-shot]')).toHaveLength(2);
  });
});

describe('Process photo', () => {
  it('shows Abdul at his workstation on the Build card', () => {
    const { container } = render(<Process />);
    const build = [...container.querySelectorAll('[data-phase]')][2] as HTMLElement;
    const img = build.querySelector('[data-service-photo] img') as HTMLImageElement;
    expect(img).not.toBeNull();
    expect(decodeURIComponent(img.getAttribute('src') ?? '')).toContain('/process/workstation.jpg');
    expect(img.alt).toMatch(/workstation/i);
  });
});

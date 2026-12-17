// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { PROJECTS } from '@/lib/projects';
import { BADGE } from '@/lib/profile';
import { SiteFooter } from '@/components/site/site-footer';
import { Cta } from './cta';
import { Resume } from './resume';
import { WorkStack } from './work-stack';

describe('phone layout like the reference', () => {
  it('puts each project image first in its card', () => {
    const { container } = render(<WorkStack projects={PROJECTS} />);
    for (const a of container.querySelectorAll('article')) {
      const link = a.querySelector('[data-cursor="View case"]') as HTMLElement;
      expect(link.className).toMatch(/max-md:order-first/);
    }
  });

  it('keeps the contact card compact on phones and shows availability', () => {
    render(<Cta />);
    const card = screen.getByRole('heading', { level: 2 }).parentElement as HTMLElement;
    expect(card.className).toMatch(/md:min-h-\[520px\]/);
    expect(card.className).not.toMatch(/(^|\s)min-h-\[520px\]/);
    expect(screen.getByText(BADGE.availability)).toBeTruthy();
  });

  it('fits Download CV and View in browser on one row (tighter card padding on phones)', () => {
    render(<Resume />);
    const card = screen.getByRole('link', { name: /Download CV/ }).closest('[data-reveal]') as HTMLElement;
    expect(card.className).toMatch(/(^|\s)p-6(\s|$)/);
  });

  it('lays the footer links out in two columns on phones', () => {
    const { container } = render(<SiteFooter />);
    const grid = container.querySelector('footer > div') as HTMLElement;
    expect(grid.className).toMatch(/grid-cols-2/);
    expect((grid.firstElementChild as HTMLElement).className).toMatch(/col-span-2/);
  });
});

describe('work cards on phones', () => {
  it('only offset cards for the desktop stack, so phones have no gap above the first card', () => {
    const { container } = render(<WorkStack projects={PROJECTS} />);
    const first = container.querySelector('article') as HTMLElement;
    expect(first.style.top).toBe('');
    expect(first.style.getPropertyValue('--stack-top')).toBe('calc(88px + 0px)');
    expect(first.className).toMatch(/md:top-\[var\(--stack-top\)\]/);
  });
});

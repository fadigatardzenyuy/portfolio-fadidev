// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { PROJECTS } from '@/lib/projects';
import { WorkStack } from './work-stack';

describe('WorkStack', () => {
  it('renders one card per project with a case study link and counter', () => {
    const { container } = render(<WorkStack projects={PROJECTS} />);
    const cards = container.querySelectorAll('article');
    expect(cards).toHaveLength(PROJECTS.length);
    PROJECTS.forEach((p, i) => {
      const card = within(cards[i] as HTMLElement);
      expect(card.getAllByRole('link').some((a) => a.getAttribute('href') === `/projects/${p.slug}`)).toBe(true);
      expect(card.getByText(`${String(i + 1).padStart(2, '0')} / ${String(PROJECTS.length).padStart(2, '0')}`)).toBeTruthy();
    });
  });

  it('matches the reference card: platform label top-right, one-line description, no Live site link', () => {
    const { container } = render(<WorkStack projects={PROJECTS} />);
    const cards = [...container.querySelectorAll('article')] as HTMLElement[];
    PROJECTS.forEach((p, i) => {
      expect(within(cards[i]).queryByRole('link', { name: /Live site/ })).toBeNull();
      expect(within(cards[i]).getByText(p.stack[0], { selector: '[data-platform]' })).toBeTruthy();
    });
  });

  it('fills the image side edge to edge with a blurred backdrop behind the framed screenshot', () => {
    const { container } = render(<WorkStack projects={PROJECTS} />);
    expect(container.querySelectorAll('article [data-shot-backdrop]')).toHaveLength(PROJECTS.length);
  });

  it('turns the cursor into View case over project images', () => {
    const { container } = render(<WorkStack projects={PROJECTS} />);
    expect(container.querySelectorAll('[data-cursor="View case"]')).toHaveLength(PROJECTS.length);
  });

  it('lays cards out normally when motion is reduced (via CSS, so hydration matches)', () => {
    const { container } = render(<WorkStack projects={PROJECTS} />);
    for (const a of container.querySelectorAll('article')) expect((a as HTMLElement).className).toMatch(/motion-reduce:!static/);
  });

  it('ends each card with a feature count stat', () => {
    const { container } = render(<WorkStack projects={PROJECTS} />);
    const cards = [...container.querySelectorAll('article')] as HTMLElement[];
    PROJECTS.forEach((p, i) => {
      const stat = cards[i].querySelector('[data-stat]') as HTMLElement;
      expect(stat.textContent).toContain(String(p.keyCapabilities?.length ?? 0));
      expect(stat.textContent).toMatch(/features, designed and built/);
    });
  });

  it('links to all projects from the header', () => {
    render(<WorkStack projects={PROJECTS} />);
    expect(screen.getByRole('link', { name: `All ${PROJECTS.length} projects` }).getAttribute('href')).toBe('/projects');
  });

  it('anchors the section as #work', () => {
    const { container } = render(<WorkStack projects={PROJECTS} />);
    expect(container.querySelector('section#work')).not.toBeNull();
    expect(screen.getByRole('heading', { level: 2, name: /Selected work/ })).toBeTruthy();
  });
});

describe('WorkStack screenshots', () => {
  it('fit inside browser frames instead of being cropped to fill the card', () => {
    const { container } = render(<WorkStack projects={PROJECTS} />);
    // Like the reference: each project shown on a laptop, its laptop-shaped capture whole on the screen.
    const laptops = [...container.querySelectorAll('article [data-laptop-shot]')];
    expect(laptops).toHaveLength(PROJECTS.length);
    PROJECTS.forEach((p, i) => expect(decodeURIComponent(laptops[i].querySelector('img')!.getAttribute('src')!)).toContain(p.laptopImage));
  });
});

describe('WorkStack stacking motion', () => {
  const media = (reduced: boolean) =>
    vi.stubGlobal('matchMedia', (q: string) => ({
      matches: q.includes('no-preference') ? !reduced : q.includes('reduce') ? reduced : q.includes('min-width') || q.includes('pointer: fine'),
      media: q,
      addListener() {},
      removeListener() {},
      addEventListener() {},
      removeEventListener() {},
    }));
  afterEach(() => vi.unstubAllGlobals());

  it('sets cards up to shrink as the next one stacks over them (desktop, motion allowed)', () => {
    media(false);
    const { container } = render(<WorkStack projects={PROJECTS} />);
    const first = container.querySelector('article') as HTMLElement;
    expect(first.style.transformOrigin).toMatch(/^(50% 0%|center top|top center)/); // anchored to the top edge
  });

  it('leaves the cards alone with reduced motion', () => {
    media(true);
    const { container } = render(<WorkStack projects={PROJECTS} />);
    expect((container.querySelector('article') as HTMLElement).style.transformOrigin).toBe('');
  });
});

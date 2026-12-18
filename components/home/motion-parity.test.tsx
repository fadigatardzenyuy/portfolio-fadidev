// @vitest-environment jsdom
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PROJECTS } from '@/lib/projects';
import { CaseStudy, nextProject } from '@/components/projects/case-study';
import { SiteNav } from '@/components/site/site-nav';
import { Services } from './services';
import { WorkStack } from './work-stack';

describe('motion like the reference', () => {
  it('gives each work card a dim layer for when the next card slides over it', () => {
    const { container } = render(<WorkStack projects={PROJECTS} />);
    for (const a of container.querySelectorAll('article')) expect(a.querySelector('[data-card-dim]')).not.toBeNull();
  });

  it('counts the feature numbers up from 0', () => {
    const { container } = render(<WorkStack projects={PROJECTS} />);
    const n = container.querySelector('[data-stat] [data-count]') as HTMLElement;
    expect(n.getAttribute('data-count')).toBe(String(PROJECTS[0].keyCapabilities?.length ?? 0));
    const p = PROJECTS[0];
    const cs = render(<CaseStudy project={p} next={nextProject(p.slug)} />);
    expect(cs.container.querySelector('[data-result-number]')!.hasAttribute('data-count')).toBe(true);
  });

  it('slides one highlight between service rows instead of recolouring each row', () => {
    const { container } = render(<Services />);
    expect(container.querySelector('[data-row-highlight]')).not.toBeNull();
    for (const li of container.querySelectorAll('li[data-reveal]')) expect((li as HTMLElement).className).not.toMatch(/lg:bg-forest/);
  });

  it('turns the logo light over the dark footer', () => {
    const { container } = render(<SiteNav />);
    const logo = container.querySelector('header a[href="/"]') as HTMLElement;
    expect(logo.className).toMatch(/group-data-\[over-footer=true\]\/hd:text-paper/);
  });
});

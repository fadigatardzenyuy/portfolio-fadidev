// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PROJECTS } from '@/lib/projects';
import { CaseStudy, nextProject } from './case-study';

describe('CaseStudy', () => {
  it('leads with the title and shows a section per filled-in field', () => {
    const p = PROJECTS[0];
    render(<CaseStudy project={p} next={nextProject(p.slug)} />);
    expect(screen.getByRole('heading', { level: 1, name: p.title })).toBeTruthy();
    for (const h of ['Problem', 'Approach', 'Outcome']) expect(screen.getByRole('heading', { level: 2, name: h })).toBeTruthy();
    if (p.keyCapabilities) expect(screen.getByRole('heading', { level: 2, name: 'Key capabilities' })).toBeTruthy();
  });

  it('leaves out sections that have no content', () => {
    const p = { ...PROJECTS[0], keyCapabilities: undefined, technicalHighlights: undefined };
    render(<CaseStudy project={p} next={nextProject(p.slug)} />);
    expect(screen.queryByRole('heading', { level: 2, name: 'Key capabilities' })).toBeNull();
    expect(screen.queryByRole('heading', { level: 2, name: 'Technical highlights' })).toBeNull();
  });

  it('shows the cover when there are no screenshots', () => {
    const p = { ...PROJECTS[0], screenshots: undefined };
    const { container } = render(<CaseStudy project={p} next={nextProject(p.slug)} />);
    expect(container.querySelectorAll('[data-gallery] img')).toHaveLength(1);
  });

  it('links to the next project, wrapping from last to first', () => {
    expect(nextProject(PROJECTS[0].slug).slug).toBe(PROJECTS[1].slug);
    expect(nextProject(PROJECTS[PROJECTS.length - 1].slug).slug).toBe(PROJECTS[0].slug);
    const p = PROJECTS[PROJECTS.length - 1];
    render(<CaseStudy project={p} next={nextProject(p.slug)} />);
    expect(screen.getByRole('link', { name: /Next project/ }).getAttribute('href')).toBe(`/projects/${PROJECTS[0].slug}`);
  });

  it('shows Live site only when the project has one', () => {
    const withLink = PROJECTS.find((p) => p.href)!;
    const { unmount } = render(<CaseStudy project={withLink} next={nextProject(withLink.slug)} />);
    expect(screen.getByRole('link', { name: /Live site/ }).getAttribute('href')).toBe(withLink.href);
    unmount();
    const without = { ...withLink, href: undefined };
    render(<CaseStudy project={without} next={nextProject(without.slug)} />);
    expect(screen.queryByRole('link', { name: /Live site/ })).toBeNull();
  });
});

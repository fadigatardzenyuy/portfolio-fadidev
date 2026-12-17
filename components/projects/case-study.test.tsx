// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PROJECTS } from '@/lib/projects';
import { CaseStudy, nextProject } from './case-study';

const host = (href: string) => new URL(href).host.replace(/^www\./, '');

describe('CaseStudy, laid out like the reference', () => {
  it('opens with All work, the counter, the title, the line and the meta, on the page (no dark card)', () => {
    const p = PROJECTS[0];
    const { container } = render(<CaseStudy project={p} next={nextProject(p.slug)} />);
    expect(screen.getByRole('link', { name: 'All work' }).getAttribute('href')).toBe('/projects');
    expect(screen.getByText(`01 / ${String(PROJECTS.length).padStart(2, '0')}`)).toBeTruthy();
    expect(screen.getByRole('heading', { level: 1, name: p.title })).toBeTruthy();
    expect(screen.getAllByText(p.tagline).length).toBeGreaterThan(0);
    expect((container.querySelector('header') as HTMLElement).className).not.toMatch(/bg-forest/);
  });

  it('shows the cover full width, then a facts row', () => {
    const p = PROJECTS[0];
    const { container } = render(<CaseStudy project={p} next={nextProject(p.slug)} />);
    expect(decodeURIComponent(container.querySelector('[data-hero-shot] [data-laptop-shot] img')!.getAttribute('src')!)).toContain(p.laptopImage);
    const facts = screen.getByRole('list', { name: 'Project facts' });
    for (const k of ['Project', 'Client', 'Stack', 'Year', 'Live site']) expect(within(facts).getByText(k)).toBeTruthy();
  });

  it('tells the story as The brief, My approach, The result, with the feature count as the big number', () => {
    const p = PROJECTS[0];
    const { container } = render(<CaseStudy project={p} next={nextProject(p.slug)} />);
    for (const h of ['The brief', 'My approach', 'The result']) expect(screen.getByRole('heading', { level: 2, name: h })).toBeTruthy();
    expect(screen.getByText(p.problem)).toBeTruthy();
    expect(screen.getByText(p.approach)).toBeTruthy();
    expect(screen.getByText(p.outcome)).toBeTruthy();
    expect(container.querySelector('[data-result-number]')!.textContent).toBe(String(p.keyCapabilities?.length ?? 0));
  });

  it('shows the live site on desktop and phone, with a Visit link', () => {
    const p = PROJECTS.find((x) => x.href && x.phoneImage)!;
    const { container } = render(<CaseStudy project={p} next={nextProject(p.slug)} />);
    expect(screen.getByRole('heading', { level: 2, name: 'The live site' })).toBeTruthy();
    expect(screen.getByRole('link', { name: `Visit ${host(p.href!)}` }).getAttribute('href')).toBe(p.href);
    expect(decodeURIComponent(container.querySelector('[data-phone-shot] img')!.getAttribute('src')!)).toContain(p.phoneImage);
  });

  it('keeps capabilities and highlights, and leaves out sections with no content', () => {
    const p = PROJECTS[0];
    const { unmount } = render(<CaseStudy project={p} next={nextProject(p.slug)} />);
    expect(screen.getByRole('heading', { level: 2, name: 'Key capabilities' })).toBeTruthy();
    expect(screen.getByRole('heading', { level: 2, name: 'Technical highlights' })).toBeTruthy();
    unmount();
    const bare = { ...p, keyCapabilities: undefined, technicalHighlights: undefined, screenshots: undefined, phoneImage: undefined };
    const { container } = render(<CaseStudy project={bare} next={nextProject(bare.slug)} />);
    expect(screen.queryByRole('heading', { level: 2, name: 'Key capabilities' })).toBeNull();
    expect(screen.queryByRole('heading', { level: 2, name: 'Technical highlights' })).toBeNull();
    expect(screen.queryByRole('heading', { level: 2, name: 'More of the site' })).toBeNull();
    expect(container.querySelector('[data-hero-shot] img')).not.toBeNull();
  });

  it('shows the remaining screenshots under More of the site', () => {
    const p = PROJECTS.find((x) => (x.screenshots?.length ?? 0) > 3)!;
    const { container } = render(<CaseStudy project={p} next={nextProject(p.slug)} />);
    expect(screen.getByRole('heading', { level: 2, name: 'More of the site' })).toBeTruthy();
    expect(container.querySelectorAll('[data-gallery] img')).toHaveLength(p.screenshots!.length - 3);
  });

  it('links to the next project with its image, wrapping from last to first', () => {
    expect(nextProject(PROJECTS[0].slug).slug).toBe(PROJECTS[1].slug);
    expect(nextProject(PROJECTS[PROJECTS.length - 1].slug).slug).toBe(PROJECTS[0].slug);
    const p = PROJECTS[PROJECTS.length - 1];
    render(<CaseStudy project={p} next={nextProject(p.slug)} />);
    const link = screen.getByRole('link', { name: /Next project/ });
    expect(link.getAttribute('href')).toBe(`/projects/${PROJECTS[0].slug}`);
    expect(decodeURIComponent(link.querySelector('[data-laptop-shot] img')!.getAttribute('src')!)).toContain(PROJECTS[0].laptopImage);
  });

  it('shows the live link only when the project has one', () => {
    const withLink = PROJECTS.find((p) => p.href)!;
    const { unmount } = render(<CaseStudy project={withLink} next={nextProject(withLink.slug)} />);
    expect(screen.getAllByRole('link', { name: new RegExp(host(withLink.href!).replace('.', '\\.')) }).length).toBeGreaterThan(0);
    unmount();
    const without = { ...withLink, href: undefined };
    render(<CaseStudy project={without} next={nextProject(without.slug)} />);
    expect(screen.queryByRole('link', { name: new RegExp(host(withLink.href!).replace('.', '\\.')) })).toBeNull();
  });
});

describe('laptop captures', () => {
  it('every project has a 16:10 laptop capture of its live site', () => {
    for (const p of PROJECTS) expect(p.laptopImage).toBe(`/projects/${p.slug}/laptop.jpg`);
  });
});

describe('phone captures', () => {
  it('every project has a phone screenshot of its live site', () => {
    for (const p of PROJECTS) expect(p.phoneImage).toBe(`/projects/${p.slug}/phone.jpg`);
  });
});

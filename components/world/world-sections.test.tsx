// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import { PROJECTS } from '@/lib/projects';
import { buildStops } from '@/lib/world/stops';
import { WorldSections } from './world-sections';
import { WorldOverlay, PITCH } from './world-overlay';

afterEach(cleanup);

const stops = buildStops(PROJECTS);
const latestPost = { slug: 'frontend-security', title: 'Frontend Security' };

describe('WorldSections', () => {
  it('renders one h2 per project with its title', () => {
    render(<WorldSections stops={stops} latestPost={latestPost} />);
    for (const p of PROJECTS) {
      expect(screen.getByRole('heading', { level: 2, name: p.title })).toBeTruthy();
    }
  });

  it('links each project to its case study and Zigex to its live site', () => {
    const { container } = render(<WorldSections stops={stops} latestPost={latestPost} />);
    const zigex = container.querySelector('section#zigex') as HTMLElement;
    expect(within(zigex).getByRole('link', { name: /view case study/i }).getAttribute('href')).toBe('/projects/zigex');
    expect(within(zigex).getByRole('link', { name: /live site/i }).getAttribute('href')).toBe('https://www.zigexconnect.com/');
  });

  it('has a contact section with links to blog, projects, resume and the latest post', () => {
    const { container } = render(<WorldSections stops={stops} latestPost={latestPost} />);
    expect(container.querySelector('#contact')).toBeTruthy();
    const hrefs = Array.from(container.querySelectorAll('a')).map((a) => a.getAttribute('href'));
    expect(hrefs).toEqual(expect.arrayContaining(['/blog', '/projects', '/resume', '/blog/frontend-security']));
  });
});

describe('WorldOverlay', () => {
  it('shows the verbatim pitch and a Hire me link to #contact', () => {
    render(<WorldOverlay active={0} stops={stops} />);
    expect(PITCH).toBe('Abdul Fadiga — UI/UX-focused full-stack developer. Available for roles & freelance.');
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(PITCH);
    expect(screen.getByRole('link', { name: 'Hire me' }).getAttribute('href')).toBe('#contact');
  });

  it('marks the active stop in the progress dots', () => {
    const { container } = render(<WorldOverlay active={2} stops={stops} />);
    const current = container.querySelectorAll('[aria-current="step"]');
    expect(current).toHaveLength(1);
    expect(current[0].getAttribute('href')).toBe(`#${PROJECTS[1].slug}`);
  });
});

describe('WorldOverlay stop links', () => {
  it('are labelled with human-readable names, not slugs', () => {
    render(<WorldOverlay active={0} stops={stops} />);
    const nav = screen.getByRole('list', { name: 'Stops' });
    const labels = within(nav).getAllByRole('link').map((a) => a.getAttribute('aria-label'));
    expect(labels).toEqual(['Intro', ...PROJECTS.map((p) => p.title), 'Contact']);
  });

  it('have a hit area of at least 24px tall', () => {
    render(<WorldOverlay active={0} stops={stops} />);
    const nav = screen.getByRole('list', { name: 'Stops' });
    for (const a of within(nav).getAllByRole('link')) {
      expect(a.className).toMatch(/\bh-6\b|\bpy-3\b/);
    }
  });
});

describe('WorldOverlay mobile nav', () => {
  it('keeps Blog and Resume reachable on small screens', () => {
    render(<WorldOverlay active={0} stops={stops} />);
    for (const name of ['Blog', 'Resume']) {
      const visibleOnMobile = screen
        .getAllByRole('link', { name })
        .some((a) => !/(^|\s)hidden(\s|$)/.test(a.className));
      expect(visibleOnMobile).toBe(true);
    }
  });
});

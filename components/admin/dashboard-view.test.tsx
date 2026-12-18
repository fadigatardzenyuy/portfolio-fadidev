// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { Dashboard } from '@/lib/analytics/queries';
import { DashboardView } from './dashboard-view';

const data: Dashboard = {
  range: 7,
  summary: { visitors: 3, pageviews: 5, events: 1, pagesPerVisitor: 1.7 },
  previous: { visitors: 2, pageviews: 5, events: 2, pagesPerVisitor: 2.5 },
  funnel: { visited: 3, caseStudy: 2, converted: 1 },
  daily: Array.from({ length: 7 }, (_, i) => ({ date: `2026-12-1${2 + i}`, visitors: i === 6 ? 2 : i, pageviews: i })),
  pages: [{ key: '/projects/zigex', views: 2, visitors: 2 }],
  sources: [{ key: 'linkedin.com', visitors: 1, converted: 1 }],
  countries: [{ key: 'CM', visitors: 2 }],
  cities: [{ key: 'Bamenda', visitors: 2 }],
  devices: [{ key: 'mobile', visitors: 1 }],
  browsers: [{ key: 'Chrome', visitors: 2 }],
  refs: [{ key: 'acme', visitors: 1, views: 2, lastSeen: '2026-12-18T11:00:00.000Z' }],
  events: [{ key: 'cv_download', count: 1 }],
  recent: [{ ts: '2026-12-18T11:00:00.000Z', type: 'pageview', path: '/projects/zigex', name: '', country: 'CM', city: 'Bamenda', device: 'desktop', referrer: 'linkedin.com', ref: 'acme' }],
};

describe('DashboardView', () => {
  it('leads with the headline numbers', () => {
    render(<DashboardView data={data} />);
    const tiles = screen.getByRole('list', { name: 'Summary' });
    for (const t of ['3', '5', '1.7']) expect(within(tiles).getByText(t)).toBeTruthy();
  });

  it('charts visitors per day with one bar per day, a tooltip each, and a table for screen readers', () => {
    const { container } = render(<DashboardView data={data} />);
    const bars = container.querySelectorAll('[data-day-bar]');
    expect(bars).toHaveLength(7);
    expect(bars[6].getAttribute('title')).toMatch(/2 visitors/);
    const table = screen.getByRole('table', { name: 'Visitors per day' });
    expect(within(table).getAllByRole('row')).toHaveLength(8);
  });

  it('shows pages, sources, countries, ref links, key moments in plain words, and recent visits', () => {
    render(<DashboardView data={data} />);
    expect(screen.getAllByText('/projects/zigex').length).toBeGreaterThan(0);
    expect(screen.getAllByText('linkedin.com').length).toBeGreaterThan(0);
    expect(screen.getByText('Cameroon')).toBeTruthy();
    expect(screen.getByText('CV downloaded')).toBeTruthy();
    expect(within(screen.getByRole('region', { name: 'Your ref links' })).getByText('acme')).toBeTruthy();
    expect(within(screen.getByRole('region', { name: 'Recent visits' })).getByText(/Bamenda/)).toBeTruthy();
  });

  it('says so plainly when there is no data yet', () => {
    const empty = { ...data, summary: { visitors: 0, pageviews: 0, events: 0, pagesPerVisitor: 0 }, pages: [], sources: [], countries: [], cities: [], devices: [], browsers: [], refs: [], events: [], recent: [] };
    render(<DashboardView data={empty} />);
    expect(screen.getAllByText(/No data yet/).length).toBeGreaterThan(0);
  });
});

describe('DashboardView: comparison, journey and ref links', () => {
  it('compares every headline number with the period before', () => {
    render(<DashboardView data={data} />);
    const tiles = screen.getByRole('list', { name: 'Summary' });
    expect(within(tiles).getByText('▲ 50% vs previous 7 days')).toBeTruthy();
    expect(within(tiles).getByText('No change vs previous 7 days')).toBeTruthy();
    expect(within(tiles).getByText('▼ 50% vs previous 7 days')).toBeTruthy();
  });

  it('says "new" rather than an endless percentage when there was nothing before', () => {
    render(<DashboardView data={{ ...data, previous: { visitors: 0, pageviews: 0, events: 0, pagesPerVisitor: 0 } }} />);
    expect(screen.getAllByText('New: nothing in the previous 7 days').length).toBe(4);
  });

  it('shows the journey from visit to case study to getting in touch, with shares', () => {
    render(<DashboardView data={data} />);
    const funnel = screen.getByRole('region', { name: 'From visit to getting in touch' });
    expect(within(funnel).getByText('Opened a case study')).toBeTruthy();
    expect(within(funnel).getByText('67%')).toBeTruthy();
    expect(within(funnel).getByText('33%')).toBeTruthy();
  });

  it('shows how many visitors from each source got in touch', () => {
    render(<DashboardView data={data} />);
    const sources = screen.getByRole('region', { name: 'Where visitors came from' });
    expect(within(sources).getByRole('columnheader', { name: 'Got in touch' })).toBeTruthy();
    expect(within(sources).getByRole('row', { name: /linkedin\.com 1 1/ })).toBeTruthy();
  });

  it('links every ref to its own visit timeline', () => {
    render(<DashboardView data={data} />);
    expect(screen.getByRole('link', { name: 'acme' }).getAttribute('href')).toBe('/admin/ref/acme');
  });
});

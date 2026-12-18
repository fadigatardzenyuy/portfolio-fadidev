// @vitest-environment jsdom
import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { Dashboard } from '@/lib/analytics/queries';
import { DashboardView } from './dashboard-view';

const days = (base: string, n: number[]) => n.map((v, i) => ({ date: `${base}${String(12 + i).padStart(2, '0')}`, visitors: v, pageviews: v * 2 }));
const data: Dashboard = {
  range: 7,
  summary: { visitors: 3, pageviews: 5, events: 1, pagesPerVisitor: 1.7 },
  previous: { visitors: 2, pageviews: 5, events: 2, pagesPerVisitor: 2.5 },
  previousDaily: days('2026-11-', [1, 0, 0, 1, 0, 0, 0]).map((d, i) => ({ ...d, date: `2026-12-0${5 + i}` })),
  funnel: { visited: 3, caseStudy: 2, converted: 1 },
  daily: days('2026-12-', [0, 1, 2, 3, 4, 5, 2]),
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

describe('DashboardView: headline band and chart', () => {
  it('leads with the four headline numbers, each compared with the period before', () => {
    render(<DashboardView data={data} />);
    const band = screen.getByRole('list', { name: 'Summary' });
    for (const t of ['3', '5', '1.7', '1']) expect(within(band).getByText(t)).toBeTruthy();
    expect(within(band).getByText('▲ 50% vs previous 7 days')).toBeTruthy();
    expect(within(band).getByText('No change vs previous 7 days')).toBeTruthy();
    expect(within(band).getAllByText('▼ 32% vs previous 7 days').length).toBe(1);
  });

  it('says "new" rather than an endless percentage when there was nothing before', () => {
    render(<DashboardView data={{ ...data, previous: { visitors: 0, pageviews: 0, events: 0, pagesPerVisitor: 0 } }} />);
    expect(screen.getAllByText('New: nothing in the previous 7 days').length).toBe(4);
  });

  it('charts visitors against the previous period, and switches to page views', () => {
    render(<DashboardView data={data} />);
    const visitors = screen.getByRole('button', { name: /Visitors/ });
    expect(visitors.getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByText('This period')).toBeTruthy();
    expect(screen.getByText('Previous 7 days')).toBeTruthy();
    expect(screen.getByRole('table', { name: 'Visitors per day' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Page views/ }));
    expect(screen.getByRole('button', { name: /Page views/ }).getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('table', { name: 'Page views per day' })).toBeTruthy();
  });

  it('reads out a day with the keyboard: arrow keys move along the chart', () => {
    render(<DashboardView data={data} />);
    const chart = screen.getByRole('group', { name: /Visitors per day/ });
    fireEvent.keyDown(chart, { key: 'End' });
    expect(screen.getByRole('status').textContent).toMatch(/18 Dec.*2 visitors.*previous.*0/);
    fireEvent.keyDown(chart, { key: 'ArrowLeft' });
    expect(screen.getByRole('status').textContent).toMatch(/17 Dec.*5 visitors/);
  });
});

describe('DashboardView: panels', () => {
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

  it('shows pages, countries in words, key moments in words, and links refs to their timeline', () => {
    render(<DashboardView data={data} />);
    expect(within(screen.getByRole('region', { name: 'Top pages' })).getByText('/projects/zigex')).toBeTruthy();
    expect(screen.getByText('Cameroon')).toBeTruthy();
    expect(screen.getByText('CV downloaded')).toBeTruthy();
    expect(screen.getByRole('link', { name: 'acme' }).getAttribute('href')).toBe('/admin/ref/acme');
    expect(within(screen.getByRole('region', { name: 'Recent activity' })).getByText(/Bamenda/)).toBeTruthy();
  });

  it('says so plainly when there is no data yet', () => {
    const empty = { ...data, summary: { visitors: 0, pageviews: 0, events: 0, pagesPerVisitor: 0 }, pages: [], sources: [], countries: [], cities: [], devices: [], browsers: [], refs: [], events: [], recent: [] };
    render(<DashboardView data={empty} />);
    expect(screen.getAllByText(/No data yet/).length).toBeGreaterThan(0);
  });
});

// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { JourneyVisit } from '@/lib/analytics/queries';
import { JourneyView } from './journey-view';

const visits: JourneyVisit[] = [
  {
    start: '2026-12-18T09:00:00.000Z', country: 'CM', city: 'Bamenda', device: 'desktop', browser: 'Chrome', referrer: 'linkedin.com',
    steps: [
      { ts: '2026-12-18T09:00:00.000Z', type: 'pageview', path: '/', name: '', seconds: 45 },
      { ts: '2026-12-18T09:00:45.000Z', type: 'pageview', path: '/projects/zigex', name: '', seconds: 200 },
      { ts: '2026-12-18T09:02:00.000Z', type: 'event', path: '/projects/zigex', name: 'cv_download', seconds: null },
      { ts: '2026-12-18T09:04:05.000Z', type: 'pageview', path: '/resume', name: '', seconds: null },
    ],
  },
  { start: '2026-12-15T14:00:00.000Z', country: 'DE', city: 'Berlin', device: 'mobile', browser: 'Safari', referrer: '', steps: [{ ts: '2026-12-15T14:00:00.000Z', type: 'pageview', path: '/resume', name: '', seconds: null }] },
];

describe('JourneyView', () => {
  it('sums up the ref: visits, pages, and whether they got in touch', () => {
    render(<JourneyView refName="acme" visits={visits} />);
    expect(screen.getByRole('link', { name: 'Back to all ref links' }).getAttribute('href')).toBe('/admin/refs');
    const facts = screen.getByRole('list', { name: 'Summary' });
    expect(within(facts).getByText('2')).toBeTruthy(); // visits
    expect(within(facts).getByText('4')).toBeTruthy(); // pages
    expect(within(facts).getByText('Yes')).toBeTruthy(); // got in touch
  });

  it('lists each visit, newest first, step by step with the time spent and key moments in words', () => {
    render(<JourneyView refName="acme" visits={visits} />);
    const [first, second] = screen.getAllByRole('article');
    expect(first.textContent).toMatch(/Bamenda, Cameroon/);
    expect(first.textContent).toMatch(/From linkedin\.com/);
    const steps = within(first).getAllByRole('listitem').map((li) => li.textContent);
    expect(steps[0]).toMatch(/\/.*45 s/);
    expect(steps[1]).toMatch(/\/projects\/zigex.*3 min 20 s/);
    expect(steps[2]).toMatch(/CV downloaded/);
    expect(second.textContent).toMatch(/Berlin, Germany/);
  });

  it('explains when a ref has not been opened yet', () => {
    render(<JourneyView refName="nobody" visits={[]} />);
    expect(screen.getByText(/Not opened yet/)).toBeTruthy();
  });
});

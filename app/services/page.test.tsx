// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { getProjectBySlug } from '@/lib/projects';
import { SERVICES } from '@/lib/services';
import { FAQ } from '@/lib/copy';
import ServicesPage from './page';

describe('Services page, like the reference', () => {
  it('opens with the title and an index of the five services with their timing', () => {
    render(<ServicesPage />);
    expect(screen.getByRole('heading', { level: 1, name: 'Five services, one person.' })).toBeTruthy();
    const strip = screen.getByRole('list', { name: 'Services at a glance' });
    expect(within(strip).getAllByRole('link').map((a) => a.getAttribute('href'))).toEqual(SERVICES.map((s) => `#${s.slug}`));
    for (const s of SERVICES) expect(within(strip).getByText(s.timing)).toBeTruthy();
  });

  it('gives each service its timing, what it is built on, what you get and an Ask about button', () => {
    const { container } = render(<ServicesPage />);
    for (const s of SERVICES) {
      const sec = container.querySelector(`section#${s.slug}`) as HTMLElement;
      expect(within(sec).getByRole('heading', { level: 2, name: s.title })).toBeTruthy();
      expect(within(sec).getByText(s.desc)).toBeTruthy();
      expect(within(sec).getByText('Timing')).toBeTruthy();
      expect(within(sec).getByText('Built on')).toBeTruthy();
      expect(within(sec).getByText(s.tools.join(', '))).toBeTruthy();
      const got = within(sec).getByRole('list', { name: `What you get with ${s.title}` });
      expect(within(got).getAllByRole('listitem')).toHaveLength(6);
      expect(within(sec).getByRole('link', { name: `Ask about ${s.title}` }).getAttribute('href')).toBe('/contact');
    }
  });

  it('shows each service on a real project, desktop and phone, labelled with the project', () => {
    const { container } = render(<ServicesPage />);
    SERVICES.forEach((s, i) => {
      const show = container.querySelector(`section#${s.slug} [data-service-showcase]`) as HTMLElement;
      const label = `${String(i + 1).padStart(2, '0')} / ${String(SERVICES.length).padStart(2, '0')}`;
      if (s.project) {
        const p = getProjectBySlug(s.project)!;
        expect(within(show).getByText(`${label} · ${p.title}`)).toBeTruthy();
        expect(show.querySelector('[data-phone-shot]')).not.toBeNull();
        expect(show.querySelector('[data-browser-shot]')).not.toBeNull();
      } else {
        expect(show.querySelector('[data-service-photo]')).not.toBeNull();
      }
    });
  });

  it('lists the stack as rows naming the projects that use each tool', () => {
    render(<ServicesPage />);
    const list = screen.getByRole('list', { name: 'Tools across my projects' });
    const next = within(list).getByText('Next.js').closest('li') as HTMLElement;
    expect(within(next).getByText(/^Used in .*Zigex/)).toBeTruthy();
  });

  it('shows how a project runs as four phases in a row', () => {
    const { container } = render(<ServicesPage />);
    expect(screen.getByRole('heading', { level: 2, name: 'How a project runs' })).toBeTruthy();
    expect(container.querySelectorAll('[data-phase]')).toHaveLength(4);
  });

  it('ends with a quote card: FAQ answers beside the call to action', () => {
    const { container } = render(<ServicesPage />);
    const card = container.querySelector('#contact') as HTMLElement;
    expect(within(card).getByRole('link', { name: /Tell me about your project/ }).getAttribute('href')).toBe('/contact');
    for (const f of FAQ.slice(0, 4)) expect(within(card).getByText(f.q)).toBeTruthy();
  });
});

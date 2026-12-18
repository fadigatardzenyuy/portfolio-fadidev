// @vitest-environment jsdom
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

const track = vi.fn();
vi.mock('@/components/analytics/tracker', () => ({ track, Tracker: () => null }));

const { EnquiryForm } = await import('@/components/contact/enquiry-form');
const { Resume } = await import('@/components/home/resume');
const { CaseStudy, nextProject } = await import('@/components/projects/case-study');
const { PROJECTS } = await import('@/lib/projects');

afterEach(() => vi.unstubAllGlobals());
const next = () => fireEvent.click(screen.getByRole('button', { name: /Continue/ }));

describe('key moments are tagged for the dashboard', () => {
  it('tags Download CV', () => {
    render(<Resume />);
    expect(screen.getByRole('link', { name: /Download CV/ }).getAttribute('data-track')).toBe('cv_download');
  });

  it('tags the live-site links on a case study', () => {
    const p = PROJECTS.find((x) => x.href)!;
    const { container } = render(<CaseStudy project={p} next={nextProject(p.slug)} />);
    const live = [...container.querySelectorAll(`a[href="${p.href}"]`)];
    expect(live.length).toBeGreaterThan(0);
    for (const a of live) expect(a.getAttribute('data-track')).toBe('live_site');
  });

  it('records a sent contact form, and only once it has actually been sent', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => ({ success: true }) }));
    render(<EnquiryForm />);
    fireEvent.click(screen.getByRole('checkbox', { name: /UI\/UX design/ }));
    next();
    fireEvent.click(screen.getAllByRole('radio')[0]);
    fireEvent.click(screen.getByRole('radio', { name: /Flexible/ }));
    next();
    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Ada' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'ada@example.com' } });
    fireEvent.change(screen.getByLabelText(/Tell me about it/), { target: { value: 'A booking app.' } });
    next();
    expect(track).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: /Send enquiry/ }));
    await waitFor(() => expect(track).toHaveBeenCalledWith('contact_sent'));
  });
});

// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('@/components/contact-form', () => ({ ContactForm: () => <form aria-label="Contact form" /> }));

import { BIO, PROCESS, TESTIMONIALS } from '@/lib/profile';
import { SERVICES } from '@/lib/services';
import { About } from './about';
import { Cta } from './cta';
import { Process } from './process';
import { Services } from './services';
import { Testimonials } from './testimonials';

describe('Services', () => {
  it('lists five services, each with an inline image for touch screens', () => {
    expect(SERVICES.map((s) => s.title)).toEqual([
      'UI/UX design',
      'Frontend engineering',
      'Full-stack products',
      'Design systems',
      'Mentoring & workshops',
    ]);
    const { container } = render(<Services />);
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(5);
    expect(container.querySelectorAll('[data-inline-preview]')).toHaveLength(5);
  });

  it('matches the reference header and puts each description beside its title', () => {
    render(<Services />);
    expect(screen.getByRole('heading', { level: 2, name: 'Five things I do well' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'All services' }).getAttribute('href')).toBe('/services');
    for (const s of SERVICES) expect(screen.getByText(s.desc)).toBeTruthy();
  });
});

describe('Process', () => {
  it('shows the existing process steps', () => {
    expect(PROCESS.map((s) => s.title)).toEqual(['Understand', 'Design', 'Build', 'Integrate', 'Iterate']);
    render(<Process />);
    for (const s of PROCESS) expect(screen.getByText(s.desc)).toBeTruthy();
  });
});

describe('Testimonials', () => {
  it('quotes all three people', () => {
    const { container } = render(<Testimonials />);
    expect(container.querySelectorAll('figure blockquote')).toHaveLength(3);
    for (const t of TESTIMONIALS) expect(screen.getByText(t.name)).toBeTruthy();
  });
});

describe('About', () => {
  it('is the #about anchor with his bio', () => {
    const { container } = render(<About />);
    expect(container.querySelector('section#about')).not.toBeNull();
    expect(screen.getByText(BIO)).toBeTruthy();
  });
});

describe('Cta', () => {
  it('is the #contact anchor with the form and email', () => {
    const { container } = render(<Cta />);
    expect(container.querySelector('section#contact')).not.toBeNull();
    expect(screen.getByRole('form', { name: 'Contact form' })).toBeTruthy();
    expect(screen.getAllByRole('link').some((a) => a.getAttribute('href') === 'mailto:fadidevstudio@gmail.com')).toBe(true);
  });
});

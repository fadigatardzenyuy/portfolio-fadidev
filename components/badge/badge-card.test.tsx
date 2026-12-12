// @vitest-environment jsdom
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { BadgeCard } from './badge-card';

describe('BadgeCard', () => {
  it('shows his photo, name, role and studio on the front', () => {
    render(<BadgeCard />);
    expect(screen.getByRole('img', { name: 'Abdul Fadiga' })).toBeTruthy();
    expect(screen.getByText('UI/UX Engineer & Full-Stack Developer')).toBeTruthy();
    expect(screen.getByText('FadidevStudio')).toBeTruthy();
  });

  it('asks to flip when the badge is pressed', () => {
    const onFlip = vi.fn();
    render(<BadgeCard onFlip={onFlip} />);
    const btn = screen.getByRole('button', { name: 'Flip badge' });
    expect(btn.getAttribute('aria-pressed')).toBe('false');
    fireEvent.click(btn);
    expect(onFlip).toHaveBeenCalledTimes(1);
  });

  it('shows availability, email and location on the back', () => {
    const { container } = render(<BadgeCard flipped />);
    const back = container.querySelector('[data-face="back"]') as HTMLElement;
    expect(back.textContent).toContain('Available for roles & freelance');
    expect(back.textContent).toContain('Bamenda, Cameroon');
    expect(screen.getByRole('link', { name: 'fadidevstudio@gmail.com' }).getAttribute('href')).toBe(
      'mailto:fadidevstudio@gmail.com',
    );
    expect(container.querySelector('[data-face="front"]')?.getAttribute('aria-hidden')).toBe('true');
    expect(screen.getByRole('button', { name: 'Flip badge' }).getAttribute('aria-pressed')).toBe('true');
  });

  it('flips itself when nobody controls it', () => {
    const { container } = render(<BadgeCard />);
    fireEvent.click(screen.getByRole('button', { name: 'Flip badge' }));
    expect(container.querySelector('[data-face="front"]')?.getAttribute('aria-hidden')).toBe('true');
  });
});

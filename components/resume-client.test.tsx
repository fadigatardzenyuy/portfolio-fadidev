// @vitest-environment jsdom
import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import ResumeClient from './resume-client';

afterEach(() => vi.unstubAllGlobals());

describe('Résumé', () => {
  it('keeps the résumé content and prints it as a PDF', () => {
    const print = vi.fn();
    vi.stubGlobal('print', print);
    const { container } = render(<ResumeClient />);
    expect(screen.getByRole('heading', { level: 1, name: /Abdul Fadiga/ })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Save as PDF/ }));
    expect(print).toHaveBeenCalledTimes(1);
    expect((container.querySelector('main') as HTMLElement).className).toMatch(/bg-paper/);
    expect(screen.getByRole('button', { name: /Save as PDF/ }).closest('.print\\:hidden')).not.toBeNull();
  });

  it('leads with the new title and roles, newest first', () => {
    render(<ResumeClient />);
    expect(screen.getByText('Full-Stack & DevOps Engineer')).toBeTruthy();
    const roles = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent);
    expect(roles.slice(0, 4)).toEqual(['Co-Founder & CTO', 'Software & DevOps Engineer', 'Web Department Lead', 'Web Lead']);
    expect(screen.getByText(/Migrated the backend from Next\.js to Express/)).toBeTruthy();
  });

  it('moves Zigex out of projects, and adds DevOps work, DevOps skills and teaching', () => {
    render(<ResumeClient />);
    const projects = screen.getByRole('heading', { level: 2, name: 'Key Projects' }).parentElement as HTMLElement;
    expect(projects.textContent).not.toMatch(/Zigex/);
    expect(screen.getByRole('heading', { level: 2, name: 'DevOps & Infrastructure' })).toBeTruthy();
    expect(screen.getByText(/21-page/)).toBeTruthy();
    for (const skill of ['Docker', 'GitHub Actions', 'AWS (EC2, S3, IAM, CloudWatch)', 'React Native', 'New Relic', 'Plesk']) {
      expect(screen.getByText(skill)).toBeTruthy();
    }
    expect(screen.getByRole('heading', { level: 2, name: 'Teaching' })).toBeTruthy();
  });
});

describe('Résumé: portfolio analytics', () => {
  it('lists the analytics system as a key project and MongoDB as a skill', () => {
    render(<ResumeClient />);
    const projects = screen.getByRole('heading', { level: 2, name: 'Key Projects' }).parentElement as HTMLElement;
    expect(projects.textContent).toMatch(/Portfolio Analytics/);
    expect(projects.textContent).toMatch(/MongoDB Atlas/);
    expect(projects.textContent).toMatch(/no IP addresses/);
    expect(screen.getByText('MongoDB')).toBeTruthy();
  });
});

// @vitest-environment jsdom
import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import ResumeClient from './resume-client';

afterEach(() => vi.unstubAllGlobals());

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

// @vitest-environment jsdom
import { act, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';

vi.mock('next/navigation', () => ({ useRouter: () => ({ push: vi.fn() }) }));

import { CommandCenter, openCommandCenter } from './command-center';

it('opens when the nav asks for it', () => {
  render(<CommandCenter />);
  expect(screen.queryByPlaceholderText(/search|type/i)).toBeNull();
  act(() => openCommandCenter());
  expect(screen.getByPlaceholderText(/search|type/i)).toBeTruthy();
});

it('is readable on the light site: light panel with dark text', () => {
  render(<CommandCenter />);
  act(() => openCommandCenter());
  const panel = screen.getByRole('dialog', { name: 'Command menu' });
  expect(panel.className).toMatch(/bg-white/);
  expect(panel.className).not.toMatch(/glass-card/);
});

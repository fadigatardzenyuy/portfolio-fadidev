// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { BrowserShot } from './browser-shot';

it('shows a screenshot at its real desktop shape inside a browser frame, so nothing is cropped', () => {
  const { container } = render(<BrowserShot src="/projects/zigex/landing.png" alt="Zigex home page" sizes="50vw" />);
  expect(screen.getByRole('img', { name: 'Zigex home page' })).toBeTruthy();
  const frame = container.querySelector('[data-browser-shot]') as HTMLElement;
  expect(frame.querySelector('[aria-hidden="true"]')?.querySelectorAll('span').length).toBe(3); // window dots
  expect((container.querySelector('[data-shot-viewport]') as HTMLElement).className).toMatch(/aspect-\[1913\/930\]/);
});

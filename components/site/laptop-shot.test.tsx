// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';

import { LaptopShot } from './laptop-shot';

it('draws a laptop with the capture whole on a 16:10 screen', () => {
  const { container } = render(<LaptopShot src="/projects/zigex/laptop.jpg" alt="Zigex on a laptop" sizes="50vw" />);
  expect(container.querySelector('[data-laptop-shot]')).not.toBeNull();
  expect(screen.getByAltText('Zigex on a laptop')).toBeTruthy();
  expect((container.querySelector('[data-laptop-screen]') as HTMLElement).className).toMatch(/aspect-\[16\/10\]/);
  expect(container.querySelector('[data-laptop-base]')).not.toBeNull();
});

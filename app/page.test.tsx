// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';


import Home from './page';

it('assembles the studio homepage with one h1 and the nav anchors', () => {
  const { container } = render(<Home />);
  expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  for (const id of ['work', 'about', 'contact']) expect(container.querySelector(`#${id}`)).not.toBeNull();
});

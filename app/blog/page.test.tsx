// @vitest-environment jsdom
import { render } from '@testing-library/react';
import { expect, it } from 'vitest';

import BlogListingPage from './page';

it('keeps the post count out of the word reveal, so its mask cannot clip it', () => {
  const { container } = render(<BlogListingPage />);
  const sup = container.querySelector('h1 sup') as HTMLElement;
  expect(sup.textContent).toMatch(/^\(\d{2}\)$/);
  expect(sup.closest('[data-reveal-words]')).toBeNull();
  expect(container.querySelector('h1 [data-reveal-words]')?.textContent).toBe('Writing');
});

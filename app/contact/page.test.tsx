// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import ContactPage from './page';

it('leads with the headline, the email and the 4-step form', () => {
  render(<ContactPage />);
  expect(screen.getByRole('heading', { level: 1, name: 'Tell me about the project' })).toBeTruthy();
  expect(screen.getByRole('link', { name: 'fadidevstudio@gmail.com' }).getAttribute('href')).toBe('mailto:fadidevstudio@gmail.com');
  for (const label of ['Where', 'Reply', 'Now']) expect(screen.getByText(label)).toBeTruthy();
  expect(screen.getByText('Step 1 of 4')).toBeTruthy();
});

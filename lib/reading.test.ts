import { expect, it } from 'vitest';
import { readingProgress } from './reading';

it('is the share of the scrollable page already read, 0–100', () => {
  expect(readingProgress(0, 3000, 1000)).toBe(0);
  expect(readingProgress(1000, 3000, 1000)).toBe(50);
  expect(readingProgress(2000, 3000, 1000)).toBe(100);
});
it('stays within 0–100 and handles pages shorter than the screen', () => {
  expect(readingProgress(5000, 3000, 1000)).toBe(100);
  expect(readingProgress(-20, 3000, 1000)).toBe(0);
  expect(readingProgress(0, 800, 1000)).toBe(100);
});

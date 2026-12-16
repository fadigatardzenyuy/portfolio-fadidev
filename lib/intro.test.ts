import { expect, it } from 'vitest';
import { INTRO_KEY, shouldShowIntro } from './intro';

it('plays on the first visit of a session', () => {
  expect(shouldShowIntro({ getItem: () => null }, false)).toBe(true);
});
it('does not replay once seen this session', () => {
  expect(shouldShowIntro({ getItem: (k) => (k === INTRO_KEY ? '1' : null) }, false)).toBe(false);
});
it('never plays with reduced motion', () => {
  expect(shouldShowIntro({ getItem: () => null }, true)).toBe(false);
});
it('does not play when storage is unavailable', () => {
  expect(shouldShowIntro(null, false)).toBe(false);
});

import { expect, it } from 'vitest';
import { bamendaTime, isDaytime } from './time';

it('shows Bamenda local time (UTC+1)', () => {
  expect(bamendaTime(new Date('2026-12-12T21:30:00Z'))).toBe('22:30');
});
it('knows day from night in Bamenda', () => {
  expect(isDaytime(new Date('2026-12-12T11:00:00Z'))).toBe(true);
  expect(isDaytime(new Date('2026-12-12T19:00:00Z'))).toBe(false);
  expect(isDaytime(new Date('2026-12-12T05:00:00Z'))).toBe(true); // 06:00 local
});

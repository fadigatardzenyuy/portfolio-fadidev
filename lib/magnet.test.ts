import { expect, it } from 'vitest';
import { magnetOffset } from './magnet';

const rect = { left: 100, top: 100, width: 100, height: 40 };

it('pulls toward the pointer by the strength', () => {
  expect(magnetOffset(150, 120, rect, 0.3)).toEqual({ x: 0, y: 0 });
  expect(magnetOffset(200, 140, rect, 0.3)).toEqual({ x: 15, y: 6 });
});

it('never pulls further than half the element size', () => {
  expect(magnetOffset(5000, 5000, rect, 1)).toEqual({ x: 50, y: 20 });
});

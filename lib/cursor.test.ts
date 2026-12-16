// @vitest-environment jsdom
import { expect, it } from 'vitest';
import { cursorLabel } from './cursor';

it('reads the label from the nearest data-cursor ancestor', () => {
  document.body.innerHTML = '<div data-cursor="View case"><a><img id="x"></a></div><p id="y"></p>';
  expect(cursorLabel(document.getElementById('x'))).toBe('View case');
});

it('is null outside labelled areas', () => {
  expect(cursorLabel(document.getElementById('y'))).toBeNull();
  expect(cursorLabel(null)).toBeNull();
});

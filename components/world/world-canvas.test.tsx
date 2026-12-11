// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { buildStops } from '@/lib/world/stops';
import WorldCanvas, { CanvasErrorBoundary } from './world-canvas';

afterEach(cleanup);

function Boom(): never {
  throw new Error('webgl exploded');
}

describe('CanvasErrorBoundary', () => {
  it('renders the fallback when the scene throws', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    render(
      <CanvasErrorBoundary fallback={<p>fallback</p>}>
        <Boom />
      </CanvasErrorBoundary>,
    );
    expect(screen.getByText('fallback')).toBeTruthy();
    spy.mockRestore();
  });
});

describe('WorldCanvas', () => {
  it('renders the static image and no canvas on the static tier', () => {
    const { container } = render(
      <WorldCanvas stops={buildStops([])} progressRef={{ current: 0 }} activeRef={{ current: -1 }} tier="static" />,
    );
    expect(screen.getByAltText('Mount Cameroon at dusk over the Atlantic')).toBeTruthy();
    expect(container.querySelector('canvas')).toBeNull();
  });
});

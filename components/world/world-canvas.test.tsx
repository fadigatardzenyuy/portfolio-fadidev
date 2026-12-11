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

describe('WorldCanvas fallback', () => {
  it('reports settled when it falls back to the static image, so the loader can hide', async () => {
    const { waitFor } = await import('@testing-library/react');
    const onReady = vi.fn();
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    // jsdom has no WebGL, so the renderer fails to build and the boundary catches it.
    render(
      <WorldCanvas stops={buildStops([])} progressRef={{ current: 0 }} activeRef={{ current: -1 }} tier="full" onReady={onReady} />,
    );
    await waitFor(() => expect(screen.getByAltText('Mount Cameroon at dusk over the Atlantic')).toBeTruthy());
    expect(onReady).toHaveBeenCalled();
    spy.mockRestore();
  });
});

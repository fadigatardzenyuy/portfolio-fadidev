// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { ServiceVisual } from './service-visual';

describe('ServiceVisual', () => {
  it('shows a photo full-bleed, without the browser frame', () => {
    const { container } = render(
      <ServiceVisual image="/services/mentoring-seed.jpg" photo={{ alt: 'Abdul mentoring at SEED' }} sizes="50vw" />,
    );
    expect(container.querySelector('[data-service-photo]')).not.toBeNull();
    expect(container.querySelector('[data-browser-shot]')).toBeNull();
    expect(screen.getByAltText('Abdul mentoring at SEED')).toBeTruthy();
  });

  it('shows a screenshot inside the browser frame', () => {
    const { container } = render(<ServiceVisual image="/projects/zigex/home.png" sizes="50vw" />);
    expect(container.querySelector('[data-browser-shot]')).not.toBeNull();
    expect(container.querySelector('[data-service-photo]')).toBeNull();
  });
});

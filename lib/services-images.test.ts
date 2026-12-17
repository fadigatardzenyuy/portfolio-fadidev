import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { SERVICES } from './services';

const imageOf = (slug: string) => SERVICES.find((s) => s.slug === slug)!.image;

describe('service images match what each service is about', () => {
  it('pairs each service with the project screen that shows it best', () => {
    expect(imageOf('ui-ux-design')).toBe('/projects/zigex/home.png');
    expect(imageOf('frontend-engineering')).toBe('/projects/rinork/home.png');
    expect(imageOf('full-stack-products')).toBe('/projects/camland/parcel.png');
    expect(imageOf('design-systems')).toBe('/projects/rinork/departments.png');
    expect(imageOf('mentoring-workshops')).toBe('/services/mentoring-seed.jpg');
    expect(SERVICES.find((s) => s.slug === 'mentoring-workshops')!.photo?.alt).toMatch(/SEED/);
  });

  it('uses a different image for every service, and every image exists', () => {
    const images = SERVICES.map((s) => s.image);
    expect(new Set(images).size).toBe(images.length);
    for (const i of images) expect(existsSync(join('public', i))).toBe(true);
  });
});

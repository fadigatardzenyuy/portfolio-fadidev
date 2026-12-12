// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('next/navigation', () => ({ usePathname: () => '/', useRouter: () => ({ push: vi.fn() }) }));
vi.mock('@/components/command-center', () => ({ CommandCenter: () => null, openCommandCenter: vi.fn() }));
vi.mock('lenis/react', () => ({ useLenis: () => undefined }));

import { SiteChrome } from './site-chrome';

describe('SiteChrome', () => {
  it('renders the desk surface and no aurora, noise or FAB', () => {
    const { container } = render(<SiteChrome><p>page</p></SiteChrome>);
    expect(screen.getByTestId('desk-surface')).toBeTruthy();
    expect(container.querySelector('.aurora-bg')).toBeNull();
    expect(container.querySelector('.noise-overlay')).toBeNull();
    expect(screen.queryByRole('button', { name: /quick actions|hire me/i })).toBeNull();
    expect(screen.getByText('page')).toBeTruthy();
  });
});

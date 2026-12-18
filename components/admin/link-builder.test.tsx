// @vitest-environment jsdom
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { LinkBuilder } from './link-builder';

afterEach(() => vi.unstubAllGlobals());

describe('LinkBuilder', () => {
  it('turns a name into a tagged link to the chosen page, and copies it', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal('navigator', { ...navigator, clipboard: { writeText } });
    render(<LinkBuilder site="https://fadidev.com" />);
    expect((screen.getByRole('button', { name: 'Copy link' }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.change(screen.getByLabelText('Who is it for?'), { target: { value: 'Acme Corp!' } });
    fireEvent.change(screen.getByLabelText('Page'), { target: { value: '/resume' } });
    expect(screen.getByText('https://fadidev.com/resume?ref=acme-corp')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Copy link' }));
    await waitFor(() => expect(writeText).toHaveBeenCalledWith('https://fadidev.com/resume?ref=acme-corp'));
    expect(await screen.findByRole('button', { name: 'Copied' })).toBeTruthy();
  });
});

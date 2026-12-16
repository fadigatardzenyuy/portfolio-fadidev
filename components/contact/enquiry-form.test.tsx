// @vitest-environment jsdom
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { EnquiryForm } from './enquiry-form';

afterEach(() => vi.unstubAllGlobals());

const next = () => fireEvent.click(screen.getByRole('button', { name: /Continue/ }));

describe('EnquiryForm', () => {
  it('walks Services → Scope → Details → Review and posts to /api/contact', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ success: true }) });
    vi.stubGlobal('fetch', fetchMock);
    render(<EnquiryForm />);

    expect(screen.getByText('Step 1 of 4')).toBeTruthy();
    fireEvent.click(screen.getByRole('checkbox', { name: /UI\/UX design/ }));
    next();

    expect(screen.getByText('Step 2 of 4')).toBeTruthy();
    fireEvent.click(screen.getAllByRole('radio')[0]);
    fireEvent.click(screen.getByRole('radio', { name: /Flexible/ }));
    next();

    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Ada' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'ada@example.com' } });
    fireEvent.change(screen.getByLabelText(/Tell me about it/), { target: { value: 'A booking app.' } });
    next();

    expect(screen.getByText('Step 4 of 4')).toBeTruthy();
    expect(screen.getByText('UI/UX design')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Send enquiry/ }));

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('/api/contact');
    const body = JSON.parse(init.body);
    expect(body.name).toBe('Ada');
    expect(body.email).toBe('ada@example.com');
    expect(body.message).toMatch(/^Services: UI\/UX design/);
    expect(await screen.findByText(/Thanks, Ada/)).toBeTruthy();
  });

  it('shows the server error and keeps the answers', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, json: async () => ({ error: 'Failed to send email.' }) }));
    render(<EnquiryForm />);
    fireEvent.click(screen.getByRole('checkbox', { name: /Design systems/ }));
    next();
    fireEvent.click(screen.getAllByRole('radio')[0]);
    fireEvent.click(screen.getByRole('radio', { name: /Flexible/ }));
    next();
    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Ada' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'ada@example.com' } });
    fireEvent.change(screen.getByLabelText(/Tell me about it/), { target: { value: 'Hi' } });
    next();
    fireEvent.click(screen.getByRole('button', { name: /Send enquiry/ }));
    expect(await screen.findByRole('alert')).toBeTruthy();
    expect(screen.getByText('Step 4 of 4')).toBeTruthy();
  });

  it('lets you go back a step', () => {
    render(<EnquiryForm />);
    fireEvent.click(screen.getByRole('checkbox', { name: /UI\/UX design/ }));
    next();
    fireEvent.click(screen.getByRole('button', { name: 'Back' }));
    expect(screen.getByText('Step 1 of 4')).toBeTruthy();
    expect((screen.getByRole('checkbox', { name: /UI\/UX design/ }) as HTMLInputElement).checked).toBe(true);
  });
});

describe('EnquiryForm feedback and focus', () => {
  it('explains what is missing instead of silently refusing to continue', () => {
    render(<EnquiryForm />);
    next();
    expect(screen.getByText('Step 1 of 4')).toBeTruthy();
    expect(screen.getByRole('alert').textContent).toMatch(/Choose at least one service/);
  });

  it('flags an invalid email on the details step and links the message to the field', () => {
    render(<EnquiryForm />);
    fireEvent.click(screen.getByRole('checkbox', { name: /UI\/UX design/ }));
    next();
    fireEvent.click(screen.getAllByRole('radio')[0]);
    fireEvent.click(screen.getByRole('radio', { name: /Flexible/ }));
    next();
    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Ada' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'ada@gmail' } });
    fireEvent.change(screen.getByLabelText(/Tell me about it/), { target: { value: 'Hi' } });
    next();
    const email = screen.getByLabelText('Email');
    expect(email.getAttribute('aria-invalid')).toBe('true');
    const msg = document.getElementById(email.getAttribute('aria-describedby') as string);
    expect(msg?.textContent).toMatch(/valid email/);
    expect(screen.getByText('Step 3 of 4')).toBeTruthy();
  });

  it('moves focus to the new step heading', () => {
    render(<EnquiryForm />);
    fireEvent.click(screen.getByRole('checkbox', { name: /UI\/UX design/ }));
    next();
    expect(document.activeElement?.textContent).toMatch(/What stage is it at\?/);
  });

  it('shows where keyboard focus is on choice cards', () => {
    render(<EnquiryForm />);
    const label = screen.getByRole('checkbox', { name: /UI\/UX design/ }).closest('label') as HTMLElement;
    expect(label.className).toMatch(/has-\[:focus-visible\]:ring-2/);
  });
});

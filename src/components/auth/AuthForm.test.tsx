// This file handles AuthForm.test.tsx logic.
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import AuthForm from './AuthForm';

describe('AuthForm', () => {
  it('shows error when password is too short', async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);

    render(<AuthForm mode="login" loading={false} onSubmit={onSubmit} />);

    fireEvent.change(screen.getByLabelText('Email'), {
      target: { value: 'student@example.com' }
    });
    fireEvent.change(screen.getByPlaceholderText('Your password'), {
      target: { value: '123' }
    });

    fireEvent.click(screen.getByRole('button', { name: 'Log In' }));

    expect(await screen.findByText('Password must be at least 6 characters.')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('calls submit with valid register data', async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);

    render(<AuthForm mode="register" loading={false} onSubmit={onSubmit} />);

    fireEvent.change(screen.getByPlaceholderText('Your full name'), {
      target: { value: 'Jane Doe' }
    });
    fireEvent.change(screen.getByLabelText('Email'), {
      target: { value: 'jane@example.com' }
    });
    fireEvent.change(screen.getByPlaceholderText('Your password'), {
      target: { value: 'secret123' }
    });

    fireEvent.click(screen.getByRole('button', { name: 'Create Account' }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledTimes(1);
    });

    expect(onSubmit).toHaveBeenCalledWith({
      name: 'Jane Doe',
      email: 'jane@example.com',
      password: 'secret123'
    });
  });
});

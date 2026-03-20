// This file handles AuthForm.tsx logic.
import { useState } from 'react';
import Button from '../ui/Button';

export type AuthMode = 'login' | 'register';

export interface AuthSubmitValues {
  name: string;
  email: string;
  password: string;
}

interface AuthFormProps {
  mode: AuthMode;
  loading: boolean;
  onSubmit: (values: AuthSubmitValues) => Promise<void>;
}

export default function AuthForm({ mode, loading, onSubmit }: AuthFormProps): JSX.Element {
  const [values, setValues] = useState<AuthSubmitValues>({
    name: '',
    email: '',
    password: ''
  });

  const [error, setError] = useState<string>('');

  function setField(name: keyof AuthSubmitValues, value: string): void {
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();

    // We keep validation simple for MVP.
    if (mode === 'register' && !values.name.trim()) {
      setError('Please add your name.');
      return;
    }

    if (!values.email.trim()) {
      setError('Please add your email.');
      return;
    }

    if (!values.password || values.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setError('');
    await onSubmit(values);
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit} noValidate>
      {mode === 'register' ? (
        <label className="field">
          Name
          <input
            type="text"
            placeholder="Your full name"
            value={values.name}
            onChange={(event) => setField('name', event.target.value)}
          />
        </label>
      ) : null}

      <label className="field">
        Email
        <input
          type="email"
          placeholder="you@example.com"
          value={values.email}
          onChange={(event) => setField('email', event.target.value)}
        />
      </label>

      <label className="field">
        Password
        <input
          type="password"
          placeholder="Your password"
          value={values.password}
          onChange={(event) => setField('password', event.target.value)}
        />
      </label>

      {error ? <p className="inline-error">{error}</p> : null}

      <Button type="submit" disabled={loading}>
        {loading ? 'Please wait...' : mode === 'login' ? 'Log In' : 'Create Account'}
      </Button>
    </form>
  );
}

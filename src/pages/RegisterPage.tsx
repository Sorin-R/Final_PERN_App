// This file handles RegisterPage.tsx logic.
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthCard from '../components/auth/AuthCard';
import AuthFooterLink from '../components/auth/AuthFooterLink';
import AuthForm, { type AuthSubmitValues } from '../components/auth/AuthForm';
import { useAuth } from '../hooks/useAuth';

export default function RegisterPage(): JSX.Element {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  async function handleSubmit(values: AuthSubmitValues): Promise<void> {
    setLoading(true);
    setError('');

    const result = await register(values.name, values.email, values.password);

    if (!result.ok) {
      setError(result.message ?? 'Could not create account.');
      setLoading(false);
      return;
    }

    setLoading(false);
    navigate('/dashboard');
  }

  return (
    <AuthCard title="Create Account" subtitle="Start tracking your applications today.">
      <AuthForm mode="register" loading={loading} onSubmit={handleSubmit} />
      {error ? <p className="inline-error">{error}</p> : null}
      <AuthFooterLink mode="register" />
    </AuthCard>
  );
}

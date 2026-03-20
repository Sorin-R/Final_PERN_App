// This file handles LoginPage.tsx logic.
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthCard from '../components/auth/AuthCard';
import AuthFooterLink from '../components/auth/AuthFooterLink';
import AuthForm, { type AuthSubmitValues } from '../components/auth/AuthForm';
import { useAuth } from '../hooks/useAuth';

export default function LoginPage(): JSX.Element {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  async function handleSubmit(values: AuthSubmitValues): Promise<void> {
    setLoading(true);
    setError('');

    // Page calls auth hook, then decides where to navigate.
    const result = await login(values.email, values.password);

    if (!result.ok) {
      setError(result.message ?? 'Could not login.');
      setLoading(false);
      return;
    }

    setLoading(false);
    navigate('/dashboard');
  }

  return (
    <AuthCard title="Welcome Back" subtitle="Sign in to continue your job tracking.">
      <AuthForm mode="login" loading={loading} onSubmit={handleSubmit} />
      {error ? <p className="inline-error">{error}</p> : null}
      <AuthFooterLink mode="login" />
    </AuthCard>
  );
}

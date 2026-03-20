// This file handles AuthCard.tsx logic.
import type { ReactNode } from 'react';
import Card from '../ui/Card';

interface AuthCardProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

export default function AuthCard({ title, subtitle, children }: AuthCardProps): JSX.Element {
  return (
    <Card className="auth-card">
      <h1>{title}</h1>
      <p>{subtitle}</p>
      {children}
    </Card>
  );
}

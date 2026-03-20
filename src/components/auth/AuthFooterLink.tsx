// This file handles AuthFooterLink.tsx logic.
import { Link } from 'react-router-dom';
import type { AuthMode } from './AuthForm';

interface AuthFooterLinkProps {
  mode: AuthMode;
}

export default function AuthFooterLink({ mode }: AuthFooterLinkProps): JSX.Element {
  if (mode === 'login') {
    return (
      <p>
        New here? <Link to="/register">Create an account</Link>
      </p>
    );
  }

  return (
    <p>
      Already have an account? <Link to="/login">Go to login</Link>
    </p>
  );
}

// This file handles AuthLayout.tsx logic.
import { Outlet } from 'react-router-dom';

export default function AuthLayout(): JSX.Element {
  return (
    <main className="auth-layout">
      <Outlet />
    </main>
  );
}

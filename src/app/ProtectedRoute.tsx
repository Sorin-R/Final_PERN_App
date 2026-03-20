// This file handles ProtectedRoute.tsx logic.
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function ProtectedRoute(): JSX.Element {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <div className="loading">Loading session...</div>;
  }

  if (!isAuthenticated) {
    // We keep the previous path in state, useful for future redirects.
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}

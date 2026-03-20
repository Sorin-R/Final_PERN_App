// This file handles App.tsx logic.
import { AuthProvider } from '../context/AuthContext';
import { AppRoutes } from './routes';

export default function App(): JSX.Element {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}

// This file handles TopNav.tsx logic.
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Button from '../ui/Button';

interface TopNavProps {
  onOpenMenu: () => void;
}

export default function TopNav({ onOpenMenu }: TopNavProps): JSX.Element {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout(): void {
    logout();
    navigate('/login');
  }

  return (
    <header className="top-nav">
      <div className="nav-left">
        <Button type="button" variant="secondary" onClick={onOpenMenu} aria-label="Open navigation menu">
          ☰
        </Button>
        <strong>CareerSwitch Tracker</strong>
      </div>

      <div className="nav-right">
        <span className="muted">{user ? `Hello, ${user.name}` : 'Hello'}</span>
        <Button type="button" variant="secondary" onClick={handleLogout}>
          Logout
        </Button>
      </div>
    </header>
  );
}

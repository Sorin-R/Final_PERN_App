// This file handles MobileDrawer.tsx logic.
import { NavLink } from 'react-router-dom';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileDrawer({ isOpen, onClose }: MobileDrawerProps): JSX.Element {
  return (
    <>
      {isOpen ? <button className="drawer-overlay" type="button" onClick={onClose} aria-label="Close menu" /> : null}

      <aside className={`mobile-drawer ${isOpen ? 'open' : ''}`} aria-hidden={!isOpen}>
        <h3>Menu</h3>

        <ul>
          <li>
            <NavLink to="/dashboard" onClick={onClose}>
              Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink to="/applications" onClick={onClose}>
              Applications
            </NavLink>
          </li>
          <li>
            <NavLink to="/applications/new" onClick={onClose}>
              Add New
            </NavLink>
          </li>
        </ul>
      </aside>
    </>
  );
}

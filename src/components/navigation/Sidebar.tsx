// This file handles Sidebar.tsx logic.
import { NavLink } from 'react-router-dom';

export default function Sidebar(): JSX.Element {
  return (
    <aside className="sidebar" aria-label="Main navigation">
      <ul>
        <li>
          <NavLink to="/dashboard" className={({ isActive }) => (isActive ? 'active' : '')}>
            Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink to="/applications" className={({ isActive }) => (isActive ? 'active' : '')}>
            Applications
          </NavLink>
        </li>
        <li>
          <NavLink to="/applications/new" className={({ isActive }) => (isActive ? 'active' : '')}>
            Add New
          </NavLink>
        </li>
      </ul>
    </aside>
  );
}

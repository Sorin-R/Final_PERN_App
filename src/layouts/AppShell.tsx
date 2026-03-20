// This file handles AppShell.tsx logic.
import { Outlet } from 'react-router-dom';
import { useState } from 'react';
import TopNav from '../components/navigation/TopNav';
import Sidebar from '../components/navigation/Sidebar';
import MobileDrawer from '../components/navigation/MobileDrawer';

export default function AppShell(): JSX.Element {
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);

  return (
    <div className="app-shell">
      <Sidebar />

      <div className="main-content">
        <TopNav onOpenMenu={() => setIsDrawerOpen(true)} />

        <div className="content-panel">
          <Outlet />
        </div>
      </div>

      <MobileDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
    </div>
  );
}

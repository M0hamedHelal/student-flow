import { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

export default function Layout() {
  const [collapsed, setCollapsed] = useState(
    () => localStorage.getItem('sidebar') === 'collapsed'
  );
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('sidebar', collapsed ? 'collapsed' : 'open');
  }, [collapsed]);

  const handleMenuClick = () => {
    if (window.innerWidth <= 700) setMobileOpen((open) => !open);
    else setCollapsed((value) => !value);
  };

  const classes = [
    'app-layout',
    collapsed ? 'is-collapsed' : '',
    mobileOpen ? 'mobile-open' : '',
  ].join(' ');

  return (
    <div className={classes}>
      <Sidebar onNavigate={() => setMobileOpen(false)} />
      <div className="sidebar-overlay" onClick={() => setMobileOpen(false)} />
      <div className="app-main">
        <Navbar onMenuClick={handleMenuClick} />
        <main className="app-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
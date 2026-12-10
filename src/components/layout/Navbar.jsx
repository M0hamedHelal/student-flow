import { useLocation } from 'react-router-dom';
import {
  Menu,
  LayoutDashboard,
  BookOpen,
  ListChecks,
  User,
  Compass,
  CalendarDays,
} from 'lucide-react';

function getPage(pathname) {
  if (pathname === '/') return { title: 'Dashboard', Icon: LayoutDashboard };
  if (pathname.startsWith('/courses/')) return { title: 'Course Details', Icon: BookOpen };
  if (pathname.startsWith('/courses')) return { title: 'Courses', Icon: BookOpen };
  if (pathname.startsWith('/tasks/')) return { title: 'Task Details', Icon: ListChecks };
  if (pathname.startsWith('/tasks')) return { title: 'Tasks', Icon: ListChecks };
  if (pathname.startsWith('/profile')) return { title: 'Profile & Settings', Icon: User };
  return { title: 'Page Not Found', Icon: Compass };
}

export default function Navbar({ onMenuClick }) {
  const { pathname } = useLocation();
  const { title, Icon } = getPage(pathname);
  const today = new Date().toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          className="menu-btn"
          onClick={onMenuClick}
          aria-label="Toggle sidebar"
        >
          <Menu size={22} />
        </button>
        <Icon size={22} className="navbar-icon" />
        <h1 className="navbar-title">{title}</h1>
      </div>
      <span className="navbar-date">
        <CalendarDays size={16} />
        {today}
      </span>
    </header>
  );
}
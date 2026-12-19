import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  ListChecks,
  User,
  Moon,
  Sun,
  GraduationCap,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/courses', label: 'Courses', icon: BookOpen },
  { to: '/tasks', label: 'Tasks', icon: ListChecks },
  { to: '/profile', label: 'Profile', icon: User },
];

export default function Sidebar({ onNavigate }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <GraduationCap size={26} />
        <h2 className="sidebar-logo">student-flow</h2>
      </div>

      <nav className="sidebar-nav">
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            title={label}
            onClick={onNavigate}
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            <Icon size={20} />
            <span className="nav-text">{label}</span>
          </NavLink>
        ))}
      </nav>

      <button className="theme-btn" onClick={toggleTheme} title="Toggle theme">
        {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        <span className="nav-text">
          {theme === 'light' ? 'Dark mode' : 'Light mode'}
        </span>
      </button>
    </aside>
  );
}
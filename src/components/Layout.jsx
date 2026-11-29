import { NavLink, Outlet } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { Button } from './ui/Button.jsx';

const linkClass = ({ isActive }) =>
  `${isActive ? 'text-fg font-semibold' : 'text-muted'} hover:text-fg focus-visible:outline-2 focus-visible:outline-primary`;

export default function Layout() {
  const { theme, toggle } = useTheme();
  const { user, logout } = useAuth();
  return (
    <>
      <header className="border-b border-line bg-surface">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 p-4">
          <span className="mr-auto text-lg font-semibold">frontend-lab</span>
          <NavLink to="/" className={linkClass}>Home</NavLink>
          <NavLink to="/users" className={linkClass} onMouseEnter={() => import("../pages/Users.jsx")}>Users</NavLink>
          <NavLink to="/profile" className={linkClass}>Profile</NavLink>
          {user ? (
            <Button variant="ghost" onClick={logout}>Logout ({user.name})</Button>
          ) : (
            <NavLink to="/login" className={linkClass}>Login</NavLink>
          )}
          <Button variant="ghost" onClick={toggle} aria-label="Toggle theme">
            {theme === 'dark' ? '☀️' : '🌙'}
          </Button>
        </nav>
      </header>
      <main className="mx-auto max-w-6xl p-4 md:p-8"><Outlet /></main>
    </>
  );
}

import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
export default function Navbar() {
  const { config } = useApp();
  const { pathname } = useLocation();
  const links = [
    { to: '/',        label: 'Products',     icon: '📦' },
    { to: '/orders',  label: 'Orders',       icon: '📋' },
    { to: '/create',  label: 'New Order',    icon: '➕' },
  ];
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <span className="navbar-logo">⚡</span>
        <span className="navbar-title">{config.appName}</span>
        <span className="navbar-version">v{config.version}</span>
      </div>
      <nav className="navbar-nav">
        {links.map(({ to, label, icon }) => (
          <Link
            key={to}
            to={to}
            className={`nav-link ${pathname === to ? 'active' : ''}`}
          >
            <span className="nav-icon">{icon}</span>
            <span>{label}</span>
          </Link>
        ))}
      </nav>
    </header>
  );
}

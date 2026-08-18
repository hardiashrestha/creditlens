import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Logo } from './ui';
import { LogOut, User, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isActive = (p) => location.pathname === p || location.pathname.startsWith(p + '/');

  const publicLinks = [
    { to: '/', label: 'Home' },
    { to: '/marketplace', label: 'Marketplace' },
    { to: '/scores', label: 'Scores' },
    { to: '/satellite-mrv', label: 'Satellite MRV' },
    { to: '/about', label: 'About' },
  ];

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <nav className="nav">
      <div className="container nav-inner">
        <Link to="/" className="nav-logo">
          <Logo />
          <span>Credit<span style={{ fontWeight: 400 }}>Lens</span></span>
        </Link>
        <div className="nav-links">
          {publicLinks.map(l => (
            <Link key={l.to} to={l.to} className={`nav-link ${isActive(l.to) && l.to !== '/' ? 'active' : location.pathname === '/' && l.to === '/' ? 'active' : ''}`}>
              {l.label}
            </Link>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {isAuthenticated ? (
            <>
              <Link to={user.role === 'admin' ? '/admin' : user.role === 'developer' ? '/developer' : '/dashboard'}
                className="btn btn-secondary btn-sm">
                <User size={14} /> {user.role === 'admin' ? 'Admin' : 'Dashboard'}
              </Link>
              <button onClick={handleLogout} className="btn btn-ghost btn-sm" title="Sign out">
                <LogOut size={16} />
              </button>
            </>
          ) : (
            <Link to="/login" className="btn btn-primary btn-sm">Sign In</Link>
          )}
          <button className="btn btn-icon" onClick={() => setMobileOpen(!mobileOpen)}
            style={{ display: 'none' }}>
            {mobileOpen ? <X size={20}/> : <Menu size={20}/>}
          </button>
        </div>
      </div>
    </nav>
  );
}

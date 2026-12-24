import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Navigation.css';

function Navigation() {
  const location = useLocation();
  const { user, logout } = useAuth();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  // Don't show navigation on landing page, login, or signup
  if (location.pathname === '/' || location.pathname === '/login' || location.pathname === '/signup') {
    return null;
  }

  return (
    <nav className="navigation">
      <div className="nav-container">
        <Link to="/" className="nav-brand">
          Notes
        </Link>
        
        <ul className="nav-links">
          <li>
            <Link to="/notes" className={isActive('/notes')}>
              My Notes
            </Link>
          </li>
          <li>
            <Link to="/create" className={`nav-cta ${isActive('/create')}`}>
              + New Note
            </Link>
          </li>
          {user && (
            <>
              <li className="user-info">
                <span>👤 {user.username}</span>
              </li>
              <li>
                <button onClick={logout} className="logout-button">
                  Logout
                </button>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navigation;

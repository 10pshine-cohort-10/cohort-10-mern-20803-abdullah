import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navigation.css';

function Navigation() {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  // Don't show navigation on landing page
  if (location.pathname === '/') {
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
        </ul>
      </div>
    </nav>
  );
}

export default Navigation;

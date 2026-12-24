import React, { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import './DashboardLayout.css';

function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notebooksOpen, setNotebooksOpen] = useState(true);
  const [addOpen, setAddOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [query, setQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { theme, toggleTheme, isDark } = useTheme();

  const params = new URLSearchParams(location.search);
  const notebook = params.get('notebook');
  const view = params.get('view');
  const displayName = user?.username || user?.name || 'Your account';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const submitSearch = (event) => {
    event.preventDefault();
    const next = query.trim();
    navigate(next ? `/notes?search=${encodeURIComponent(next)}` : '/notes');
  };

  const notesActive = location.pathname === '/notes' && !notebook && !view;

  return (
    <div className="noteplus-app">
      <aside className={`np-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="np-sidebar-logo">
          <Link to="/notes" className="np-brand">
            <span className="np-brand-mark">
              <i className="ri-sticky-note-line" />
            </span>
            <span className="np-brand-name">ScribeFlow</span>
          </Link>
          <button type="button" className="np-sidebar-close" onClick={() => setSidebarOpen(false)} aria-label="Close menu">
            <i className="ri-close-line" />
          </button>
        </div>

        <div className="np-user">
          <button type="button" className="np-user-toggle" onClick={() => setUserOpen((open) => !open)}>
            <span className="np-avatar">{displayName.slice(0, 1).toUpperCase()}</span>
            <span className="np-user-name">{displayName}</span>
            <i className="ri-arrow-down-s-line" />
          </button>
          {userOpen && (
            <div className="np-dropdown">
              <button type="button" onClick={() => navigate('/profile')}>
                <i className="ri-user-line" /> My Profile
              </button>
              <button type="button" onClick={handleLogout}>
                <i className="ri-logout-box-r-line" /> Logout
              </button>
            </div>
          )}
        </div>

        <form className="np-side-search" onSubmit={submitSearch}>
          <i className="ri-search-line" />
          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search"
            aria-label="Search notes"
          />
        </form>

        <div className="np-add">
          <button type="button" className="np-add-btn" onClick={() => setAddOpen((open) => !open)}>
            <span><i className="ri-add-line" /> Add New</span>
            <i className="ri-arrow-down-s-line" />
          </button>
          {addOpen && (
            <div className="np-dropdown">
              <Link to="/create?type=blank" onClick={() => setAddOpen(false)}>
                <i className="ri-sticky-note-line" /> Blank Notes
              </Link>
              <Link to="/create?type=todo" onClick={() => setAddOpen(false)}>
                <i className="ri-todo-line" /> To-do
              </Link>
              <Link to="/create?type=essay" onClick={() => setAddOpen(false)}>
                <i className="ri-booklet-line" /> Essay Notes
              </Link>
              <Link to="/create?type=daily" onClick={() => setAddOpen(false)}>
                <i className="ri-donut-chart-line" /> Daily Reflection
              </Link>
            </div>
          )}
        </div>

        <nav className="np-menu" aria-label="Dashboard">
          <NavLink to="/notes" className={() => (notesActive ? 'active' : '')} onClick={() => setSidebarOpen(false)}>
            <i className="ri-newspaper-line" />
            <span>Your Notes</span>
          </NavLink>

          <button type="button" className={`np-parent ${notebook ? 'active' : ''}`} onClick={() => setNotebooksOpen((open) => !open)}>
            <i className="ri-folder-3-line" />
            <span>Notebooks</span>
            <i className={`ri-arrow-${notebooksOpen ? 'down' : 'right'}-s-line np-caret`} />
          </button>
          {notebooksOpen && (
            <div className="np-submenu">
              <NavLink to="/notes?notebook=Project%20Plans" className={() => (notebook === 'Project Plans' ? 'active' : '')} onClick={() => setSidebarOpen(false)}>
                <i className="ri-folder-line" /> Project Plans
              </NavLink>
              <NavLink to="/notes?notebook=Routine%20Notes" className={() => (notebook === 'Routine Notes' ? 'active' : '')} onClick={() => setSidebarOpen(false)}>
                <i className="ri-folder-line" /> Routine Notes
              </NavLink>
              <NavLink to="/notes?notebook=Planning" className={() => (notebook === 'Planning' ? 'active' : '')} onClick={() => setSidebarOpen(false)}>
                <i className="ri-folder-line" /> Planning
              </NavLink>
            </div>
          )}

          <NavLink to="/notes?view=reminder" className={() => (view === 'reminder' ? 'active' : '')} onClick={() => setSidebarOpen(false)}>
            <i className="ri-time-line" />
            <span>Reminder</span>
          </NavLink>
          <NavLink to="/notes?view=tags" className={() => (view === 'tags' ? 'active' : '')} onClick={() => setSidebarOpen(false)}>
            <i className="ri-price-tag-3-line" />
            <span>Tags</span>
          </NavLink>
          <NavLink to="/notes?view=bin" className={() => (view === 'bin' ? 'active' : '')} onClick={() => setSidebarOpen(false)}>
            <i className="ri-delete-bin-line" />
            <span>Bin</span>
          </NavLink>
          
          <button 
            type="button" 
            className="np-theme-toggle" 
            onClick={toggleTheme}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 20px',
              background: 'none',
              border: 'none',
              color: 'inherit',
              cursor: 'pointer',
              width: '100%',
              fontSize: '15px',
              textAlign: 'left'
            }}
          >
            <i className={`fas ${isDark ? 'fa-sun' : 'fa-moon'}`} style={{ fontSize: '18px', minWidth: '20px' }}></i>
            <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
        </nav>

        <div className="np-upgrade">
          <p>Set a business account to explore premium features</p>
          <button type="button" onClick={() => navigate('/notes')}>Upgrade</button>
        </div>
      </aside>

      {sidebarOpen && <button type="button" className="np-backdrop" aria-label="Close menu" onClick={() => setSidebarOpen(false)} />}

      <div className="np-main">
        <header className="np-topbar">
          <button type="button" className="np-menu-btn" onClick={() => setSidebarOpen(true)} aria-label="Open menu">
            <i className="ri-menu-line" />
          </button>
          <form className="np-top-search" onSubmit={submitSearch}>
            <i className="ri-search-line" />
            <input
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="type here to search..."
              aria-label="Search notes"
            />
          </form>
          <div className="np-top-actions">
            <button type="button" className="np-icon-btn" onClick={() => navigate('/notes?view=reminder')} aria-label="Reminders">
              <i className="ri-notification-3-line" />
            </button>
            <button type="button" className="np-avatar np-avatar-sm" onClick={() => navigate('/profile')} aria-label="Profile">
              {displayName.slice(0, 1).toUpperCase()}
            </button>
          </div>
        </header>

        <div className="np-content">{children}</div>

        <footer className="np-footer">
          <div>
            <Link to="/">Privacy Policy</Link>
            <Link to="/">Terms of Use</Link>
          </div>
          <span>© {new Date().getFullYear()} ScribeFlow</span>
        </footer>
      </div>
    </div>
  );
}

export default DashboardLayout;

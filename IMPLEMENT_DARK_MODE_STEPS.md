# Quick Dark Mode Implementation

## Run These Commands:

```bash
# 1. Switch to dashboard branch
git checkout feature/search-filter

# 2. Create dark mode branch from there
git checkout -b feature/dark-mode

# 3. Files are already created:
#    - frontend/src/contexts/ThemeContext.js ✅
#    - frontend/src/styles/dark-mode.css ✅
```

## Now manually edit 2 files:

### File 1: frontend/src/App.js

**Add these 2 lines at the top (after other imports):**
```javascript
import { ThemeProvider } from './contexts/ThemeContext';
import './styles/dark-mode.css';
```

**Wrap the app (find the `return` in `App` function and change it to):**
```javascript
return (
  <Router
    future={{
      v7_startTransition: true,
      v7_relativeSplatPath: true,
    }}
  >
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  </Router>
);
```

### File 2: frontend/src/components/DashboardLayout.js

**Add import at top:**
```javascript
import { useTheme } from '../contexts/ThemeContext';
```

**Add this line inside the component (after other hooks):**
```javascript
const { theme, toggleTheme, isDark } = useTheme();
```

**Add this button in the sidebar menu (find the `<ul className="navbar-nav">` and add before `</ul>`):**
```javascript
<li className="nav-item">
  <button onClick={toggleTheme} className="nav-link theme-toggle-btn" style={{background: 'none', border: 'none', width: '100%', textAlign: 'left', cursor: 'pointer'}}>
    <i className={`fas ${isDark ? 'fa-sun' : 'fa-moon'}`}></i>
    {sidebarOpen && <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>}
  </button>
</li>
```

## Test It:

```bash
cd frontend
npm start
```

Click the moon icon in sidebar - it should toggle dark mode!

## Commit It:

```bash
git add .
git commit -m "feat: Add dark mode toggle"
git push myfork feature/dark-mode
```

Done! 🌙

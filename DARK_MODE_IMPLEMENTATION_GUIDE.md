# 🌙 Dark Mode Implementation Guide

## Important Note
Since the dashboard redesign is in PR #6 (not yet merged), we need to add dark mode on top of that branch.

## Step-by-Step Instructions

### Step 1: Switch to the correct branch

```bash
git checkout feature/search-filter
git checkout -b feature/dark-mode
```

### Step 2: Files Already Created ✅

I've already created these files for you:
- `frontend/src/contexts/ThemeContext.js` ✅
- `frontend/src/styles/dark-mode.css` ✅

### Step 3: Update App.js

**File:** `frontend/src/App.js`

Add these imports at the top:
```javascript
import { ThemeProvider } from './contexts/ThemeContext';
import './styles/dark-mode.css';
```

Wrap your app with ThemeProvider:
```javascript
function App() {
  return (
    <Router
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <ThemeProvider>  {/* Add this */}
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </ThemeProvider>  {/* Add this */}
    </Router>
  );
}
```

### Step 4: Add Theme Toggle to DashboardLayout

**File:** `frontend/src/components/DashboardLayout.js`

Add import at the top:
```javascript
import { useTheme } from '../contexts/ThemeContext';
```

Inside the component, add the theme hook:
```javascript
const { theme, toggleTheme, isDark } = useTheme();
```

Add the toggle button in the sidebar menu (after the Profile link):
```javascript
<li className="nav-item">
  <button onClick={toggleTheme} className="nav-link theme-toggle-btn">
    <i className={`fas ${isDark ? 'fa-sun' : 'fa-moon'}`}></i>
    {sidebarOpen && <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>}
  </button>
</li>
```

Add CSS for the toggle button in `DashboardLayout.css`:
```css
.theme-toggle-btn {
  background: none;
  border: none;
  width: 100%;
  text-align: left;
  cursor: pointer;
}

.theme-toggle-btn:hover {
  background-color: rgba(255, 255, 255, 0.1);
}
```

### Step 5: Test It!

1. Run the servers:
```bash
START_DASHBOARD_TEST.bat
```

2. Login to the app

3. Look for the moon/sun icon in the sidebar

4. Click it to toggle between light and dark mode!

### Step 6: Commit and Push

```bash
git add .
git commit -m "feat: Add dark mode toggle with theme persistence"
git push myfork feature/dark-mode
```

### Step 7: Create PR

Create a new PR that is **stacked on PR #6** (feature/search-filter)

---

## What Dark Mode Does

✅ Toggles between light and dark themes
✅ Saves preference to localStorage
✅ Applies dark colors to all components
✅ Smooth transitions between themes
✅ Moon/Sun icon in sidebar
✅ Works on all pages

## Color Scheme

### Dark Mode Colors:
- Background: #1a202c (dark blue-gray)
- Cards: #2d3748 (lighter gray)
- Text: #e2e8f0 (light gray)
- Sidebar: Darker gradient
- Borders: #4a5568

### Light Mode Colors:
- Background: #f8f9fa (light gray)
- Cards: #ffffff (white)
- Text: #5a5c69 (dark gray)
- Sidebar: Blue gradient
- Borders: #e3e6f0

---

## Alternative: Quick Implementation Script

Run this batch file to do everything automatically:
```bash
implement-dark-mode.bat
```

---

## Troubleshooting

**If toggle doesn't appear:**
- Make sure you're on feature/search-filter branch first
- Check that DashboardLayout.js exists
- Verify ThemeContext is imported

**If colors don't change:**
- Check that dark-mode.css is imported in App.js
- Clear browser cache (Ctrl + Shift + R)
- Check console for errors

**If theme doesn't persist:**
- Check browser localStorage
- Make sure ThemeContext is wrapping the app

---

## Demo for Review

When creating PR, show:
1. Toggle button location
2. Light mode screenshot
3. Dark mode screenshot
4. Theme persistence (refresh page)
5. All pages in dark mode

---

Need help? Let me know which step you're stuck on!

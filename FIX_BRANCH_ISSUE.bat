@echo off
echo ========================================
echo Fixing Branch Issue
echo ========================================
echo.

echo The problem: You're on the wrong branch!
echo You need the dashboard redesign files first.
echo.

echo Step 1: Saving your new files...
git add -A
git stash
echo.

echo Step 2: Switching to dashboard redesign branch...
git checkout feature/search-filter
echo.

echo Step 3: Creating dark mode branch from here...
git branch -D feature/dark-mode
git checkout -b feature/dark-mode
echo.

echo Step 4: Restoring your new files...
git stash pop
echo.

echo ========================================
echo Fixed! Now you're on the right branch!
echo ========================================
echo.
echo Now try: cd frontend ^&^& npm start
echo.
pause

@echo off
echo Setting up Dark Mode feature branch...
echo.

cd /d %~dp0

git add -A
git stash
git checkout feature/search-filter
git checkout -b feature/dark-mode-v2
git stash pop

echo.
echo Done! You're now on feature/dark-mode-v2 branch with all dashboard changes!
pause

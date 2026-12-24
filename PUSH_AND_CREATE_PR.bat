@echo off
echo ========================================
echo Push Code and Create PR
echo ========================================
echo.

echo Step 1: Staging all changes...
git add .
echo.

echo Step 2: Committing changes...
git commit -m "feat: Add search/filter and redesign dashboard with Bootstrap template"
echo.

echo Step 3: Pushing to your fork...
git push myfork feature/search-filter
echo.

echo ========================================
echo Code pushed successfully!
echo ========================================
echo.
echo Now, GitHub will show you a link to create PR.
echo Look for a URL in the output above that looks like:
echo https://github.com/10pshine-cohort-10/cohort-10-mern-20803-abdullah/pull/new/feature/search-filter
echo.
echo Copy that URL and paste it in your browser!
echo.
echo OR
echo.
echo Go to: https://github.com/10pshine-cohort-10/cohort-10-mern-20803-abdullah/compare
echo Then select: base: main ... compare: abdullahrajpot:feature/search-filter
echo.
pause

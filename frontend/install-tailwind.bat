@echo off
echo ========================================
echo   Installing Tailwind CSS
echo ========================================
echo.

echo Step 1: Installing Tailwind CSS and dependencies...
call npm install -D tailwindcss@3.3.6 postcss@8.4.32 autoprefixer@10.4.16

echo.
echo Step 2: Verifying installation...
call npm list tailwindcss

echo.
echo ========================================
echo   Tailwind CSS Installation Complete!
echo ========================================
echo.
echo Now restart your dev server:
echo   npm start
echo.
pause

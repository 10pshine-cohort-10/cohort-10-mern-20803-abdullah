@echo off
echo ========================================
echo   Restarting Frontend Development Server
echo ========================================
echo.

echo Stopping any existing Node processes...
taskkill /F /IM node.exe 2>nul

echo.
echo Waiting 2 seconds...
timeout /t 2 /nobreak >nul

echo.
echo Starting development server...
echo.
npm start

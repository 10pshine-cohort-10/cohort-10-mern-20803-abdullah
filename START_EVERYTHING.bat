@echo off
echo ========================================
echo   ScribeFlow - Complete Startup
echo ========================================
echo.

echo This script will:
echo 1. Setup backend database
echo 2. Start backend server
echo 3. Start frontend server
echo.
echo Press Ctrl+C anytime to stop
echo.
pause

echo.
echo ========================================
echo   Step 1: Backend Database Setup
echo ========================================
echo.

cd backend
call npm run setup

if errorlevel 1 (
    echo.
    echo ❌ Database setup failed!
    echo Please check MySQL is running and .env is configured
    echo.
    pause
    exit /b 1
)

echo.
echo ✅ Database setup successful!
echo.

echo ========================================
echo   Step 2: Starting Backend Server
echo ========================================
echo.

start "ScribeFlow Backend" cmd /k "npm run dev"

timeout /t 3 /nobreak >nul

echo.
echo ✅ Backend server starting on port 5000...
echo.

echo ========================================
echo   Step 3: Starting Frontend Server
echo ========================================
echo.

cd ..\frontend
start "ScribeFlow Frontend" cmd /k "npm start"

echo.
echo ✅ Both servers are starting!
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Two new command windows have opened.
echo Close this window or press any key to exit.
echo.
pause

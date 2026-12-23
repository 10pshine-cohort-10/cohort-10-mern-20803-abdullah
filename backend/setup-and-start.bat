@echo off
echo ========================================
echo   ScribeFlow Backend Setup
echo ========================================
echo.

echo Step 1: Setting up database...
call npm run setup

if errorlevel 1 (
    echo.
    echo ❌ Database setup failed!
    echo.
    echo Please check:
    echo - MySQL is running
    echo - Credentials in .env file are correct
    echo.
    pause
    exit /b 1
)

echo.
echo ✅ Database setup successful!
echo.

echo Step 2: Starting server...
echo.
call npm run dev

@echo off
echo ========================================
echo Running Backend Unit Tests
echo ========================================
echo.

echo Step 1: Setting up test environment...
set NODE_ENV=test

echo Step 2: Creating test database...
node test/setup-test-db.js

if %errorlevel% neq 0 (
    echo ❌ Test database setup failed
    pause
    exit /b 1
)

echo.
echo Step 3: Running tests...
npm test

echo.
echo ========================================
echo Tests complete!
echo ========================================
pause

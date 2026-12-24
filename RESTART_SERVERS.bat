@echo off
echo ========================================
echo Restarting Backend Server
echo ========================================
cd backend

echo.
echo Step 1: Installing dependencies...
call npm install bcryptjs jsonwebtoken

echo.
echo Step 2: Running database migration...
node setup-auth-database.js

echo.
echo Step 3: Starting server...
echo Server will start on port 5001
echo Press Ctrl+C to stop
echo.
npm run dev

@echo off
echo ========================================
echo Starting Dashboard Test Environment
echo ========================================
echo.

echo [1/2] Starting Backend Server...
start "Backend Server" cmd /k "cd backend && npm start"
timeout /t 3 /nobreak >nul
echo Backend starting on http://localhost:5000
echo.

echo [2/2] Starting Frontend Server...
start "Frontend Server" cmd /k "cd frontend && npm start"
echo Frontend starting on http://localhost:3000
echo.

echo ========================================
echo Both servers are starting!
echo ========================================
echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Wait for both servers to be ready, then test:
echo 1. Login/Signup
echo 2. View dashboard with new design
echo 3. Create/Edit/Delete notes
echo 4. Test search and filters
echo 5. Test responsive design (resize browser)
echo.
echo Press any key to exit this window...
pause >nul

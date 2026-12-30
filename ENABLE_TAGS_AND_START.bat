@echo off
echo ========================================
echo Enabling Tags Feature
echo ========================================
echo.

echo Step 1: Adding tags column to database...
cd backend
call node add-tags-column.js
echo.

if %ERRORLEVEL% EQU 0 (
    echo ========================================
    echo Tags Enabled Successfully!
    echo ========================================
    echo.
    echo Starting servers...
    echo.
    
    start "Backend Server" cmd /k "npm start"
    timeout /t 2 /nobreak >nul
    
    cd ..\frontend
    start "Frontend Server" cmd /k "npm start"
    
    echo.
    echo Both servers starting...
    echo Backend: http://localhost:5000
    echo Frontend: http://localhost:3000
    echo.
    echo Tags feature is now enabled!
    echo You can add tags when creating notes.
    echo.
) else (
    echo ========================================
    echo Failed to enable tags!
    echo ========================================
    echo Please check the error above.
)

pause

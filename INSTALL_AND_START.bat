@echo off
echo ========================================
echo Installing React Quill and Restarting
echo ========================================
echo.

echo Step 1: Installing react-quill...
cd frontend
call npm install
echo.

if %ERRORLEVEL% EQU 0 (
    echo ========================================
    echo Installation Successful!
    echo ========================================
    echo.
    echo Starting frontend server...
    echo.
    npm start
) else (
    echo ========================================
    echo Installation Failed!
    echo ========================================
    echo.
    echo Please check the errors above.
    pause
)

@echo off
echo ========================================
echo Testing Dashboard Redesign Build
echo ========================================
echo.

echo [1/3] Checking dependencies...
call npm list bootstrap react-bootstrap @fortawesome/fontawesome-free
echo.

echo [2/3] Running linting...
call npm run lint
echo.

echo [3/3] Building production bundle...
call npm run build
echo.

if %ERRORLEVEL% EQU 0 (
    echo ========================================
    echo BUILD SUCCESSFUL!
    echo ========================================
    echo.
    echo All components compiled successfully.
    echo The dashboard redesign is ready for testing.
    echo.
) else (
    echo ========================================
    echo BUILD FAILED!
    echo ========================================
    echo.
    echo Please check the errors above.
    echo.
)

pause

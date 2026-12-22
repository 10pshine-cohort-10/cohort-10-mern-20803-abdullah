@echo off
echo ========================================
echo Starting MySQL Server
echo ========================================
echo.

echo Checking MySQL service status...
sc query MySQL80

echo.
echo Attempting to start MySQL...
net start MySQL80

echo.
if %errorlevel% == 0 (
    echo ✅ MySQL started successfully!
) else (
    echo ⚠️ Could not start MySQL automatically
    echo Please start it manually:
    echo 1. Press Win + R
    echo 2. Type: services.msc
    echo 3. Find "MySQL80" and click Start
)

echo.
pause

@echo off
echo ========================================
echo MySQL Setup Verification Script
echo ========================================
echo.

echo [1] Checking if MySQL service exists...
sc query MySQL80 >nul 2>&1
if %errorlevel% == 0 (
    echo ✓ MySQL80 service found
    echo [2] Checking MySQL80 service status...
    sc query MySQL80 | findstr "RUNNING"
    if %errorlevel% == 0 (
        echo ✓ MySQL80 is RUNNING
    ) else (
        echo ✗ MySQL80 is NOT RUNNING
        echo.
        echo Attempting to start MySQL80...
        net start MySQL80
    )
) else (
    echo ✗ MySQL80 service not found
    echo Trying other service names...
    
    sc query MySQL >nul 2>&1
    if %errorlevel% == 0 (
        echo ✓ MySQL service found
        sc query MySQL | findstr "RUNNING"
        if %errorlevel% == 0 (
            echo ✓ MySQL is RUNNING
        ) else (
            echo ✗ MySQL is NOT RUNNING
            echo.
            echo Attempting to start MySQL...
            net start MySQL
        )
    ) else (
        echo ✗ No MySQL service found
        echo.
        echo MySQL might not be installed or not configured as a service.
    )
)

echo.
echo [3] Checking if port 3306 is listening...
netstat -an | findstr ":3306.*LISTENING" >nul 2>&1
if %errorlevel% == 0 (
    echo ✓ Port 3306 is LISTENING (MySQL is likely running)
) else (
    echo ✗ Port 3306 is NOT listening (MySQL is not running)
)

echo.
echo [4] Checking MySQL installation paths...
if exist "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" (
    echo ✓ Found: C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe
)
if exist "C:\Program Files\MySQL\MySQL Server 8.4\bin\mysql.exe" (
    echo ✓ Found: C:\Program Files\MySQL\MySQL Server 8.4\bin\mysql.exe
)

echo.
echo ========================================
echo Verification Complete
echo ========================================
echo.
echo If MySQL is running, you can now connect using:
echo   mysqlsh root@localhost --sql
echo.
pause

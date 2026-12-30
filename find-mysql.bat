@echo off
echo ========================================
echo Finding MySQL Installation
echo ========================================
echo.

echo 1. Checking for MySQL in common locations...
echo.

if exist "C:\xampp\mysql\bin\mysql.exe" (
    echo ✅ FOUND: XAMPP MySQL at C:\xampp\mysql\bin\
    echo You are using XAMPP!
    echo.
    goto xampp_found
)

if exist "C:\wamp64\bin\mysql" (
    echo ✅ FOUND: WAMP MySQL at C:\wamp64\bin\mysql\
    echo You are using WAMP!
    goto wamp_found
)

if exist "C:\Program Files\MySQL" (
    echo ✅ FOUND: Standalone MySQL at C:\Program Files\MySQL\
    goto standalone_found
)

echo ❌ MySQL not found in common locations
echo.
echo Please tell me:
echo 1. Do you have XAMPP installed?
echo 2. Do you have WAMP installed?
echo 3. Do you have standalone MySQL installed?
echo.
goto end

:xampp_found
echo.
echo To start XAMPP MySQL:
echo 1. Open XAMPP Control Panel
echo 2. Click "Start" button next to MySQL
echo.
echo Or run: C:\xampp\xampp-control.exe
goto end

:wamp_found
echo.
echo To start WAMP MySQL:
echo 1. Open WAMP Control Panel
echo 2. Start MySQL service
goto end

:standalone_found
echo.
echo Checking for MySQL service...
sc query | findstr /I "MySQL"
goto end

:end
echo.
echo ========================================
pause

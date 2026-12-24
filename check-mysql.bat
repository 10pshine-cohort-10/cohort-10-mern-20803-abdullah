@echo off
echo ========================================
echo Checking for MySQL Services
echo ========================================
echo.

echo Looking for MySQL services...
sc query type= service state= all | findstr /I "MySQL"

echo.
echo ========================================
echo Checking MySQL80 specifically...
sc query MySQL80

echo.
pause

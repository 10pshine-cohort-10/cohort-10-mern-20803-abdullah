@echo off
echo ========================================
echo   FIXING TAILWIND CSS STYLING
echo ========================================
echo.
echo This will:
echo 1. Stop any running servers
echo 2. Clean node_modules and cache
echo 3. Reinstall all dependencies
echo 4. Install Tailwind CSS properly
echo 5. Restart the dev server
echo.
echo This may take 3-5 minutes...
echo.
pause

echo.
echo Step 1: Stopping Node processes...
taskkill /F /IM node.exe 2>nul

echo.
echo Step 2: Cleaning old files...
if exist node_modules rmdir /s /q node_modules
if exist package-lock.json del package-lock.json
if exist node_modules\.cache rmdir /s /q node_modules\.cache

echo.
echo Step 3: Clearing npm cache...
call npm cache clean --force

echo.
echo Step 4: Installing all dependencies...
call npm install

echo.
echo Step 5: Installing Tailwind CSS specifically...
call npm install -D tailwindcss@3.3.6 postcss@8.4.32 autoprefixer@10.4.16

echo.
echo Step 6: Verifying installation...
call npm list tailwindcss

echo.
echo ========================================
echo   Installation Complete!
echo ========================================
echo.
echo Starting development server...
echo.
timeout /t 2 /nobreak >nul

call npm start

@echo off
title CodeLearn AI - Installation and Setup

echo =====================================================
echo    CodeLearn AI - Programming Tutorial Application
echo =====================================================
echo.

echo This script will help you install and run the CodeLearn AI application.
echo.

:menu
echo Select an option:
echo 1. Install Application (First time setup)
echo 2. Run Development Server
echo 3. Build for Production
echo 4. Run Production Server
echo 5. Exit
echo.

choice /c 12345 /m "Enter your choice"

if errorlevel 5 goto exit
if errorlevel 4 goto run_prod
if errorlevel 3 goto build
if errorlevel 2 goto run_dev
if errorlevel 1 goto install

:install
echo.
echo [1/3] Checking for Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed.
    echo Please download and install Node.js from https://nodejs.org/
    echo Then run this script again.
    echo.
    pause
    goto menu
) else (
    echo Node.js found: 
    node --version
)

echo.
echo [2/3] Installing dependencies...
echo This may take a few minutes...
echo.
npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies.
    echo Please check your internet connection and try again.
    echo.
    pause
    goto menu
)

echo.
echo [3/3] Installation complete!
echo.
echo To run the application, select option 2 from the menu.
echo.
pause
goto menu

:run_dev
echo.
echo Starting development server...
echo The application will be available at http://localhost:3000
echo.
echo Press CTRL+C to stop the server.
echo.
npm run dev
goto menu

:build
echo.
echo Building application for production...
echo This may take a few minutes...
echo.
npm run build
if %errorlevel% neq 0 (
    echo ERROR: Failed to build the application.
    echo Please check the error messages above.
    echo.
    pause
    goto menu
)
echo.
echo Build complete!
echo.
pause
goto menu

:run_prod
echo.
echo Starting production server...
echo The application will be available at http://localhost:3000
echo.
echo Press CTRL+C to stop the server.
echo.
npm start
goto menu

:exit
echo.
echo Thank you for using CodeLearn AI!
echo.
pause
exit
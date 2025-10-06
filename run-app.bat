@echo off
title Coding Tutorial App - Installation and Setup

echo =====================================================
echo    Coding Tutorial App - Programming Tutorial Platform
echo =====================================================
echo.

echo This script will help you install and run the Coding Tutorial App.
echo.

:menu
echo Select an option:
echo 1. Install Application (First time setup)
echo 2. Run Development Server
echo 3. Build for Production
echo 4. Run Production Server
echo 5. Package for Deployment
echo 6. Exit
echo.

choice /c 123456 /m "Enter your choice"

if errorlevel 6 goto exit
if errorlevel 5 goto package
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

:package
echo.
echo Creating deployment package...
echo This will create a clean package with only essential files.
echo.
node deploy-package.js
if %errorlevel% neq 0 (
    echo ERROR: Failed to create deployment package.
    echo Please check the error messages above.
    echo.
    pause
    goto menu
)
echo.
echo Deployment package created successfully in the 'deployment' directory!
echo.
pause
goto menu

:exit
echo.
echo Thank you for using the Coding Tutorial App!
echo.
pause
exit
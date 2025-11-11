@echo off
REM Start Code & Prompt Engineer as Electron Desktop App (Windows)

echo.
echo ========================================
echo  Code ^& Prompt Engineer - Desktop App
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed!
    echo Please install Node.js from: https://nodejs.org/
    pause
    exit /b 1
)

REM Check if dependencies are installed
if not exist "node_modules" (
    echo [INFO] Installing dependencies...
    call npm install
)

REM Check for Electron
if not exist "node_modules\electron" (
    echo [INFO] Installing Electron...
    call npm install --save-dev electron concurrently wait-on
)

REM Check for .env file
if not exist ".env" (
    echo [WARNING] .env file not found!
    echo Please create .env file with your GEMINI_API_KEY
    echo.
)

REM Start Electron app
echo [INFO] Launching desktop application...
call npm run electron:dev

pause

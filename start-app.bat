@echo off
REM Start Code & Prompt Engineer App (Windows)

echo.
echo ========================================
echo  Code ^& Prompt Engineer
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

REM Check for .env file
if not exist ".env" (
    echo [WARNING] .env file not found!
    echo Please create .env file with your GEMINI_API_KEY
    echo.
)

REM Start the server
echo [INFO] Starting server on http://localhost:8080
echo Press Ctrl+C to stop
echo.

REM Try Python first
python -m http.server 8080 2>nul
if %errorlevel% neq 0 (
    REM If Python fails, try Node.js http-server
    echo Python not found, trying Node.js http-server...
    npx http-server -p 8080
)

pause

#!/bin/bash
# Start Code & Prompt Engineer as Electron Desktop App (Linux/Mac)

echo "🚀 Starting Code & Prompt Engineer Desktop App..."
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed!"
    echo "Please install Node.js from: https://nodejs.org/"
    exit 1
fi

# Check if dependencies are installed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Check for Electron
if [ ! -d "node_modules/electron" ]; then
    echo "📦 Installing Electron..."
    npm install --save-dev electron concurrently wait-on
fi

# Check for .env file
if [ ! -f ".env" ]; then
    echo "⚠️  Warning: .env file not found!"
    echo "Please create .env file with your GEMINI_API_KEY"
    echo ""
fi

# Start Electron app
echo "🖥️  Launching desktop application..."
npm run electron:dev

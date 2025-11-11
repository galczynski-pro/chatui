#!/bin/bash
# Start Code & Prompt Engineer App (Linux/Mac)

echo "🚀 Starting Code & Prompt Engineer..."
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

# Check for .env file
if [ ! -f ".env" ]; then
    echo "⚠️  Warning: .env file not found!"
    echo "Please create .env file with your GEMINI_API_KEY"
    echo ""
fi

# Start the server
echo "🌐 Starting server on http://localhost:8080"
echo "Press Ctrl+C to stop"
echo ""

# Use Python HTTP server (available on most systems)
python3 -m http.server 8080 2>/dev/null || python -m http.server 8080

# If Python is not available, try Node.js
if [ $? -ne 0 ]; then
    echo "Python not found, trying Node.js http-server..."
    npx http-server -p 8080
fi

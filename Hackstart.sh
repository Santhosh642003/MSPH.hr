#!/bin/bash

# Exit if any command fails
set -e

# --- Configuration ---
FRONTEND_PORT=5173
BACKEND_PORT=5001  # ✅ your backend listens on 5001, not 5000

# ---------------------------
# Kill Existing Processes
# ---------------------------
echo "🧹 Stopping any processes on ports $FRONTEND_PORT and $BACKEND_PORT..."

if lsof -i :$FRONTEND_PORT >/dev/null 2>&1; then
  echo "⚠️  Killing process on frontend port $FRONTEND_PORT..."
  kill -9 $(lsof -t -i :$FRONTEND_PORT) || true
fi

if lsof -i :$BACKEND_PORT >/dev/null 2>&1; then
  echo "⚠️  Killing process on backend port $BACKEND_PORT..."
  kill -9 $(lsof -t -i :$BACKEND_PORT) || true
fi

# ---------------------------
# Start Backend
# ---------------------------
echo "🚀 Starting backend on port $BACKEND_PORT..."
cd ~/Desktop/HAck24/backend
nohup node server.js > backend.log 2>&1 &
echo "✅ Backend started."

# ---------------------------
# Start Frontend
# ---------------------------
echo "🎨 Starting frontend on port $FRONTEND_PORT..."
cd ~/Desktop/HAck24/frontend
nohup npm run dev > frontend.log 2>&1 &
echo "✅ Frontend starting..."

# ---------------------------
# Open Browser & Show Info
# ---------------------------
echo "⏳ Waiting for services to be ready..."
sleep 5
echo "🌐 Opening frontend in browser..."
open http://localhost:$FRONTEND_PORT

LOCAL_IP=$(ipconfig getifaddr en0 || echo "localhost")

echo ""
echo "✨ All services started!"
echo "----------------------------------------"
echo "Frontend URL:   http://localhost:$FRONTEND_PORT"
echo "Network Access: http://$LOCAL_IP:$FRONTEND_PORT"
echo "Backend API:    http://localhost:$BACKEND_PORT"
echo "----------------------------------------"

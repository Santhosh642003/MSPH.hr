#!/bin/bash

# Exit if any command fails
set -e

# Configuration
FRONTEND_PORT=5173
BACKEND_PORT=5001

# Colors for pretty output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to check if a port is in use
check_port() {
    lsof -i :"$1" >/dev/null 2>&1
}

# Function to kill process on a port
kill_port() {
    echo -e "${YELLOW}Stopping process on port $1...${NC}"
    lsof -ti :"$1" | xargs kill -9 2>/dev/null || true
}

# Cleanup function to kill both servers on exit
cleanup() {
    echo -e "\n${YELLOW}Cleaning up...${NC}"
    kill_port $FRONTEND_PORT
    kill_port $BACKEND_PORT
    exit 0
}

# Register cleanup on script exit
trap cleanup EXIT INT TERM

# Kill any existing processes on our ports
kill_port $FRONTEND_PORT
kill_port $BACKEND_PORT

# Start backend
echo -e "\n${GREEN}Starting backend on port $BACKEND_PORT...${NC}"
cd backend
npm run dev > backend.log 2>&1 &
BACKEND_PID=$!

# Give backend a moment to start
sleep 2

# Start frontend
echo -e "\n${GREEN}Starting frontend on port $FRONTEND_PORT...${NC}"
cd ../frontend
npm run dev > frontend.log 2>&1 &
FRONTEND_PID=$!

# Wait a moment for both to be ready
sleep 3

# Show URLs
echo -e "\n${GREEN}Services started!${NC}"
echo -e "Frontend: http://localhost:$FRONTEND_PORT"
echo -e "Backend:  http://localhost:$BACKEND_PORT"
echo -e "\nPress Ctrl+C to stop both servers\n"

# Keep script running to handle Ctrl+C cleanup
wait
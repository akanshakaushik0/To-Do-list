@echo off
echo Starting MERN Task Manager...

:: Start Backend
start "Backend Server" cmd /k "cd backend && npm run dev"

:: Start Frontend 
start "Frontend Server" cmd /k "cd frontend && npm run dev"

echo Both servers are starting!
echo Please make sure your MongoDB is running locally.

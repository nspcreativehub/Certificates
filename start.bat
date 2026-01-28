@echo off
echo ========================================
echo   NSP Creative Hub - Certificate System
echo ========================================
echo.

echo Starting Backend Server (FastAPI)...
cd /d "%~dp0backend"
start "Backend - Port 8000" cmd /k "venv\Scripts\python -m uvicorn main:app --reload --port 8000"

echo Starting Frontend Server (Next.js)...
cd /d "%~dp0frontend"
start "Frontend - Port 3000" cmd /k "npm run dev"

echo.
echo ========================================
echo   Servers Starting...
echo ========================================
echo.
echo   Backend:  http://localhost:8000
echo   Frontend: http://localhost:3000
echo   API Docs: http://localhost:8000/docs
echo.
echo   Default Login:
echo   Email: admin@nspcreativehub.com
echo   Password: admin123
echo.
echo ========================================
echo.

timeout /t 5 /nobreak >nul
start http://localhost:3000

echo Servers are running. Close the terminal windows to stop.
pause

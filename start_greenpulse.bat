@echo off
title GreenPulse - Smart Rural Microgrid Operations Platform
echo ========================================================
echo   Starting GreenPulse (SIH PS TTS25-20 - OREDA Odisha)
echo ========================================================
echo.
cd /d "C:\Users\Welcome\.gemini\antigravity\scratch\greenpulse"

echo [1/2] Opening project in VS Code...
start "" code .

echo [2/2] Launching Vite development server...
echo.
npm run dev

pause

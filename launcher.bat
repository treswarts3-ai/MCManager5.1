@echo off
title MCManager Dev Launcher

echo ===============================
echo    Starting MCManager Dev
echo ===============================
echo.

REM Ensure Electron runs normally (not as pure Node)
set ELECTRON_RUN_AS_NODE=

REM Start backend (FastAPI on 8000) in its own window and keep it open to show errors
pushd "%~dp0backend"
start "MCManager Backend" cmd /k "py -3 -m uvicorn main:app --reload --host 127.0.0.1 --port 8000"
popd

REM Start React/Vite dev server (5174) in its own window
pushd "%~dp0frontend\ui"
start "MCManager Vite" cmd /k "npm run dev"
popd

REM Start Electron after Vite is up (wait-on inside the script)
pushd "%~dp0frontend\electron"
start "MCManager Electron" cmd /k "npm run start-electron"
popd

echo.
echo Backend, Vite, and Electron started in separate windows.
echo Close those terminals to stop the dev servers and app.
echo.
echo Press any key to exit this launcher...
pause >nul

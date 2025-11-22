@echo off
title MCManager 5.0 NUKE SCRIPT

echo ======================================
echo   MCManager NUKE.BAT (A + B)
echo   Killing all related processes...
echo ======================================
echo.

:: KILL NODE (React, Vite, Electron Builder, etc)
taskkill /IM node.exe /F >nul 2>&1

:: KILL ELECTRON
taskkill /IM electron.exe /F >nul 2>&1

:: KILL PYTHON UVICORN (FastAPI backend)
taskkill /IM python.exe /F >nul 2>&1

:: KILL JAVA (Minecraft servers)
taskkill /IM java.exe /F >nul 2>&1

echo All processes killed.
echo.

echo ======================================
echo   Freeing ports: 5173, 5174, 5175, 8000
echo ======================================
echo.

for %%p in (5173 5174 5175 8000) do (
    echo Checking port %%p...
    for /f "tokens=5" %%i in ('netstat -ano ^| findstr :%%p') do (
        echo Killing PID %%i on port %%p...
        taskkill /PID %%i /F >nul 2>&1
    )
)

echo.
echo ======================================
echo      NUKE COMPLETE — CLEAN SYSTEM
echo ======================================
echo.
pause
exit

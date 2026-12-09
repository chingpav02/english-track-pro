@echo off
title EnglishTrack Pro Launcher
echo ============================================
echo   EnglishTrack Pro - Starting Your App...
echo ============================================

cd /d "%~dp0"

netstat -ano | findstr ":5175 " | findstr "LISTENING" >nul
if %errorlevel%==0 (
  echo Server is already running on http://localhost:5175/
  start "" "http://localhost:5175/"
  exit /b
)

start "EnglishTrack Pro Server" cmd /k "npm run dev"
timeout /t 3 /nobreak >nul
start "" "http://localhost:5175/"

@echo off
setlocal
cd /d "%~dp0"
set "PORT=3000"
set "RH_DATA=%CD%\data"
echo ReviewHub local - Ctrl+C to stop.
set "RH_OPEN=1"
"%CD%\node.exe" server.js
pause

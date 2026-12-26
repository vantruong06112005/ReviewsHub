@echo off
setlocal
cd /d "%~dp0"
set "RH_DATA=%CD%\data"
dir /b data\snapshot-*.db
echo Close ReviewHub before restoring. Enter backup filename including .db
set /p "RH_SNAPSHOT=Backup: "
choice /m "Replace local database with this backup"
if errorlevel 2 exit /b
node.exe -e "process.argv[2]=process.env.RH_SNAPSHOT;require('./restore.js')"
pause

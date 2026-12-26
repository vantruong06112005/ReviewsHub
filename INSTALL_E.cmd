@echo off
setlocal
cd /d "%~dp0"
if not exist E:\ goto fail
set "DEST=E:\ReviewHub\local-0.2"
if exist "%DEST%" goto fail
if exist "data" goto fail
if not exist "node.exe" goto fail
mkdir "%DEST%" || goto fail
robocopy "%CD%" "%DEST%" /E /XJ /R:1 /W:1 /XD data .git "%DEST%"
if errorlevel 8 goto fail
call "%DEST%\START.cmd"
exit /b
:fail
echo Install stopped. Check E drive, extracted package and existing version. Use START.cmd for portable mode.
pause
exit /b 1

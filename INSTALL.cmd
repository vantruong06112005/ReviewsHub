@echo off
setlocal
cd /d "%~dp0"
call "%~dp0INSTALL_E.cmd"
exit /b %errorlevel%

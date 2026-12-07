@echo off
setlocal
cd /d "%~dp0"
call historical-atlas\run_atlas.bat %*
exit /b %errorlevel%

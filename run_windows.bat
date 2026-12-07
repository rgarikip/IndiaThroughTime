@echo off
setlocal
cd /d "%~dp0"

if not exist ".venv-windows\Scripts\python.exe" (
    call setup_windows.bat
    if errorlevel 1 exit /b 1
)

".venv-windows\Scripts\python.exe" india_3d.py %*

@echo off
cd /d "%~dp0"

call ..\setup_windows.bat
if errorlevel 1 (
    pause
    exit /b 1
)

echo Launching canonical India 3D Elevation Map...
"..\.venv-windows\Scripts\python.exe" ..\india_3d.py
pause

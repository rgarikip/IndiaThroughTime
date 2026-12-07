@echo off
setlocal
cd /d "%~dp0"

set "ATLAS_PORT=%~1"
if not defined ATLAS_PORT set "ATLAS_PORT=8000"

echo ========================================================
echo   Historical Atlas of India (3300 BCE - 1947 CE)
echo   Museum-Grade Interactive Cartography
echo ========================================================
echo.
set "PYTHON_CMD="
where py >nul 2>nul
if not errorlevel 1 set "PYTHON_CMD=py -3"
if not defined PYTHON_CMD (
  where python >nul 2>nul
  if not errorlevel 1 set "PYTHON_CMD=python"
)
if not defined PYTHON_CMD (
    echo Python 3.10 or newer is required but was not found on PATH.
    echo Download Python from https://www.python.org/downloads/windows/
    pause
    exit /b 1
)

echo Launching local server on http://127.0.0.1:%ATLAS_PORT% ...
echo Press Ctrl+C in this terminal to stop the server when done.
echo.

start "" cmd /c "timeout /t 2 /nobreak >nul & start http://127.0.0.1:%ATLAS_PORT%"
%PYTHON_CMD% -m http.server %ATLAS_PORT% --bind 127.0.0.1

pause

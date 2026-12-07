@echo off
setlocal
cd /d "%~dp0"

set "ENV_DIR=.venv-windows"

if not exist "%ENV_DIR%\Scripts\python.exe" (
    echo Creating Windows virtual environment at %CD%\%ENV_DIR% ...
    where py >nul 2>nul
    if not errorlevel 1 (
        py -3 -m venv "%ENV_DIR%"
    ) else (
        where python >nul 2>nul
        if errorlevel 1 (
            echo Python 3.10 or newer is required but was not found on PATH.
            exit /b 1
        )
        python -m venv "%ENV_DIR%"
    )
    if errorlevel 1 exit /b 1
)

echo Synchronizing Windows dependencies...
"%ENV_DIR%\Scripts\python.exe" -m pip install --upgrade pip
if errorlevel 1 exit /b 1
"%ENV_DIR%\Scripts\python.exe" -m pip install -r requirements-windows.txt
if errorlevel 1 exit /b 1

echo.
echo Windows environment is ready.
echo Activate: %ENV_DIR%\Scripts\activate.bat
echo Run:      %ENV_DIR%\Scripts\python.exe india_3d.py
exit /b 0

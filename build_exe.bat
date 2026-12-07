@echo off
cd /d "%~dp0"

call setup_windows.bat
if errorlevel 1 (
    pause
    exit /b 1
)

echo Building standalone Windows executable...
".venv-windows\Scripts\pyinstaller.exe" --onefile --windowed --collect-submodules vtkmodules --name India3DMap india_3d.py

echo.
echo Done! Your executable is at: dist\India3DMap.exe
pause

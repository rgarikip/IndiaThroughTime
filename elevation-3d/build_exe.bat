@echo off
cd /d "%~dp0"

call ..\setup_windows.bat
if errorlevel 1 (
    pause
    exit /b 1
)

echo ========================================================
echo   Building Standalone Windows Executable (India3DMap.exe)
echo ========================================================
echo.

"..\.venv-windows\Scripts\pyinstaller.exe" --onefile --windowed --collect-submodules vtkmodules --name India3DMap ..\india_3d.py

echo.
echo ========================================================
echo   Done! Executable generated at: dist\India3DMap.exe
echo ========================================================
pause

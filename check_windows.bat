@echo off
setlocal
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
    echo Node.js 20 or newer is required for atlas validation.
    exit /b 1
)

set "PYTHON_CMD="
where py >nul 2>nul
if not errorlevel 1 set "PYTHON_CMD=py -3"
if not defined PYTHON_CMD (
    where python >nul 2>nul
    if not errorlevel 1 set "PYTHON_CMD=python"
)
if not defined PYTHON_CMD (
    echo Python 3.10 or newer is required.
    exit /b 1
)

node --check historical-atlas\app.js || exit /b 1
node --check historical-atlas\data\causal.js || exit /b 1
node --check historical-atlas\data\learning.js || exit /b 1
node tests\validate_atlas_data.js || exit /b 1
%PYTHON_CMD% -m py_compile india_3d.py elevation-3d\india_3d.py || exit /b 1

echo All Windows and cross-platform static checks passed.
exit /b 0

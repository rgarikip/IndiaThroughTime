# Installation

This guide covers both applications on Linux and Windows.

## Requirements

### Historical Atlas

- Python 3.10 or newer, used only for the local web server
- A modern browser
- Internet access for Leaflet, fonts, and basemap tiles
- Node.js 20 or newer only when rebuilding CSS or running development checks

### 3D Terrain Viewer

- Python 3.10 or newer
- A working OpenGL-capable display
- Internet access for the initial elevation and imagery downloads
- Several gigabytes of free memory during high-resolution terrain generation

The pinned Python dependencies are defined in `requirements-runtime.txt`, `requirements-linux.txt`, and `requirements-windows.txt`.

## Linux

### Historical Atlas

```bash
chmod +x run_atlas_linux.sh historical-atlas/run_atlas.sh
./run_atlas_linux.sh
```

Open `http://127.0.0.1:8000` if the browser does not open automatically. To use another port:

```bash
./run_atlas_linux.sh 8080
```

### 3D Viewer

On Debian or Ubuntu, install Python virtual-environment and OpenGL runtime support if necessary:

```bash
sudo apt update
sudo apt install python3 python3-venv libopengl0 libgl1 libegl1 libxrender1
```

Create the project environment and launch:

```bash
./setup_linux.sh
./run_linux.sh
```

The environment is stored in `.venv-linux` and is ignored by Git. Manual activation is optional:

```bash
source .venv-linux/bin/activate
python india_3d.py
```

### Linux troubleshooting

**`No module named venv`** — install your distribution's venv package, commonly `python3-venv`.

**OpenGL, EGL, or X11 error** — install the runtime libraries shown above and verify that the session has access to a graphical display. Remote and WSL sessions need additional display configuration.

**Slow first launch** — the viewer downloads and combines many elevation and imagery tiles. Later launches reuse the local cache.

## Windows

Install a 64-bit Python 3.10+ release from python.org. During installation, enable **Add Python to PATH**. The scripts prefer the Windows `py` launcher and fall back to `python`.

### Historical Atlas

Double-click `run_atlas_windows.bat`, or use PowerShell:

```powershell
.\run_atlas_windows.bat
```

Use a different port if 8000 is occupied:

```powershell
.\run_atlas_windows.bat 8080
```

### 3D Viewer

```powershell
.\setup_windows.bat
.\run_windows.bat
```

For a one-command setup and launch:

```powershell
.\install_and_run.bat
```

### Build a Windows executable

```powershell
.\build_exe.bat
```

The executable is written to `dist\India3DMap.exe`. Do not commit it; publish it as a GitHub Release asset if you want to distribute it.

### Windows troubleshooting

**Python opens the Microsoft Store** — install Python from python.org or disable the Windows App Execution Alias for `python.exe`.

**Windows Defender warns about a locally built executable** — unsigned PyInstaller executables can trigger reputation warnings. Running from source avoids this.

**The viewer shows a blank or unstable window** — update the graphics driver. VTK requires working OpenGL support.

## Development dependencies

```bash
npm ci
npm run build:atlas-css
```

Validate everything with `./check_linux.sh` or `.\check_windows.bat`.

# 3D Terrain Viewer Guide

The canonical application is `india_3d.py` in the repository root.

## Starting the viewer

Linux:

```bash
./setup_linux.sh
./run_linux.sh
```

Windows:

```powershell
.\setup_windows.bat
.\run_windows.bat
```

## Controls

| Control | Action |
|---|---|
| Left drag | Orbit |
| Middle drag | Pan |
| Wheel or right drag | Zoom |
| `T` | Satellite/topographic treatment |
| `E` | Eye-dome lighting |
| `N` | Atmosphere preset |
| `+` / `-` | Vertical exaggeration, minimum 1× |
| `[` / `]` | Sun angle |
| `L` | Landmark visibility |
| `Space` | Turntable |
| `G` | Guided tour |
| `1`, `2`, `3` | Camera presets |
| `P` | High-resolution PNG export |
| `X` | STL export |
| `R` | Reset view |

## Terrain resolution

The viewer starts at a physically true 1× vertical scale. Higher vertical exaggeration is interpretive. The Zoom 6 terrain is a regional overview dataset rather than a local engineering model and must not be used for surveying, navigation, hazard analysis, or infrastructure decisions.

## Tile downloads and cache

- Source run: `cache/`
- Packaged Windows executable: `%LOCALAPPDATA%\India3DMap\cache`
- Override: set `INDIA3D_CACHE_DIR`

Linux example:

```bash
INDIA3D_CACHE_DIR=/data/india3d-cache ./run_linux.sh
```

Windows PowerShell example:

```powershell
$env:INDIA3D_CACHE_DIR = "D:\India3DCache"
.\run_windows.bat
```

## Windows executable

```powershell
.\build_exe.bat
```

The build produces `dist\India3DMap.exe`. Attach public binaries to a versioned GitHub Release instead of committing them.

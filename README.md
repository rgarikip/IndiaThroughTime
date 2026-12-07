# India Through Time

[![Validate](https://github.com/rgarikip/IndiaThroughTime/actions/workflows/validate.yml/badge.svg)](https://github.com/rgarikip/IndiaThroughTime/actions/workflows/validate.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-6366f1.svg)](LICENSE)

An interactive historical atlas and 3D terrain visualizer for exploring the Indian subcontinent across geography, chronology, causation, evidence, and historical interpretation.

The repository contains two related applications:

1. **Historical Atlas** — a browser application covering 3300 BCE–1947 CE.
2. **3D Terrain Viewer** — a PyVista desktop application using elevation and satellite tiles.

## Why this project exists

The atlas is designed for learning history rather than memorizing isolated dates. Its study tools connect territorial change with:

- Long-term conditions and immediate triggers
- Historical mechanisms and consequences
- Primary-source criticism
- Competing scholarly interpretations
- Trade, environment, state capacity, warfare, legitimacy, and succession
- Active recall and personal research notes

Historical boundaries are interpretive approximations, not survey-grade frontiers. Political control was rarely uniform inside a polygon. Quantitative claims, quotations, and reconstructed routes should be evaluated through the evidence and confidence information displayed by the application.

## Applications

### Historical Atlas

- Ten broad eras with simultaneous regional powers
- Fifty-nine structured causal turning points
- Thirty-six evidence-labelled connections between events
- Interactive campaigns, trade networks, maritime routes, rivers, passes, battles, and sites
- A six-part Study Lab: Connections, Evidence, Interpretations, Themes, Notebook, and Review
- Ten primary-source analysis exercises and ten historiographical debates
- Search, timeline playback, deep links, source catalogue, and confidence labels
- Responsive desktop and mobile layouts

Read the [Historical Atlas guide](docs/HISTORICAL_ATLAS.md) for controls and learning workflows.

### 3D Terrain Viewer

- Regional elevation model with satellite and topographic treatments
- Physically true 1× vertical scale with optional exaggeration
- Lighting presets, landmarks, guided camera tour, and live coordinate/elevation probe
- High-resolution PNG export
- Watertightness-checked STL export for 3D printing
- Persistent local tile cache

Read the [3D Viewer guide](docs/THREE_D_VIEWER.md) for controls, data behaviour, and troubleshooting.

## Quick start

### Historical Atlas — Linux or macOS

```bash
./run_atlas_linux.sh
```

The script opens `http://127.0.0.1:8000`. Pass another port if needed:

```bash
./run_atlas_linux.sh 8080
```

### Historical Atlas — Windows

Double-click `run_atlas_windows.bat`, or run:

```powershell
.\run_atlas_windows.bat
```

### 3D Viewer — Linux

```bash
./setup_linux.sh
./run_linux.sh
```

### 3D Viewer — Windows

```powershell
.\setup_windows.bat
.\run_windows.bat
```

The setup scripts create platform-specific virtual environments:

- Linux: `.venv-linux`
- Windows: `.venv-windows`

They can be rerun safely to synchronize pinned dependencies.

For prerequisites and operating-system-specific troubleshooting, see [Installation](docs/INSTALLATION.md).

## Documentation

| Document | Purpose |
|---|---|
| [Installation](docs/INSTALLATION.md) | Detailed Linux and Windows setup |
| [Historical Atlas](docs/HISTORICAL_ATLAS.md) | Atlas controls, Study Lab, deep links, and data caveats |
| [3D Terrain Viewer](docs/THREE_D_VIEWER.md) | Desktop controls, downloads, cache, and exports |
| [Architecture](docs/ARCHITECTURE.md) | Code organization and data flow |
| [Historical data notes](historical-atlas/data/README.md) | Evidence model and reconstruction standards |
| [Contributing](CONTRIBUTING.md) | Development workflow and content requirements |
| [Publishing to GitHub](docs/PUBLISHING.md) | Creating and pushing the repository |
| [Changelog](CHANGELOG.md) | Notable project changes |

Repository: [github.com/rgarikip/IndiaThroughTime](https://github.com/rgarikip/IndiaThroughTime)

## Project layout

```text
IndiaThroughTime/
├── .github/                    CI workflow and community templates
├── docs/                       User, architecture, and publishing guides
├── historical-atlas/
│   ├── data/
│   │   ├── causal.js           Cause → mechanism → consequence records
│   │   ├── learning.js         Relations, sources, debates, and themes
│   │   ├── eras.js             Eras, rulers, territories, and sites
│   │   ├── events.js           Battles and political events
│   │   ├── routes.js           Physical, campaign, trade, and sea routes
│   │   └── sources.js          Stable source catalogue
│   ├── app.js                  Leaflet and learning interface engine
│   ├── index.html
│   ├── styles.css
│   ├── run_atlas.sh            Linux/macOS atlas launcher
│   └── run_atlas.bat           Windows atlas launcher
├── tests/
│   └── validate_atlas_data.js  Dataset integrity checks
├── india_3d.py                 Canonical 3D application
├── setup_linux.sh
├── setup_windows.bat
├── run_linux.sh
├── run_windows.bat
├── check_linux.sh
└── check_windows.bat
```

The similarly named script under `elevation-3d/` is a compatibility launcher. The maintained 3D implementation is [india_3d.py](india_3d.py) in the repository root.

## Development and validation

Install the frontend build dependency:

```bash
npm ci
```

Rebuild the local Tailwind bundle:

```bash
npm run build:atlas-css
```

Run all available static checks on Linux:

```bash
./check_linux.sh
```

On Windows:

```powershell
.\check_windows.bat
```

The GitHub Actions workflow runs equivalent checks on every push and pull request. It also verifies that the committed CSS bundle matches the Tailwind source.

## External services and offline behaviour

The Historical Atlas loads Leaflet, Google Fonts, and basemap tiles from external services. It therefore needs an internet connection for the complete visual experience.

The 3D Viewer downloads elevation and satellite tiles on first use. Source runs store them in `cache/`; packaged Windows builds use `%LOCALAPPDATA%\India3DMap\cache`. Set `INDIA3D_CACHE_DIR` to choose another location.

Generated caches, virtual environments, build directories, executables, screenshots, and STL files are intentionally excluded from version control.

## Historical accuracy and responsible use

This is an educational reconstruction, not an academic gazetteer or legal boundary source.

- Solid fills do not imply uniform administration.
- Ancient cultural regions are not equivalent to modern nation-states.
- Routes often express historically plausible corridors rather than GPS tracks.
- Causal arrows are argued relationships with confidence labels, not claims of inevitability.
- Primary sources reflect their creators, audiences, purposes, and survival histories.
- The source catalogue is a research foundation; page-level citations still need expansion for some legacy claims.

Corrections supported by reliable evidence are welcome. See [Contributing](CONTRIBUTING.md).

## License

The original project code and documentation are available under the [MIT License](LICENSE), copyright © 2026 Naga Rajesh.

External basemaps, elevation tiles, imagery, historical publications, fonts, and other third-party materials retain their own licenses and attribution requirements.

## Attribution

- Elevation: AWS Open Data Terrarium tiles
- Satellite and relief imagery: Esri services and their named contributors
- Modern reference geography: Natural Earth and HydroSHEDS where identified
- Historical sources: the in-application source catalogue and `historical-atlas/data/sources.js`

External datasets and basemaps retain their respective licenses and attribution requirements.

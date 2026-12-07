# Contributing

Contributions can involve code, usability, cartography, documentation, sources, or historical corrections.

## Development setup

1. Fork and clone the repository.
2. Install Node dependencies with `npm ci`.
3. Follow `docs/INSTALLATION.md` for the 3D viewer.
4. Run `./check_linux.sh` or `check_windows.bat` before opening a pull request.

## Historical content requirements

New claims should include a stable ID, date or range, relevant era, source IDs, confidence, and a reconstruction note where appropriate.

Do not treat modern borders as ancient political units. Distinguish direct administration, tribute, alliance, campaign reach, cultural region, and uncertain influence.

### Causal claims

Separate conditions, mechanisms, and consequences. Avoid single-cause explanations when evidence supports interacting factors, and never infer causation from sequence alone.

### Primary sources

Record creator, provenance, audience, purpose, translation or edition, and limitations. Prefer authoritative archives, critical editions, or stable institutional repositories.

### Sources

Add bibliographic entries to `historical-atlas/data/sources.js` and refer to stable `sourceIds`. Page- or section-level citations are preferred.

## Frontend changes

When modifying Tailwind utility classes, run `npm run build:atlas-css` and commit the resulting bundle.

Test at minimum one BCE and one CE era, desktop and mobile widths, keyboard navigation, timeline playback, Study Lab navigation, and every changed layer or popup.

## Python changes

The root `india_3d.py` is the source of truth. Do not duplicate its implementation under `elevation-3d/`.

Do not commit tile caches, screenshots, STL exports, virtual environments, PyInstaller output, or executables.

## Pull requests

Describe the problem, solution, verification, historical sources for content changes, and screenshots for visible UI changes.

# Historical Atlas Guide

## Starting the atlas

Linux or macOS:

```bash
./run_atlas_linux.sh
```

Windows:

```powershell
.\run_atlas_windows.bat
```

The server binds only to `127.0.0.1`, so it is accessible from your computer rather than the public network.

## Main interface

- **Period selector** — jump directly to an era.
- **Timeline** — move between rulers, events, campaigns, causal turning points, and territorial milestones.
- **Play** — advance through the selected period automatically.
- **Layers** — show or hide rivers, routes, campaigns, passes, battles, sites, and modern reference boundaries.
- **Terrain / Dark / Archive** — change the basemap treatment.
- **Search** — find eras, rulers, events, causal explanations, rivers, passes, sites, and reading milestones.
- **Story** — open the period dossier.
- **Sources** — inspect the source registry and confidence model.
- **Study Lab** — investigate connections, evidence, interpretations, themes, notes, and review questions.

## Why this changed

The persistent causal card separates each turning point into conditions, historical mechanism, and consequences. Its phase rail identifies rise, consolidation, pressure, decline, and transition.

## Study Lab

### Connections

Shows chronological neighbours separately from evidence-labelled causal relationships. An earlier event is not automatically treated as a cause.

### Evidence Lab

Separates the atlas claim from its attached sources and provides a primary-source exercise for every era. Questions focus on provenance, audience, purpose, corroboration, and limitations.

### Interpretations

Presents two analytical emphases for a major question in each era. The positions can overlap; the goal is to compare explanatory power and limitations.

### Themes

Traces state capacity, revenue and warfare, environment, mobility, legitimacy, regionalization, external shocks, and succession across dynastic boundaries.

### Notebook and Review

Notes are stored in browser local storage and are not uploaded. Review prompts use active recall: answer before expanding the supplied explanation.

## Keyboard controls

- `Ctrl+K` / `Cmd+K` — focus search
- `Enter` — open the first search result
- `Left` / `Right` — previous or next era
- `Space` — play or pause
- `D` — toggle the period dossier
- `Esc` — close the active dialog

## Deep links

```text
#era=mughal-empire&year=1707
?overlays=monsoons,trade#era=early-medieval&year=1025
?dialog=sources
?dialog=study&study=interpretations#era=mughal-empire&year=1707
```

Valid Study Lab sections are `connections`, `evidence`, `interpretations`, `themes`, `notes`, and `review`.

## Evidence and uncertainty

- Cultural regions are not political frontiers.
- A ruler's formal claim may be wider than effective administration.
- Campaign paths represent reconstructed corridors.
- Ancient place names and locations can be disputed.
- Quantitative historical estimates can vary substantially by method.
- A primary source is evidence from a particular creator and context, not a transparent recording of reality.

## Frontend development

```bash
npm ci
npm run build:atlas-css
node --check historical-atlas/app.js
node tests/validate_atlas_data.js
```

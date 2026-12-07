# Architecture

## System overview

```text
Historical data modules
        ↓
Browser chronology and learning engine
        ↓
Leaflet map + timeline + Study Lab

Elevation and imagery services
        ↓
Python tile/cache pipeline
        ↓
PyVista/VTK terrain renderer
```

The browser atlas and desktop terrain viewer are independent at runtime. They share the broader project purpose but not an application server or database.

## Historical Atlas

### Data modules

- `sources.js` — stable source IDs and bibliographic metadata
- `causal.js` — causal turning points and claim metadata
- `learning.js` — explicit relationships, source exercises, interpretations, and themes
- `eras.js` — periods, rulers, sites, territories, and granular milestones
- `events.js` — battles and political events
- `routes.js` — rivers, passes, trade, campaigns, monsoon vectors, and maritime routes
- `dalrymple.js` — a separate reading lens

Script order in `index.html` matters because the application reads all modules during startup.

### Application engine

`historical-atlas/app.js` owns map initialization, layer rendering, chronology construction, playback, search, deep links, evidence, the causal panel, and Study Lab state.

Notes and progress use browser local storage. There is no backend and no account system.

### Styling

`tailwind.css` is the Tailwind input. `vendor/tailwind.min.css` is committed so users can run without Node. `styles.css` contains application-specific cartography, animation, accessibility, and responsive layout.

### Validation

`tests/validate_atlas_data.js` checks identifiers, date ranges, coordinates, sources, causal records, relations, source labs, interpretations, and themes.

## 3D Viewer

`india_3d.py` handles tile download, caching, mosaics, coordinate conversion, mesh construction, PyVista rendering, interaction, and export. `elevation-3d/india_3d.py` preserves an older entry point without duplicating implementation.

## Continuous integration

`.github/workflows/validate.yml` installs Node dependencies, rebuilds CSS, checks for bundle changes, validates JavaScript and data, compiles Python modules, and syntax-checks Linux scripts. Graphical VTK rendering still requires manual platform testing.

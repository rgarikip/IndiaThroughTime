# Historical data notes

The atlas data is editorial and interpretive. Polygon vertices are hand-authored approximations intended to communicate broad historical change; they are not cadastral boundaries or a claim that sovereignty was uniform inside each polygon.

## Current files

- `eras.js`: era summaries, rulers, sites, territorial polygons, metrics, and selected quotations.
- `events.js`: dated battles and political turning points.
- `causal.js`: structured conditions, mechanisms, and consequences for 59 turning points.
- `learning.js`: explicit event relationships, primary-source labs, interpretations, and thematic paths.
- `routes.js`: physical geography, trade routes, campaigns, monsoon vectors, and European maritime routes.
- `sources.js`: source catalogue referenced by stable `sourceIds`.
- `dalrymple.js`: reading notes keyed to five books by William Dalrymple.

## Source families represented

The source registry combines research methods, scholarly surveys, specialist monographs, open educational references, and selected translated primary sources. Every causal record has at least one historical source beyond the project methodology. Coverage remains incomplete: page-level citations, modern critical editions, geometry-specific citations, and confidence levels are still absent from many legacy records. Missing evidence is shown in the UI instead of being silently treated as certain.

## Required direction

Before treating the atlas as an academic reference, each factual or geographic record should carry:

```js
{
  sourceIds: ["source-id"],
  confidence: "high | medium | speculative",
  boundaryType: "administrative | military-control | cultural | approximate",
  validFrom: 1526,
  validTo: 1556,
  notes: "Reason for uncertainty or competing interpretation"
}
```

Territories should then move to validated GeoJSON or TopoJSON. Quotations should distinguish direct translation, later attribution, and editorial paraphrase.

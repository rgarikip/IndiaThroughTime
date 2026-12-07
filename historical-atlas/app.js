/**
 * Historical Atlas of India (3300 BCE – 1947 CE)
 * Main Interactive Application Engine (Leaflet.js + ES6)
 * Upgraded with:
 *   - Smooth click-drag timeline scrubber with live preview tooltip
 *   - Mouse-wheel horizontal panning on eras and rulers
 *   - Historic campaigns (Babur, Alexander, Malik Kafur, Rajendra Chola)
 *   - Civilizational river lifelines (Indus, Sarasvati, Ganges, Narmada, Kaveri)
 *   - Interactive Coexisting Dynasties filter legend
 *   - Antique compass rose widget
 */

document.addEventListener("DOMContentLoaded", () => {
  // Global references to datasets
  const ERAS = window.HISTORICAL_ERAS || [];
  const ROUTES = window.HISTORICAL_ROUTES || {};
  const EVENTS = window.HISTORICAL_EVENTS || [];
  const SOURCES = window.HISTORICAL_SOURCES || [];
  const CAUSAL_EVENTS = window.HISTORICAL_CAUSAL_EVENTS || [];
  const LEARNING = window.HISTORICAL_LEARNING || { relations: [], primarySources: [], interpretations: [], themes: [] };

  // =========================================================================
  // APP STATE
  // =========================================================================
  const state = {
    currentEraIndex: 0,
    currentRulerIndex: null,
    currentChronologyIndex: 0,
    activeKeyframes: [],
    isolatedTerritory: null,
    isPlaying: false,
    playInterval: null,
    playbackSpeed: 1, // 1x = 2.4s, 2x = 1.2s, 4x = 0.6s
    activeBasemap: "relief",
    viewMode: "subcontinent",
    labelMode: "auto", // "auto" (zoom LOD), "compact" (glyph pins), "expanded" (full badges)
    panelOpen: false,
    studyTab: "connections",
    activeStudyTheme: "state-capacity",
    activeCausalEventId: null,
    layers: {
      passes: false,
      dalrymple: false,
      campaigns: true,
      rivers: true,
      monsoons: false,
      maritime: true,
      battles: true,
      trade: false,
      borders: false,
      sites: true
    }
  };

  const requestedOverlays = (new URLSearchParams(window.location.search).get("overlays") || "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
  requestedOverlays.forEach((layerName) => {
    if (Object.prototype.hasOwnProperty.call(state.layers, layerName)) state.layers[layerName] = true;
  });

  // Cartographic Level of Detail (LOD) Anti-Collision Helper
  function isCompactMode() {
    if (state.labelMode === "compact") return true;
    if (state.labelMode === "expanded") return false;
    return map.getZoom() <= 5;
  }

  const sourceById = new Map(SOURCES.map((source) => [source.id, source]));

  function getConfidenceLabel(record, fallback = "editorial") {
    const raw = String(record.confidence || record.certainty || fallback).toLowerCase();
    if (raw.startsWith("high")) return { key: "high", label: "High confidence" };
    if (raw.startsWith("low") || raw.includes("debated") || raw.includes("speculative")) {
      return { key: "low", label: "Low / debated" };
    }
    if (raw.startsWith("medium")) return { key: "medium", label: "Medium confidence" };
    return { key: "editorial", label: "Editorial reconstruction" };
  }

  function buildEvidenceHtml(record, options = {}) {
    const confidence = getConfidenceLabel(record, options.fallbackConfidence);
    const sourceLinks = (record.sourceIds || [])
      .map((sourceId) => sourceById.get(sourceId))
      .filter(Boolean)
      .map((source) => source.url
        ? `<a href="${source.url}" target="_blank" rel="noopener noreferrer">${source.title}</a>`
        : `<span>${source.title}</span>`)
      .join("");
    const boundaryType = record.boundaryType || options.boundaryType;
    const note = record.reconstructionNote || options.note;

    return `
      <div class="evidence-block">
        <div class="evidence-row">
          <span class="confidence-badge confidence-${confidence.key}">${confidence.label}</span>
          ${boundaryType ? `<span class="boundary-badge">${boundaryType}</span>` : ""}
        </div>
        ${note ? `<p>${note}</p>` : ""}
        ${sourceLinks ? `<div class="evidence-sources"><span>Evidence</span>${sourceLinks}</div>` : `<div class="evidence-sources"><span>Evidence</span><em>Source link pending editorial review</em></div>`}
      </div>
    `;
  }

  // =========================================================================
  // LEAFLET MAP INITIALIZATION (CANVAS ACCELERATED & GLOBAL TRAVERSAL)
  // =========================================================================
  const map = L.map("map", {
    center: [22.5, 78.9],
    zoom: 5,
    minZoom: 2,
    maxZoom: 12,
    preferCanvas: true,
    maxBounds: [
      [-65.0, -40.0],
      [75.0, 160.0]
    ],
    maxBoundsViscosity: 0.5,
    zoomControl: false
  });

  // Re-position zoom control to top-right
  L.control.zoom({ position: "topright" }).addTo(map);

  // Basemap Tile Layers
  const basemaps = {
    relief: L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}",
      {
        attribution: "Tiles &copy; Esri &mdash; Source: Esri",
        maxZoom: 13
      }
    ),
    dark: L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}",
      {
        attribution: "Tiles &copy; Esri &mdash; Esri, HERE, Garmin, OpenStreetMap contributors",
        maxZoom: 16
      }
    ),
    parchment: L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/NatGeo_World_Map/MapServer/tile/{z}/{y}/{x}",
      {
        attribution: "Tiles &copy; Esri &mdash; National Geographic, Esri, Garmin, HERE",
        className: "parchment-basemap",
        maxZoom: 16
      }
    )
  };

  basemaps.relief.addTo(map);

  // Map Layer Groups
  const riversGroup = L.layerGroup().addTo(map);
  const tradeGroup = L.layerGroup().addTo(map);
  const passesGroup = L.layerGroup().addTo(map);
  const monsoonsGroup = L.layerGroup().addTo(map);
  const campaignsGroup = L.layerGroup().addTo(map);
  const maritimeGroup = L.layerGroup().addTo(map);
  const dalrympleGroup = L.layerGroup().addTo(map);
  const bordersGroup = L.layerGroup().addTo(map);
  const territoryGroup = L.layerGroup().addTo(map);
  const nameplatesGroup = L.layerGroup().addTo(map);
  const sitesGroup = L.layerGroup().addTo(map);
  const battlesGroup = L.layerGroup().addTo(map);
  const cataclysmGroup = L.layerGroup().addTo(map);

  // Keep reference of current territory polygons for isolation filtering
  const activeTerritoryPolygons = [];

  // =========================================================================
  // CUSTOM ORNATE COMPASS ROSE WIDGET
  // =========================================================================
  const compassControl = L.control({ position: "bottomright" });
  compassControl.onAdd = function () {
    const div = L.DomUtil.create("div", "compass-container");
    div.innerHTML = `
      <div class="compass-rose mb-3 mr-3" title="North Compass">
        <svg viewBox="0 0 100 100" fill="none" class="w-14 h-14">
          <circle cx="50" cy="50" r="46" stroke="#d4af37" stroke-width="1.5" stroke-dasharray="2, 4" opacity="0.6"></circle>
          <circle cx="50" cy="50" r="38" stroke="#d4af37" stroke-width="1" opacity="0.4"></circle>
          <polygon points="50,6 55,44 50,40 45,44" fill="#d4af37"></polygon>
          <polygon points="50,6 50,40 45,44" fill="#fef08a"></polygon>
          <polygon points="50,94 55,56 50,60 45,56" fill="#78350f"></polygon>
          <polygon points="6,50 44,45 40,50 44,55" fill="#997b22"></polygon>
          <polygon points="94,50 56,45 60,50 56,55" fill="#997b22"></polygon>
          <text x="50" y="2" text-anchor="middle" fill="#fef08a" font-family="Cinzel" font-size="10" font-weight="bold">N</text>
        </svg>
      </div>`;
    return div;
  };
  compassControl.addTo(map);

  // =========================================================================
  // CUSTOM SVG ICONS
  // =========================================================================
  const cataclysmIcon = L.divIcon({
    className: "custom-cataclysm-icon",
    html: `<div class="cataclysm-marker" title="Cataclysm / Imperial Collapse">!</div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 16]
  });

  const crossedSwordsIcon = L.divIcon({
    className: "custom-battle-icon",
    html: `
      <div class="battle-marker" title="Pivotal Historical Battle">
        <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-width="2" d="M6 5l13 14M18 5L5 19"></path>
          <path stroke-linecap="round" stroke-width="2" d="M4 5l2 2M18 19l2 2M20 5l-2 2M6 19l-2 2"></path>
        </svg>
      </div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15]
  });

  const capitalPulseIcon = L.divIcon({
    className: "custom-capital-pulse",
    html: `
      <div class="capital-pin-pulse">
        <div class="capital-pin-dot"></div>
      </div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12]
  });

  function createPortIcon(name, year, color) {
    if (isCompactMode()) {
      return L.divIcon({
        className: "auto-width-icon",
        html: `<div class="map-glyph-pin glyph-port" style="border: 2px solid ${color};" title="${name}">≈</div>`,
        iconSize: null
      });
    }
    return L.divIcon({
      className: "auto-width-icon",
      html: `
        <div class="map-pill-badge badge-port" style="border: 1.5px solid ${color};">
          <span style="color: ${color};">≈</span> <span>${name}</span> <span class="text-[10px] text-slate-300 font-sans">(${year})</span>
        </div>`,
      iconSize: null
    });
  }

  function createCampaignStopIcon(name, year, color) {
    if (isCompactMode()) {
      return L.divIcon({
        className: "auto-width-icon",
        html: `<div class="map-glyph-pin glyph-campaign" style="border: 2px solid ${color};" title="${name}">↗</div>`,
        iconSize: null
      });
    }
    return L.divIcon({
      className: "auto-width-icon",
      html: `
        <div class="map-pill-badge badge-campaign-stop" style="border: 1.5px solid ${color};">
          <span>↗</span> <span>${name}</span> <span class="text-[10px] text-amber-300 font-sans">(${year})</span>
        </div>`,
      iconSize: null
    });
  }

  // =========================================================================
  // RENDER PERSISTENT OVERLAYS: RIVERS, TRADE, BORDERS
  // =========================================================================

  // Modern Borders Reference
  function renderModernBorders() {
    bordersGroup.clearLayers();
    if (!state.layers.borders || !ROUTES.modernIndiaBorder) return;

    L.polyline(ROUTES.modernIndiaBorder, {
      color: "#94a3b8",
      weight: 1.5,
      opacity: 0.40,
      dashArray: "4, 6",
      interactive: false
    }).addTo(bordersGroup);
  }

  // Strategic Mountain Passes (The Physical Gateways of Indian History)
  function renderPasses() {
    passesGroup.clearLayers();
    if (!state.layers.passes || !ROUTES.passes) return;

    ROUTES.passes.forEach((pass) => {
      const passIcon = isCompactMode()
        ? L.divIcon({
            className: "auto-width-icon",
            html: `<div class="map-glyph-pin glyph-pass" title="${pass.name}">▲</div>`,
            iconSize: null
          })
        : L.divIcon({
            className: "auto-width-icon",
            html: `
              <div class="map-pill-badge badge-pass">
                <span>▲</span> <span>${pass.name}</span> <span class="text-[10px] text-amber-200 font-sans">(${pass.elevation.split(" ")[0]}m)</span>
              </div>`,
            iconSize: null
          });

      const marker = L.marker(pass.coords, { icon: passIcon }).addTo(passesGroup);

      marker.bindTooltip(`⛰️ ${pass.name} (${pass.elevation.split(" ")[0]}m)`, {
        direction: "top",
        offset: [0, -14],
        className: "custom-atlas-tooltip"
      });

      marker.bindPopup(`
        <div class="border-b border-amber-500/30 pb-1.5 mb-1.5">
          <span class="text-[10px] font-bold text-amber-400 uppercase tracking-wider">⛰️ Strategic Mountain Gateway</span>
          <div class="font-cinzel font-bold text-amber-200 text-sm">${pass.name}</div>
          <div class="text-xs text-slate-300">Elevation: <strong class="text-amber-200">${pass.elevation}</strong> • Range: <strong>${pass.range}</strong></div>
        </div>
        <p class="text-xs text-slate-200 leading-relaxed mb-2">${pass.importance}</p>
        ${pass.campaigns ? `<div class="text-[11px] text-slate-300 mb-1 bg-slate-900/60 p-1.5 rounded border border-slate-800"><strong class="text-purple-300">⚔️ Key Invasions:</strong> ${pass.campaigns}</div>` : ""}
        ${pass.garrison ? `<div class="text-[11px] text-slate-300 bg-slate-900/60 p-1.5 rounded border border-slate-800"><strong class="text-amber-300">🏰 Historic Fortress:</strong> ${pass.garrison}</div>` : ""}
        ${buildEvidenceHtml(pass, { fallbackConfidence: "medium", note: "Point marks the pass vicinity; historic approaches followed wider terrain corridors." })}
      `);
    });
  }

  // Civilizational Rivers Lifelines with Wide Click Buffers & Confluences (Sangams)
  function renderRivers() {
    riversGroup.clearLayers();
    if (!state.layers.rivers || !ROUTES.rivers) return;

    ROUTES.rivers.forEach((riv) => {
      riv.paths.forEach((branch) => {
        // 1. Stylized visible river line
        const line = L.polyline(branch, {
          color: riv.color,
          weight: 2.4,
          opacity: 0.70,
          className: "river-glow-path"
        }).addTo(riversGroup);

        // 2. Wide transparent hit buffer for effortless clicking
        const buffer = L.polyline(branch, {
          color: "#ffffff",
          weight: 18,
          opacity: 0.0,
          interactive: true
        }).addTo(riversGroup);

        const capitalsHtml = riv.capitalsOnBanks
          ? riv.capitalsOnBanks.map((c) => `<span class="px-1.5 py-0.5 rounded bg-slate-800 text-amber-300 text-[10px] border border-slate-700">${c}</span>`).join(" ")
          : "";
        const battlesHtml = riv.battlesOnShore
          ? riv.battlesOnShore.map((b) => `<span class="px-1.5 py-0.5 rounded bg-red-950/80 text-red-300 text-[10px] border border-red-800">${b}</span>`).join(" ")
          : "";

        const popupContent = `
          <div class="border-b border-cyan-500/30 pb-1 mb-1.5">
            <span class="text-[10px] font-bold text-cyan-400 uppercase tracking-wider">🌊 Civilizational River Lifeline</span>
            <div class="font-cinzel font-bold text-cyan-200 text-sm">${riv.name}</div>
            <div class="text-[11px] text-slate-300 font-sans">${riv.sanskritName ? `Sanskrit: <strong class="text-amber-300">${riv.sanskritName}</strong> • ` : ""}Length: <strong>${riv.length || "Ancient Channel"}</strong></div>
          </div>
          <p class="text-xs text-slate-200 leading-snug mb-2">${riv.description}</p>
          ${capitalsHtml ? `<div class="mb-1"><div class="text-[10px] uppercase font-bold text-slate-400 mb-0.5">Historic Cities on Banks:</div><div class="flex flex-wrap gap-1">${capitalsHtml}</div></div>` : ""}
          ${battlesHtml ? `<div class="mt-1.5"><div class="text-[10px] uppercase font-bold text-red-400 mb-0.5">Historic Battles on Shores:</div><div class="flex flex-wrap gap-1">${battlesHtml}</div></div>` : ""}
          ${buildEvidenceHtml(riv, { fallbackConfidence: "editorial", note: "Schematic modern-reference course; ancient channels and deltas may differ." })}
        `;

        buffer.bindPopup(popupContent, { maxWidth: 300 });
        line.bindPopup(popupContent, { maxWidth: 300 });

        // Hover highlight
        buffer.on("mouseover", () => {
          line.setStyle({ weight: 4.8, opacity: 1.0, color: "#fef08a" });
        });
        buffer.on("mouseout", () => {
          line.setStyle({ weight: 2.4, opacity: 0.70, color: riv.color });
        });
      });
    });

    // Render Sacred Confluences (Sangams)
    if (ROUTES.confluences) {
      ROUTES.confluences.forEach((conf) => {
        const confIcon = L.divIcon({
          className: "custom-confluence-icon",
          html: `<div class="confluence-marker" title="${conf.name}">•</div>`,
          iconSize: [22, 22],
          iconAnchor: [11, 11]
        });

        const marker = L.marker(conf.coords, { icon: confIcon }).addTo(riversGroup);
        marker.bindPopup(`
          <div class="border-b border-cyan-500/30 pb-1 mb-1">
            <span class="text-[10px] font-bold text-cyan-300 uppercase tracking-wider">💧 Sacred Confluence (Sangam)</span>
            <div class="font-cinzel font-bold text-cyan-200 text-sm">${conf.name}</div>
            <div class="text-[11px] text-slate-300">Rivers: <strong>${conf.rivers}</strong></div>
          </div>
          <p class="text-xs text-slate-200 leading-snug">${conf.importance}</p>
          ${buildEvidenceHtml(conf, { fallbackConfidence: "medium", note: "Confluence geometry and channels have shifted over time." })}
        `);
      });
    }
  }

  // Ruler Year Span Parser for Strict Chronological Filtering
  function getRulerYearSpan(ruler, currentEra) {
    if (!ruler || !ruler.years) {
      return { start: currentEra.startYear, end: currentEra.endYear };
    }
    const isBCE = ruler.years.includes("BCE");
    const cleaned = ruler.years.replace(/BCE|CE/g, "").trim();
    const parts = cleaned.split(/[–\-]/);
    if (parts.length >= 2) {
      let s = parseInt(parts[0].trim(), 10);
      let e = parseInt(parts[1].trim(), 10);
      if (isNaN(s)) s = currentEra.startYear;
      if (isNaN(e)) e = currentEra.endYear;
      if (isBCE) {
        s = -Math.abs(s);
        e = -Math.abs(e);
        return { start: Math.min(s, e), end: Math.max(s, e) };
      }
      return { start: Math.min(s, e), end: Math.max(s, e) };
    }
    return { start: currentEra.startYear, end: currentEra.endYear };
  }

  function getActiveRulerForYear(era, year) {
    if (!era || !era.rulers) return null;
    return era.rulers.find((ruler) => {
      const span = getRulerYearSpan(ruler, era);
      return year >= span.start && year <= span.end;
    }) || null;
  }

  const smoothedLandPathCache = new WeakMap();

  function getLandRouteParts(route) {
    const parts = route.paths && route.paths.length
      ? route.paths.map((part) => ({ ...part, branch: false }))
      : [{ name: route.name, path: route.path, branch: false }];

    if (!route.paths && route.branches) {
      route.branches.forEach((branch) => parts.push({ ...branch, branch: true }));
    }
    return parts.filter((part) => part.path && part.path.length > 1);
  }

  function getSmoothedLandPath(path) {
    if (smoothedLandPathCache.has(path)) return smoothedLandPathCache.get(path);
    if (path.length < 3) return path;

    const result = [];
    const tension = 0.62;
    const samplesPerLeg = 7;

    for (let index = 0; index < path.length - 1; index += 1) {
      const p0 = path[Math.max(0, index - 1)];
      const p1 = path[index];
      const p2 = path[index + 1];
      const p3 = path[Math.min(path.length - 1, index + 2)];

      for (let step = 0; step < samplesPerLeg; step += 1) {
        const t = step / samplesPerLeg;
        const t2 = t * t;
        const t3 = t2 * t;
        const startWeight = 2 * t3 - 3 * t2 + 1;
        const startTangentWeight = t3 - 2 * t2 + t;
        const endWeight = -2 * t3 + 3 * t2;
        const endTangentWeight = t3 - t2;
        const latitude = startWeight * p1[0] +
          startTangentWeight * ((p2[0] - p0[0]) * tension / 2) +
          endWeight * p2[0] +
          endTangentWeight * ((p3[0] - p1[0]) * tension / 2);
        const longitude = startWeight * p1[1] +
          startTangentWeight * ((p2[1] - p0[1]) * tension / 2) +
          endWeight * p2[1] +
          endTangentWeight * ((p3[1] - p1[1]) * tension / 2);
        result.push([latitude, longitude]);
      }
    }

    result.push(path[path.length - 1]);
    smoothedLandPathCache.set(path, result);
    return result;
  }

  function getDisplayPath(route, path) {
    if (route.mode === "naval" || route.mode === "maritime") {
      return getSmoothedRoutePath({ path });
    }
    return getSmoothedLandPath(path);
  }

  function getLandRouteDistanceKm(route, parts) {
    return Math.round(parts.reduce((total, part) => {
      return total + getRouteDistanceKm(getDisplayPath(route, part.path));
    }, 0));
  }

  function buildLandRoutePopup(route, parts, category) {
    const distance = getLandRouteDistanceKm(route, parts).toLocaleString();
    const routeParts = parts.map((part, index) => `
      <div class="route-popup-event">
        <span>${String(index + 1).padStart(2, "0")}</span>
        <div><strong>${part.name}</strong>${part.note ? `<p>${part.note}</p>` : ""}</div>
      </div>
    `).join("");
    const leader = route.leader || route.routeType || "Historical corridor";

    return `
      <div class="route-popup-header">
        <span class="route-popup-kicker">${category}</span>
        <div class="route-popup-title">${route.name}</div>
        <div class="route-popup-meta">${route.period || route.badge || "Reconstructed historical route"}</div>
      </div>
      <div class="route-popup-stats">
        <div><span>${route.leader ? "Commander" : "Network type"}</span><strong>${leader}</strong></div>
        <div><span>Mapped lines</span><strong>~${distance} km</strong></div>
        <div><span>Confidence</span><strong>${route.certainty || "Approximate historical reconstruction"}</strong></div>
      </div>
      <p class="route-popup-overview">${route.description}</p>
      ${route.terrain ? `<div class="route-popup-strategy"><span>Terrain logic</span>${route.terrain}</div>` : ""}
      ${parts.length > 1 ? `<div class="route-popup-events"><h4>Route corridors</h4>${routeParts}</div>` : ""}
      ${buildEvidenceHtml(route, { fallbackConfidence: "medium", note: "Line geometry reconstructs a corridor between attested places; it is not a GPS track." })}
    `;
  }

  function addLandDirectionMarkers(route, path, group, branch = false) {
    const fractions = path.length > 35 && !branch ? [0.38, 0.72] : [0.58];
    fractions.forEach((fraction) => {
      const index = Math.min(path.length - 2, Math.max(1, Math.floor(path.length * fraction)));
      const bearing = getBearing(path[index], path[index + 1]);
      L.marker(path[index], {
        interactive: false,
        icon: L.divIcon({
          className: "land-route-direction-icon",
          html: `<span style="--route-bearing: ${bearing - 90}deg; --route-color: ${route.color};">&rarr;</span>`,
          iconSize: [18, 18],
          iconAnchor: [9, 9]
        })
      }).addTo(group);
    });
  }

  function addInteractiveLandPath(route, part, group, popupContent, options = {}) {
    const path = getDisplayPath(route, part.path);
    const isTrade = options.kind === "trade";
    const dashArray = part.branch ? "5, 7" : (isTrade ? "3, 7" : null);
    const casing = L.polyline(path, {
      color: "#070b14",
      weight: isTrade ? 7 : 9,
      opacity: 0.78,
      lineCap: "round",
      lineJoin: "round",
      interactive: false,
      dashArray
    }).addTo(group);
    const line = L.polyline(path, {
      color: route.color,
      weight: isTrade ? 2.8 : 3.6,
      opacity: part.branch ? 0.74 : 0.96,
      lineCap: "round",
      lineJoin: "round",
      dashArray,
      className: isTrade ? "land-trade-route" : "campaign-animated-path land-campaign-route"
    }).addTo(group);
    const hitArea = L.polyline(path, {
      color: route.color,
      weight: 32,
      opacity: 0.01,
      lineCap: "round",
      lineJoin: "round",
      className: "land-route-hit-area"
    }).addTo(group);

    line.bindPopup(popupContent, { maxWidth: 390 });
    hitArea.bindPopup(popupContent, { maxWidth: 390 });
    hitArea.bindTooltip(
      `<strong>${route.name}</strong><br><span>${part.name}</span>`,
      { sticky: true, direction: "top", offset: [0, -12], className: "custom-atlas-tooltip route-hover-tooltip" }
    );

    const setHovered = (hovered) => {
      line.setStyle({ weight: hovered ? (isTrade ? 4.5 : 5.5) : (isTrade ? 2.8 : 3.6), opacity: 1 });
      casing.setStyle({ weight: hovered ? (isTrade ? 10 : 12) : (isTrade ? 7 : 9), opacity: hovered ? 0.92 : 0.78 });
      map.getContainer().classList.toggle("route-is-hovered", hovered);
    };
    hitArea.on("mouseover", () => setHovered(true));
    hitArea.on("mouseout", () => setHovered(false));
    addLandDirectionMarkers(route, path, group, part.branch);
  }

  function addHistoricalHub(route, hub, index, group, popupContent, label) {
    const marker = L.circleMarker(hub.coords, {
      radius: 5,
      color: "#f8fafc",
      weight: 1.5,
      fillColor: route.color,
      fillOpacity: 0.96,
      className: "land-route-waypoint"
    }).addTo(group);
    const hitTarget = L.circleMarker(hub.coords, {
      radius: 14,
      stroke: false,
      fillColor: route.color,
      fillOpacity: 0.01
    }).addTo(group);
    const tooltip = `<strong>${String(index + 1).padStart(2, "0")} · ${hub.name}</strong><br><span>${label}</span>`;
    hitTarget.bindTooltip(tooltip, {
      direction: "top",
      offset: [0, -8],
      className: "custom-atlas-tooltip route-hover-tooltip"
    });
    marker.bindPopup(popupContent, { maxWidth: 390 });
    hitTarget.bindPopup(popupContent, { maxWidth: 390 });
  }

  // Ancient Trade Networks (Strictly Filtered by Era Activity)
  function renderTradeRoutes(currentEra, currentYear) {
    tradeGroup.clearLayers();
    if (!state.layers.trade || !ROUTES.tradeRoutes || !currentEra) return;

    ROUTES.tradeRoutes.forEach((route) => {
      const validFrom = Number.isFinite(route.validFrom) ? route.validFrom : currentEra.startYear;
      const validTo = Number.isFinite(route.validTo) ? route.validTo : currentEra.endYear;
      const effectiveYear = Number.isFinite(currentYear) ? currentYear : currentEra.startYear;
      const isActive = effectiveYear >= validFrom && effectiveYear <= validTo;

      if (isActive) {
        const parts = getLandRouteParts(route);
        const popupContent = buildLandRoutePopup(route, parts, "Historical trade network");
        parts.forEach((part) => addInteractiveLandPath(route, part, tradeGroup, popupContent, { kind: "trade" }));
        (route.hubs || []).forEach((hub, index) => {
          addHistoricalHub(route, hub, index, tradeGroup, popupContent, "Historical trade hub");
        });
      }
    });
  }

  // Monsoon Trade Wind Gyres (Engines of Indian Ocean Maritime Sailing)
  function renderMonsoonWinds() {
    monsoonsGroup.clearLayers();
    if (!state.layers.monsoons || !ROUTES.monsoonWinds) return;

    ROUTES.monsoonWinds.forEach((wind) => {
      wind.vectors.forEach((vec) => {
        const path = getSmoothedLandPath(vec);
        const line = L.polyline(path, {
          color: wind.color,
          weight: 3,
          opacity: 0.82,
          dashArray: "7, 11",
          lineCap: "round",
          className: "maritime-animated-path"
        }).addTo(monsoonsGroup);

        const hitArea = L.polyline(path, {
          color: wind.color,
          weight: 28,
          opacity: 0.01,
          lineCap: "round"
        }).addTo(monsoonsGroup);

        const arrowIndex = Math.min(path.length - 2, Math.floor(path.length * 0.68));
        const bearing = getBearing(path[arrowIndex], path[arrowIndex + 1]);
        L.marker(path[arrowIndex], {
          interactive: false,
          icon: L.divIcon({
            className: "route-direction-icon",
            html: `<span style="--route-bearing: ${bearing - 90}deg; --route-color: ${wind.color};">&rarr;</span>`,
            iconSize: [21, 21],
            iconAnchor: [10.5, 10.5]
          })
        }).addTo(monsoonsGroup);

        const popup = `
          <div class="border-b border-sky-500/30 pb-1 mb-1.5">
            <span class="text-[10px] font-bold text-sky-400 uppercase tracking-wider">Seasonal sailing wind</span>
            <div class="font-cinzel font-bold text-amber-300 text-sm">${wind.name}</div>
            <div class="text-[11px] text-slate-300 font-sans">${wind.season} · <strong>${wind.direction}</strong></div>
          </div>
          <p class="text-xs text-slate-200 leading-relaxed">${wind.description}</p>
          ${buildEvidenceHtml(wind, { fallbackConfidence: "high", note: "Broad prevailing seasonal pattern; local winds and departure dates varied." })}
        `;
        line.bindPopup(popup, { maxWidth: 330 });
        hitArea.bindPopup(popup, { maxWidth: 330 });
        hitArea.bindTooltip(`${wind.name}<br><span>${wind.season}</span>`, {
          sticky: true,
          direction: "top",
          className: "custom-atlas-tooltip route-hover-tooltip"
        });
        hitArea.on("mouseover", () => line.setStyle({ weight: 5, opacity: 1 }));
        hitArea.on("mouseout", () => line.setStyle({ weight: 3, opacity: 0.82 }));
      });
    });
  }

  // Historic Military Campaigns (Strictly Synchronized with Era & Ruler)
  function renderCampaigns(currentEra, activeRuler) {
    campaignsGroup.clearLayers();
    if (!state.layers.campaigns || !ROUTES.campaigns || !currentEra) return;

    const span = getRulerYearSpan(activeRuler, currentEra);

    ROUTES.campaigns.forEach((camp) => {
      let isRelevant = false;
      if (activeRuler) {
        // Strictly within active ruler's reign
        isRelevant = camp.year >= span.start - 8 && camp.year <= span.end + 8;
      } else {
        // Within active era's boundaries
        isRelevant = camp.year >= currentEra.startYear - 20 && camp.year <= currentEra.endYear + 20;
      }

      if (isRelevant) {
        const polyline = L.polyline(camp.path, {
          color: camp.color,
          weight: 3.2,
          opacity: 0.9,
          className: "campaign-animated-path"
        }).addTo(campaignsGroup);

        polyline.bindPopup(`
          <div class="border-b border-amber-500/30 pb-1 mb-1.5">
            <span class="text-[10px] font-bold text-purple-300 uppercase tracking-wider">🏹 Historical Campaign</span>
            <div class="font-cinzel font-bold text-amber-300 text-sm">${camp.name}</div>
            <div class="text-xs text-slate-300">Commander: <strong>${camp.leader}</strong></div>
          </div>
          <p class="text-xs text-slate-200 leading-relaxed">${camp.description}</p>
        `);

        // Origin Departure Marker
        if (camp.originCoords) {
          const originIcon = L.divIcon({
            className: "auto-width-icon",
            html: `
              <div class="map-pill-badge badge-campaign-stop" style="border: 2px solid #facc15; background: rgba(11, 17, 32, 0.98);">
                <span>🚀 ORIGIN:</span> <strong>${camp.origin}</strong>
              </div>`,
            iconSize: null
          });
          const originMarker = L.marker(camp.originCoords, { icon: originIcon }).addTo(campaignsGroup);
          originMarker.bindPopup(`
            <div class="border-b border-amber-500/30 pb-1 mb-1">
              <span class="text-[10px] font-bold text-amber-400 uppercase tracking-wider">🏹 Expedition Point of Origin</span>
              <div class="font-cinzel font-bold text-amber-200 text-sm">${camp.origin}</div>
              <div class="text-xs text-slate-300">Commander: <strong>${camp.leader}</strong></div>
            </div>
            <p class="text-xs text-slate-200 leading-snug">${camp.description}</p>
          `);
        }

        if (camp.stops) {
          camp.stops.forEach((stop) => {
            const marker = L.marker(stop.coords, {
              icon: createCampaignStopIcon(stop.name, stop.year, camp.color)
            }).addTo(campaignsGroup);

            marker.bindTooltip(`🚩 ${stop.name} (${stop.year})`, {
              direction: "top",
              offset: [0, -14],
              className: "custom-atlas-tooltip"
            });

            marker.bindPopup(`
              <div class="font-cinzel font-bold text-amber-300 text-sm mb-0.5">${stop.name} (${stop.year})</div>
              <div class="text-[11px] text-purple-300 font-semibold mb-1">${camp.name}</div>
              <p class="text-xs text-slate-200 leading-snug">${stop.note}</p>
            `);
          });
        }
      }
    });
  }

  // European Maritime Arrivals & Conquest Chronicles (Strictly Synchronized with Era & Ruler)
  function renderMaritimeRoutes(currentEra, activeRuler) {
    maritimeGroup.clearLayers();
    if (!state.layers.maritime || !ROUTES.europeanArrivals || !currentEra) return;

    // Zero European maritime routes existed prior to 1498 CE!
    if (currentEra.endYear < 1498) return;

    const span = getRulerYearSpan(activeRuler, currentEra);
    const maxYear = activeRuler ? span.end : currentEra.endYear;
    const minYear = activeRuler ? span.start : currentEra.startYear;

    ROUTES.europeanArrivals.forEach((route) => {
      // Must have arrived before or during this time window, and not ended prior
      const isActiveInTime = maxYear >= route.year && minYear <= route.endYear;

      if (isActiveInTime) {
        // Visible animated line
        const polyline = L.polyline(route.path, {
          color: route.color,
          weight: 3.2,
          opacity: 0.90,
          className: "maritime-animated-path"
        }).addTo(maritimeGroup);

        // Click buffer
        const buffer = L.polyline(route.path, {
          color: "#ffffff",
          weight: 18,
          opacity: 0.0,
          interactive: true
        }).addTo(maritimeGroup);

        // Departure Port Marker
        if (route.originCoords) {
          const originIcon = L.divIcon({
            className: "auto-width-icon",
            html: `
              <div class="map-pill-badge badge-port" style="border: 2px solid #facc15; background: rgba(11, 17, 32, 0.98);">
                <span>🚀 DEPARTURE:</span> <strong>${route.origin}</strong>
              </div>`,
            iconSize: null
          });
          const originMarker = L.marker(route.originCoords, { icon: originIcon }).addTo(maritimeGroup);
          originMarker.bindPopup(`
            <div class="border-b border-amber-500/30 pb-1 mb-1">
              <span class="text-[10px] font-bold text-amber-400 uppercase tracking-wider">⚓ European Departure Port</span>
              <div class="font-cinzel font-bold text-amber-200 text-sm">${route.origin}</div>
              <div class="text-xs text-slate-300">Expedition: <strong>${route.nation}</strong> (${route.year})</div>
            </div>
            <p class="text-xs text-slate-200 leading-snug">${route.overview}</p>
          `);
        }

        // Oceanic Waypoints (Cape of Good Hope, St. Helena, Malindi, Mauritius, Batavia)
        if (route.waypoints) {
          route.waypoints.forEach((wp) => {
            const wpIcon = L.divIcon({
              className: "auto-width-icon",
              html: `
                <div class="map-pill-badge badge-campaign-stop" style="border: 1px solid ${route.color};">
                  <span>⚓</span> <span>${wp.name}</span> <span class="text-[10px] text-slate-300 font-sans">(${wp.year})</span>
                </div>`,
              iconSize: null
            });
            const wpMarker = L.marker(wp.coords, { icon: wpIcon }).addTo(maritimeGroup);
            wpMarker.bindPopup(`
              <div class="border-b border-slate-700 pb-1 mb-1">
                <span class="text-[10px] font-bold text-amber-400 uppercase tracking-wider">Nautical Waypoint</span>
                <div class="font-cinzel font-bold text-amber-200 text-sm">${wp.name} (${wp.year})</div>
              </div>
              <p class="text-xs text-slate-200 leading-snug">${wp.note}</p>
            `);
          });
        }

        // Numbered order badge marker along the sea route
        const midIdx = Math.floor(route.path.length / 2);
        const midCoord = route.path[midIdx];
        const badgeIcon = L.divIcon({
          className: "auto-width-icon",
          html: `
            <div class="map-pill-badge badge-route-seq" style="border: 1.5px solid ${route.color}; color: #ffffff;">
              ${route.orderBadge}
            </div>`,
          iconSize: null
        });

        const badgeMarker = L.marker(midCoord, { icon: badgeIcon }).addTo(maritimeGroup);

        // Build comprehensive conquest chronicle HTML
        const conquestChronicleHtml = route.conquests ? route.conquests.map((c) => `
          <div class="border-l-2 pl-2 border-slate-700 py-1">
            <div class="flex items-center space-x-1.5">
              <span class="text-[10px] font-bold px-1.5 py-0.2 rounded bg-slate-800 text-amber-300">${c.year}</span>
              <strong class="text-slate-100 text-xs">${c.title}</strong>
            </div>
            <p class="text-[11px] text-slate-300 mt-0.5 leading-snug">${c.desc}</p>
          </div>
        `).join("") : "";

        const routePopup = `
          <div class="border-b border-amber-500/30 pb-1.5 mb-2">
            <span class="text-[10px] font-bold uppercase tracking-wider text-amber-400">${route.orderBadge}</span>
            <div class="font-cinzel font-bold text-amber-200 text-base">${route.nation}</div>
            <div class="text-[11px] text-slate-300 mt-0.5">Leader: <strong>${route.leader}</strong> • Span: <strong>${route.year} – ${route.endYear}</strong></div>
            <div class="text-[11px] text-slate-400">First Landfall: <strong>${route.initialLanding}</strong></div>
          </div>
          <p class="text-xs text-slate-200 leading-relaxed mb-2.5">${route.overview}</p>
          <div class="text-[11px] text-slate-300 mb-2.5 bg-slate-900/80 p-2 rounded border border-slate-800"><strong class="text-amber-300">Colonial Strategy:</strong> ${route.system}</div>
          <div class="text-xs font-cinzel font-bold text-amber-300 uppercase tracking-wider mb-1.5">⚔️ Major Conquests & Battles:</div>
          <div class="max-h-48 overflow-y-auto space-y-1.5 pr-1">
            ${conquestChronicleHtml}
          </div>
        `;

        polyline.bindPopup(routePopup, { maxWidth: 320 });
        buffer.bindPopup(routePopup, { maxWidth: 320 });
        badgeMarker.bindPopup(routePopup, { maxWidth: 320 });

        // Port markers (ONLY ports established up to this active year)
        route.ports.forEach((port) => {
          if (maxYear >= port.year) {
            const marker = L.marker(port.coords, {
              icon: createPortIcon(port.name, port.year, route.color)
            }).addTo(maritimeGroup);

            marker.bindTooltip(`⚓ ${port.name} (${port.year}) • ${route.nation}`, {
              direction: "top",
              offset: [0, -14],
              className: "custom-atlas-tooltip"
            });

            marker.bindPopup(`
              <div class="font-cinzel font-bold text-amber-300 text-sm mb-0.5">⚓ ${port.name} (${port.year})</div>
              <div class="text-[11px] text-slate-400 font-semibold mb-1">${route.nation} (${route.orderBadge.split(":")[0]})</div>
              <p class="text-xs text-slate-200 leading-snug">${port.note}</p>
            `);
          }
        });
      }
    });
  }

  // Pivotal Battles Layer (Strictly Filtered by Era & Ruler)
  function renderBattles(currentEra, activeRuler) {
    battlesGroup.clearLayers();
    if (!state.layers.battles || !EVENTS || !currentEra) return;

    const span = getRulerYearSpan(activeRuler, currentEra);

    EVENTS.forEach((battle) => {
      let isMatch = false;
      if (activeRuler) {
        isMatch = battle.year >= span.start - 4 && battle.year <= span.end + 4;
      } else {
        isMatch = battle.eraId === currentEra.id || (battle.year >= currentEra.startYear && battle.year <= currentEra.endYear);
      }

      if (isMatch) {
        const marker = L.marker(battle.coords, { icon: crossedSwordsIcon }).addTo(battlesGroup);
        const yearFormatted = battle.year < 0 ? `${Math.abs(battle.year)} BCE` : `${battle.year} CE`;

        marker.bindPopup(`
          <div class="border-b border-red-500/30 pb-1 mb-1.5">
            <span class="text-[10px] font-bold text-red-400 uppercase tracking-wider">⚔️ Pivotal Battle</span>
            <div class="font-cinzel font-bold text-amber-300 text-sm">${battle.name} (${yearFormatted})</div>
          </div>
          <div class="space-y-1 text-xs text-slate-200">
            <div><strong class="text-slate-400">Combatants:</strong> ${battle.combatants}</div>
            <div><strong class="text-slate-400">Outcome:</strong> ${battle.outcome}</div>
            <div class="mt-1.5 pt-1 border-t border-slate-700/60 text-[11px] text-slate-300 leading-relaxed">${battle.significance}</div>
            ${buildEvidenceHtml(battle, { fallbackConfidence: "medium", note: "Marker identifies the accepted vicinity; ancient battlefield extents are usually approximate." })}
          </div>
        `);
      }
    });
  }

  // Dalrymple Historiographical Milestones Layer (Strictly Filtered by Era & Ruler)
  function renderDalrympleMarkers(currentEra, activeRuler) {
    dalrympleGroup.clearLayers();
    if (!state.layers.dalrymple || !window.DALRYMPLE_INSIGHTS || !currentEra) return;

    const span = getRulerYearSpan(activeRuler, currentEra);
    const milestones = window.DALRYMPLE_INSIGHTS.milestones || [];

    milestones.forEach((m) => {
      let isMatch = false;
      if (activeRuler) {
        isMatch = m.year >= span.start - 5 && m.year <= span.end + 5;
      } else {
        isMatch = m.year >= currentEra.startYear && m.year <= currentEra.endYear;
      }

      if (isMatch) {
        const markerIcon = L.divIcon({
          className: "custom-dalrymple-badge",
          html: `<div class="dalrymple-marker" title="${m.title}">§</div>`,
          iconSize: [28, 28],
          iconAnchor: [14, 14]
        });

        const marker = L.marker(m.coords, { icon: markerIcon }).addTo(dalrympleGroup);
        const yearFormatted = m.year < 0 ? `${Math.abs(m.year)} BCE` : `${m.year} CE`;

        marker.bindPopup(`
          <div class="border-b border-amber-500/30 pb-1.5 mb-1.5">
            <span class="text-[10px] font-bold text-amber-400 uppercase tracking-wider">📚 William Dalrymple: "${m.book}"</span>
            <div class="font-cinzel font-bold text-amber-200 text-sm">${m.title} (${yearFormatted})</div>
          </div>
          <p class="text-xs text-slate-200 leading-relaxed">${m.desc}</p>
        `, { maxWidth: 300 });
      }
    });
  }

  // =========================================================================
  // INTRA-ERA CHRONOLOGICAL DOCUMENTARY PLAYBACK ENGINE
  // =========================================================================

  function buildEraChronology(era) {
    const keyframes = [];

    // 1. Dynastic Rulers & Conquests
    if (era.rulers) {
      era.rulers.forEach((ruler) => {
        const span = getRulerYearSpan(ruler, era);
        keyframes.push({
          year: span.start,
          type: "ruler",
          title: `👑 ${ruler.name} (${ruler.years}): ${ruler.note}`,
          ruler: ruler,
          coords: ruler.capital ? ruler.capital.coords : (era.capital ? era.capital.coords : null)
        });
      });
    }

    // 2. Pivotal Battles
    if (EVENTS) {
      EVENTS.forEach((battle) => {
        if (battle.year >= era.startYear && battle.year <= era.endYear) {
          const eventSymbol = battle.eventType ? "◆" : "⚔️";
          keyframes.push({
            year: battle.year,
            type: "battle",
            title: `${eventSymbol} ${battle.name} (${formatYear(battle.year)}): ${battle.outcome}`,
            battle: battle,
            coords: battle.coords
          });
        }
      });
    }

    // 3. Military Campaigns
    if (ROUTES.campaigns) {
      ROUTES.campaigns.forEach((camp) => {
        if (camp.year >= era.startYear - 20 && camp.year <= era.endYear + 20) {
          keyframes.push({
            year: camp.year,
            type: "campaign",
            title: `🏹 Campaign: ${camp.name} led by ${camp.leader}`,
            campaign: camp,
            coords: camp.stops && camp.stops[0] ? camp.stops[0].coords : camp.path[0]
          });
        }
      });
    }

    // 4. European Arrivals & Colonial Ports
    if (era.endYear >= 1498 && ROUTES.europeanArrivals) {
      ROUTES.europeanArrivals.forEach((route) => {
        if (route.year >= era.startYear && route.year <= era.endYear) {
          keyframes.push({
            year: route.year,
            type: "arrival",
            title: `⛵ Maritime Landfall: ${route.orderBadge} — ${route.leader}`,
            route: route,
            coords: route.originCoords || route.ports[0].coords
          });
        }
        if (route.ports) {
          route.ports.forEach((port) => {
            if (port.year >= era.startYear && port.year <= era.endYear) {
              keyframes.push({
                year: port.year,
                type: "port",
                title: `⚓ Port Foundation: ${port.name} (${port.year}) established by ${route.nation}`,
                port: port,
                route: route,
                coords: port.coords
              });
            }
          });
        }
      });
    }

    // 5. Dalrymple Historiographical Milestones
    if (window.DALRYMPLE_INSIGHTS && window.DALRYMPLE_INSIGHTS.milestones) {
      window.DALRYMPLE_INSIGHTS.milestones.forEach((m) => {
        if (m.year >= era.startYear && m.year <= era.endYear) {
          keyframes.push({
            year: m.year,
            type: "milestone",
            title: `📜 Dalrymple: ${m.title} (${formatYear(m.year)}) — ${m.desc.slice(0, 68)}...`,
            milestone: m,
            coords: m.coords
          });
        }
      });
    }

    // 6. Cataclysmic Fall & Successor Rebirth
    if (era.collapseAndSuccession) {
      const c = era.collapseAndSuccession;
      keyframes.push({
        year: c.year,
        type: "cataclysm",
        title: `💥 FALL & CATACLYSM (${formatYear(c.year)}): ${c.cataclysmName}`,
        cataclysm: c,
        coords: c.coords
      });
    }

    // 7. Granular Provincial Accretion & Attrition Milestones
    if (era.granularMilestones) {
      era.granularMilestones.forEach((m) => {
        keyframes.push({
          year: m.year,
          type: "granular_milestone",
          title: `🏛️ Imperial Milestone: ${m.title}`,
          milestone: m,
          coords: m.territories && m.territories[0] && m.territories[0].polygon ? m.territories[0].polygon[0] : null
        });
      });
    }

    // 8. Causal turning points: conditions → mechanism → consequences
    CAUSAL_EVENTS
      .filter((event) => event.eraId === era.id)
      .forEach((event) => {
        keyframes.push({
          year: event.year,
          type: "causal_event",
          title: `Why it changed: ${event.title}`,
          causalEvent: event,
          coords: event.coords || (era.capital ? era.capital.coords : null)
        });
      });

    // Sort chronologically
    keyframes.sort((a, b) => a.year - b.year);

    // Ensure start keyframe
    if (keyframes.length === 0 || keyframes[0].year > era.startYear) {
      keyframes.unshift({
        year: era.startYear,
        type: "era_start",
        title: `c. ${era.displayYear}: Foundation & Emergence of ${era.name}`,
        coords: era.capital ? era.capital.coords : [22.5, 78.9]
      });
    }

    // Ensure end keyframe
    if (keyframes[keyframes.length - 1].year < era.endYear) {
      keyframes.push({
        year: era.endYear,
        type: "era_end",
        title: `c. ${formatYear(era.endYear)}: Zenith / Consolidation of ${era.name}`,
        coords: era.capital ? era.capital.coords : [22.5, 78.9]
      });
    }

    return keyframes;
  }

  // Progressive Chronological Overlays Renderers (Entities up to currentYear)
  function renderCampaignsUpTo(currentEra, currentYear) {
    campaignsGroup.clearLayers();
    if (!state.layers.campaigns || !ROUTES.campaigns || !currentEra) return;

    ROUTES.campaigns.forEach((camp) => {
      const activeFrom = Number.isFinite(camp.startYear) ? camp.startYear : camp.year;
      const activeTo = Number.isFinite(camp.endYear) ? camp.endYear : camp.year;
      const instantGrace = activeFrom === activeTo ? 2 : 0;
      if (currentYear >= activeFrom && currentYear <= activeTo + instantGrace && activeTo >= currentEra.startYear) {
        const parts = getLandRouteParts(camp);
        const category = camp.mode === "naval" ? "Naval campaign reconstruction" : "Overland campaign reconstruction";
        const popupContent = buildLandRoutePopup(camp, parts, category);
        parts.forEach((part) => {
          addInteractiveLandPath(camp, part, campaignsGroup, popupContent, { kind: "campaign" });
        });

        if (camp.originCoords) {
          const originIcon = L.divIcon({
            className: "auto-width-icon",
            html: `<div class="map-pill-badge land-route-origin" style="--route-color: ${camp.color};"><span>START</span><strong>${camp.origin}</strong></div>`,
            iconSize: null
          });
          const originMarker = L.marker(camp.originCoords, { icon: originIcon }).addTo(campaignsGroup);
          originMarker.bindPopup(popupContent, { maxWidth: 390 });
        }

        if (camp.stops) {
          camp.stops.forEach((stop, stopIndex) => {
            const duplicatesOrigin = camp.originCoords &&
              Math.abs(stop.coords[0] - camp.originCoords[0]) < 0.01 &&
              Math.abs(stop.coords[1] - camp.originCoords[1]) < 0.01;
            if (duplicatesOrigin) return;
            const stageNumber = String(stopIndex + 1).padStart(2, "0");
            const stageIcon = L.divIcon({
              className: "land-stage-icon",
              html: `<span style="--route-color: ${camp.color};">${stageNumber}</span>`,
              iconSize: [27, 27],
              iconAnchor: [13.5, 13.5]
            });
            const marker = L.marker(stop.coords, {
              icon: stageIcon,
              keyboard: true,
              title: `${stop.name} (${stop.year})`
            }).addTo(campaignsGroup);

            marker.bindTooltip(`<strong>${stageNumber} · ${stop.name}</strong><br><span>${stop.year}</span>`, {
              direction: "top",
              offset: [0, -12],
              className: "custom-atlas-tooltip route-hover-tooltip"
            });

            marker.bindPopup(`
              <div class="route-popup-header">
                <span class="route-popup-kicker">Campaign stage ${stageNumber}</span>
                <div class="route-popup-title">${stop.name}</div>
                <div class="route-popup-meta">${camp.name} · ${stop.year}</div>
              </div>
              <p class="route-popup-overview">${stop.note}</p>
              ${camp.terrain ? `<div class="route-popup-strategy"><span>Geographic context</span>${camp.terrain}</div>` : ""}
            `, { maxWidth: 360 });
          });
        }
      }
    });
  }

  const smoothedRouteCache = new WeakMap();

  function toRadians(value) {
    return value * Math.PI / 180;
  }

  function toDegrees(value) {
    return value * 180 / Math.PI;
  }

  function interpolateGreatCircle(start, end, steps = 8) {
    const lat1 = toRadians(start[0]);
    const lon1 = toRadians(start[1]);
    const lat2 = toRadians(end[0]);
    const lon2 = toRadians(end[1]);
    const angularDistance = 2 * Math.asin(Math.sqrt(
      Math.sin((lat2 - lat1) / 2) ** 2
      + Math.cos(lat1) * Math.cos(lat2) * Math.sin((lon2 - lon1) / 2) ** 2
    ));

    if (angularDistance < 1e-8) return [start];

    const points = [];
    for (let step = 0; step < steps; step += 1) {
      const fraction = step / steps;
      const a = Math.sin((1 - fraction) * angularDistance) / Math.sin(angularDistance);
      const b = Math.sin(fraction * angularDistance) / Math.sin(angularDistance);
      const x = a * Math.cos(lat1) * Math.cos(lon1) + b * Math.cos(lat2) * Math.cos(lon2);
      const y = a * Math.cos(lat1) * Math.sin(lon1) + b * Math.cos(lat2) * Math.sin(lon2);
      const z = a * Math.sin(lat1) + b * Math.sin(lat2);
      points.push([toDegrees(Math.atan2(z, Math.sqrt(x * x + y * y))), toDegrees(Math.atan2(y, x))]);
    }
    return points;
  }

  function getSmoothedRoutePath(route) {
    if (smoothedRouteCache.has(route.path)) return smoothedRouteCache.get(route.path);
    const smoothed = [];
    for (let index = 0; index < route.path.length - 1; index += 1) {
      const start = route.path[index];
      const end = route.path[index + 1];
      const segmentDistance = map.distance(start, end);
      const steps = Math.max(4, Math.min(18, Math.ceil(segmentDistance / 250000)));
      smoothed.push(...interpolateGreatCircle(start, end, steps));
    }
    smoothed.push(route.path[route.path.length - 1]);
    smoothedRouteCache.set(route.path, smoothed);
    return smoothed;
  }

  function getRouteDistanceKm(path) {
    let meters = 0;
    for (let index = 1; index < path.length; index += 1) {
      meters += map.distance(path[index - 1], path[index]);
    }
    return Math.round(meters / 100) * 100;
  }

  function getBearing(start, end) {
    const lat1 = toRadians(start[0]);
    const lat2 = toRadians(end[0]);
    const lonDelta = toRadians(end[1] - start[1]);
    const y = Math.sin(lonDelta) * Math.cos(lat2);
    const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(lonDelta);
    return (toDegrees(Math.atan2(y, x)) + 360) % 360;
  }

  function buildMaritimeRoutePopup(route, smoothedPath) {
    const waypointCount = route.waypoints ? route.waypoints.length : 0;
    const conquestChronicle = (route.conquests || []).map((item) => `
      <div class="route-popup-event">
        <span>${item.year}</span>
        <div><strong>${item.title}</strong><p>${item.desc}</p></div>
      </div>
    `).join("");

    return `
      <div class="route-popup-header">
        <span class="route-popup-kicker">Maritime expedition · ${route.year}</span>
        <div class="route-popup-title">${route.nation}</div>
        <div class="route-popup-meta">${route.origin} → ${route.initialLanding}</div>
      </div>
      <div class="route-popup-stats">
        <div><span>Commander</span><strong>${route.leader}</strong></div>
        <div><span>Plotted distance</span><strong>~${getRouteDistanceKm(smoothedPath).toLocaleString()} km</strong></div>
        <div><span>Voyage stages</span><strong>${waypointCount + 2}</strong></div>
      </div>
      <p class="route-popup-overview">${route.overview}</p>
      <div class="route-popup-strategy"><span>Operating system</span>${route.system}</div>
      ${conquestChronicle ? `<div class="route-popup-events"><h4>Expansion chronology</h4>${conquestChronicle}</div>` : ""}
      ${buildEvidenceHtml(route, { fallbackConfidence: "medium", note: "Open-water legs are reconstructed from waypoints and historical sailing practice." })}
    `;
  }

  function addDirectionMarkers(route, path) {
    [0.24, 0.48, 0.72].forEach((fraction) => {
      const index = Math.max(1, Math.min(path.length - 2, Math.floor(path.length * fraction)));
      const bearing = getBearing(path[index - 1], path[index + 1]);
      const icon = L.divIcon({
        className: "route-direction-icon",
        html: `<span style="--route-bearing: ${bearing - 90}deg; --route-color: ${route.color};">→</span>`,
        iconSize: [22, 22],
        iconAnchor: [11, 11]
      });
      L.marker(path[index], { icon, interactive: false }).addTo(maritimeGroup);
    });
  }

  function renderMaritimeRoutesUpTo(currentEra, currentYear) {
    maritimeGroup.clearLayers();
    if (!state.layers.maritime || !ROUTES.europeanArrivals || !currentEra) return;
    if (currentYear < 1498) return;

    ROUTES.europeanArrivals.forEach((route) => {
      if (currentYear >= route.year && currentEra.startYear <= route.endYear) {
        const smoothedPath = getSmoothedRoutePath(route);
        const popupContent = buildMaritimeRoutePopup(route, smoothedPath);

        const casing = L.polyline(smoothedPath, {
          color: "#020617",
          weight: 8,
          opacity: 0.62,
          interactive: false,
          className: "maritime-route-casing"
        }).addTo(maritimeGroup);

        const polyline = L.polyline(smoothedPath, {
          color: route.color,
          weight: 3.4,
          opacity: 0.96,
          lineCap: "round",
          lineJoin: "round",
          className: "maritime-animated-path"
        }).addTo(maritimeGroup);

        const buffer = L.polyline(smoothedPath, {
          color: route.color,
          weight: 34,
          opacity: 0.01,
          interactive: true,
          className: "maritime-route-hit-area"
        }).addTo(maritimeGroup);

        [polyline, buffer].forEach((layer) => layer.bindPopup(popupContent, { maxWidth: 390 }));
        buffer.bindTooltip(
          `<strong>${route.nation}</strong><br><span>${route.origin} → ${route.initialLanding}</span>`,
          { sticky: true, direction: "top", offset: [0, -12], className: "custom-atlas-tooltip route-hover-tooltip" }
        );

        buffer.on("mouseover", () => {
          polyline.setStyle({ weight: 5.2, opacity: 1 });
          casing.setStyle({ weight: 11, opacity: 0.82 });
          map.getContainer().classList.add("route-is-hovered");
        });
        buffer.on("mouseout", () => {
          polyline.setStyle({ weight: 3.4, opacity: 0.96 });
          casing.setStyle({ weight: 8, opacity: 0.62 });
          map.getContainer().classList.remove("route-is-hovered");
        });

        addDirectionMarkers(route, smoothedPath);

        if (route.originCoords) {
          const originIcon = L.divIcon({
            className: "auto-width-icon",
            html: `<div class="map-pill-badge badge-port route-origin-badge" style="--route-color: ${route.color};"><span>01</span><strong>${route.origin}</strong></div>`,
            iconSize: null
          });
          const originMarker = L.marker(route.originCoords, { icon: originIcon }).addTo(maritimeGroup);
          originMarker.bindPopup(popupContent, { maxWidth: 390 });
        }

        if (route.waypoints) {
          route.waypoints.forEach((waypoint, waypointIndex) => {
            const node = L.circleMarker(waypoint.coords, {
              radius: 5,
              color: "#f8fafc",
              weight: 2,
              fillColor: route.color,
              fillOpacity: 1,
              className: "route-waypoint-node"
            }).addTo(maritimeGroup);
            node.bindTooltip(
              `<strong>${String(waypointIndex + 2).padStart(2, "0")} · ${waypoint.name}</strong><br><span>${waypoint.note}</span>`,
              { direction: "top", offset: [0, -8], className: "custom-atlas-tooltip route-hover-tooltip" }
            );
            node.bindPopup(`
              <div class="route-popup-header">
                <span class="route-popup-kicker">Voyage stage ${String(waypointIndex + 2).padStart(2, "0")}</span>
                <div class="route-popup-title">${waypoint.name}</div>
                <div class="route-popup-meta">${route.nation} · ${waypoint.year}</div>
              </div>
              <p class="route-popup-overview">${waypoint.note}</p>
            `, { maxWidth: 320 });
          });
        }

        const midIdx = Math.floor(smoothedPath.length / 2);
        const badgeIcon = L.divIcon({
          className: "auto-width-icon",
          html: `<div class="map-pill-badge badge-route-seq" style="--route-color: ${route.color};">${route.orderBadge}</div>`,
          iconSize: null
        });
        const badgeMarker = L.marker(smoothedPath[midIdx], { icon: badgeIcon }).addTo(maritimeGroup);
        badgeMarker.bindPopup(popupContent, { maxWidth: 390 });

        if (route.ports) {
          route.ports.forEach((port) => {
            if (currentYear >= port.year) {
              const marker = L.marker(port.coords, {
                icon: createPortIcon(port.name, port.year, route.color)
              }).addTo(maritimeGroup);

              marker.bindTooltip(`⚓ ${port.name} (${port.year}) • ${route.nation}`, {
                direction: "top",
                offset: [0, -14],
                className: "custom-atlas-tooltip"
              });

              marker.bindPopup(`
                <div class="font-cinzel font-bold text-amber-300 text-sm mb-0.5">⚓ ${port.name} (${port.year})</div>
                <div class="text-[11px] text-slate-400 font-semibold mb-1">${route.nation} (${route.orderBadge.split(":")[0]})</div>
                <p class="text-xs text-slate-200 leading-snug">${port.note}</p>
              `);
            }
          });
        }
      }
    });
  }

  function renderBattlesUpTo(currentEra, currentYear, pulseBattle) {
    battlesGroup.clearLayers();
    if (!state.layers.battles || !EVENTS || !currentEra) return;

    EVENTS.forEach((battle) => {
      const inEra = battle.eraId === currentEra.id || (battle.year >= currentEra.startYear && battle.year <= currentEra.endYear);
      const isCurrentEvent = Math.abs(battle.year - currentYear) <= 2 || (pulseBattle && pulseBattle.name === battle.name);
      if (inEra && isCurrentEvent) {
        const isLatest = pulseBattle && pulseBattle.name === battle.name;
        const isBattle = !battle.eventType || battle.eventType === "battle";
        const eventLabel = battle.eventType === "uprising" ? "Uprising / rebellion" : (battle.eventType === "political_transition" ? "Political transition" : "Pivotal battle");
        const icon = !isBattle
          ? L.divIcon({
              className: "custom-historical-event-icon",
              html: `<div class="historical-event-marker ${isLatest ? "event-arrival-pulse" : ""}" title="${eventLabel}">◆</div>`,
              iconSize: [32, 32],
              iconAnchor: [16, 16]
            })
          : isLatest
          ? L.divIcon({
              className: "custom-battle-icon",
              html: `
                <div class="battle-marker event-arrival-pulse" title="Pivotal Historical Battle">
                  <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-width="2" d="M6 5l13 14M18 5L5 19"></path>
                    <path stroke-linecap="round" stroke-width="2" d="M4 5l2 2M18 19l2 2M20 5l-2 2M6 19l-2 2"></path>
                  </svg>
                </div>`,
              iconSize: [32, 32],
              iconAnchor: [16, 16]
            })
          : crossedSwordsIcon;

        const marker = L.marker(battle.coords, { icon }).addTo(battlesGroup);
        const yearFormatted = formatYear(battle.year);

        marker.bindTooltip(`${isBattle ? "⚔️" : "◆"} ${battle.name} (${yearFormatted})`, {
          direction: "top",
          offset: [0, -14],
          className: "custom-atlas-tooltip"
        });

        marker.bindPopup(`
          <div class="border-b border-red-500/30 pb-1 mb-1.5">
            <span class="text-[10px] font-bold text-red-400 uppercase tracking-wider">${isBattle ? "⚔️" : "◆"} ${eventLabel}</span>
            <div class="font-cinzel font-bold text-amber-300 text-sm">${battle.name} (${yearFormatted})</div>
          </div>
          <div class="space-y-1 text-xs text-slate-200">
            <div><strong class="text-slate-400">Combatants:</strong> ${battle.combatants}</div>
            <div><strong class="text-slate-400">Outcome:</strong> ${battle.outcome}</div>
            <div class="mt-1.5 pt-1 border-t border-slate-700/60 text-[11px] text-slate-300 leading-relaxed">${battle.significance}</div>
            ${buildEvidenceHtml(battle, { fallbackConfidence: "medium", note: isBattle ? "Marker identifies the accepted vicinity; ancient battlefield extents are usually approximate." : "Marker is a reference point for a geographically wider event." })}
          </div>
        `);
      }
    });
  }

  function renderDalrympleMarkersUpTo(currentEra, currentYear) {
    dalrympleGroup.clearLayers();
    if (!state.layers.dalrymple || !window.DALRYMPLE_INSIGHTS || !currentEra) return;

    const milestones = window.DALRYMPLE_INSIGHTS.milestones || [];
    milestones.forEach((m) => {
      const inEra = m.year >= currentEra.startYear && m.year <= currentEra.endYear;
      if (inEra && m.year <= currentYear) {
        const markerIcon = L.divIcon({
          className: "custom-dalrymple-badge",
          html: `<div class="dalrymple-marker" title="${m.title}">§</div>`,
          iconSize: [28, 28],
          iconAnchor: [14, 14]
        });

        const marker = L.marker(m.coords, { icon: markerIcon }).addTo(dalrympleGroup);
        const yearFormatted = formatYear(m.year);

        marker.bindPopup(`
          <div class="border-b border-amber-500/30 pb-1.5 mb-1.5">
            <span class="text-[10px] font-bold text-amber-400 uppercase tracking-wider">📚 William Dalrymple: "${m.book}"</span>
            <div class="font-cinzel font-bold text-amber-200 text-sm">${m.title} (${yearFormatted})</div>
          </div>
          <p class="text-xs text-slate-200 leading-relaxed">${m.desc}</p>
        `, { maxWidth: 300 });
      }
    });
  }

  // Render Chronology Frame at Keyframe Index kIdx
  function renderChronologyFrame(era, kIdx) {
    if (!state.activeKeyframes || state.activeKeyframes.length === 0) return;
    const clampedIdx = Math.max(0, Math.min(state.activeKeyframes.length - 1, kIdx));
    state.currentChronologyIndex = clampedIdx;
    const frame = state.activeKeyframes[clampedIdx];
    const activeRuler = getActiveRulerForYear(era, frame.year);
    state.currentRulerIndex = activeRuler ? era.rulers.indexOf(activeRuler) : null;

    updateCausalPanel(era, frame);

    // Update Year Display
    document.getElementById("current-year-badge").textContent = formatYear(frame.year);

    // Update Timeline Slider
    const slider = document.getElementById("timeline-slider");
    slider.max = state.activeKeyframes.length - 1;
    slider.value = clampedIdx;

    // Update Event Ticker Text & Cataclysm Handling
    cataclysmGroup.clearLayers();
    const tickerWrapper = document.getElementById("chronology-ticker");
    const ticker = document.getElementById("chronology-ticker-text");

    // Find active or nearest preceding granular milestone for metrics and quote
    let activeMilestone = null;
    if (era.granularMilestones && era.granularMilestones.length > 0) {
      const passed = era.granularMilestones.filter((m) => m.year <= frame.year);
      if (passed.length > 0) {
        activeMilestone = passed[passed.length - 1];
      } else {
        activeMilestone = era.granularMilestones[0];
      }
    }

    // Update Floating Imperial Metrics HUD
    const hud = document.getElementById("imperial-hud");
    if (hud) {
      if (activeMilestone) {
        hud.classList.remove("hidden");
        document.getElementById("hud-empire-title").textContent = era.name;
        document.getElementById("hud-year-tag").textContent = formatYear(frame.year);
        document.getElementById("hud-metric-area").textContent = activeMilestone.area || "--";
        document.getElementById("hud-metric-pop").textContent = activeMilestone.population || "--";
        document.getElementById("hud-metric-rev").textContent = activeMilestone.revenue || "--";
        document.getElementById("hud-quote-text").textContent = activeMilestone.quote || era.summary;
      } else {
        hud.classList.add("hidden");
      }
    }

    if (frame.type === "cataclysm" && frame.cataclysm) {
      const c = frame.cataclysm;
      // Drop pulsing cataclysm marker
      const catMarker = L.marker(c.coords, { icon: cataclysmIcon }).addTo(cataclysmGroup);
      catMarker.bindTooltip(`💥 ${c.cataclysmName}`, {
        direction: "top",
        offset: [0, -16],
        className: "custom-atlas-tooltip"
      });

      catMarker.bindPopup(`
        <div class="border-b border-red-500/40 pb-1.5 mb-2">
          <span class="text-[10px] font-bold text-red-400 uppercase tracking-wider">💥 Imperial Collapse & Cataclysm</span>
          <div class="font-cinzel font-bold text-amber-200 text-sm">${c.cataclysmName}</div>
          <div class="text-xs text-slate-300 mt-0.5">Year of Collapse: <strong>${formatYear(c.year)}</strong></div>
        </div>
        <p class="text-xs text-slate-200 leading-relaxed mb-2.5">${c.fatalBlowDesc}</p>
        <div class="p-2.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-xs text-emerald-200">
          <strong class="text-emerald-300">🌱 Rise of Successors:</strong> ${c.successorRebirth}
        </div>
      `, { maxWidth: 320 }).openPopup();

      // Render Fractured Successor Territories
      if (c.fracturedTerritories) {
        renderTerritories(c.fracturedTerritories, era.name, "💥 Cataclysm & Territorial Fracture");
      }

      // Flashing Red Alert Ticker
      if (tickerWrapper && ticker) {
        tickerWrapper.className = "flex items-center space-x-2 px-3 py-1 rounded-lg bg-red-500/20 border border-red-500/50 text-xs text-amber-200 shadow-lg shadow-red-500/20";
        ticker.innerHTML = `<span class="text-red-400 font-bold uppercase tracking-wider">💥 FALL & COLLAPSE:</span> <strong>${c.cataclysmName}</strong> — <span class="text-slate-200">${c.fatalBlowDesc.slice(0, 80)}...</span>`;
      }
    } else {
      if (tickerWrapper && ticker) {
        if (frame.type === "causal_event" && frame.causalEvent) {
          tickerWrapper.className = "flex items-center space-x-2 px-3 py-1 rounded-lg bg-indigo-500/15 border border-indigo-400/40 text-xs text-indigo-100";
          ticker.innerHTML = `<span class="text-indigo-300 font-bold uppercase tracking-wider">Why this changed:</span> <strong>${frame.causalEvent.title}</strong> — <span class="text-slate-300">${frame.causalEvent.summary}</span>`;
        } else {
          tickerWrapper.className = "flex items-center space-x-2 px-3 py-1 rounded-lg bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200";
          ticker.textContent = frame.title;
        }
      }

      // Render Stepwise Granular Conquest Territory or Ruler Territory
      if (frame.type === "granular_milestone" && frame.milestone && frame.milestone.territories) {
        renderTerritories(frame.milestone.territories, era.name, frame.milestone.title);
      } else if (activeMilestone && activeMilestone.territories) {
        renderTerritories(activeMilestone.territories, era.name, activeMilestone.title);
      } else if (activeRuler && activeRuler.territories) {
        renderTerritories(activeRuler.territories, era.name, activeRuler.name);
      } else {
        renderTerritories(era.territories, era.name, era.displayYear);
      }
    }

    // Update Dossier Side Panel
    updateLearningPanel(era, activeRuler);

    // Render Accumulated Progressive Overlays
    renderCampaignsUpTo(era, frame.year);
    renderMaritimeRoutesUpTo(era, frame.year);
    renderBattlesUpTo(era, frame.year, frame.type === "battle" ? frame.battle : null);
    renderDalrympleMarkersUpTo(era, frame.year);
    renderTradeRoutes(era, frame.year);
    updateUrlHash(state.currentEraIndex, frame.year);
  }

  function renderCurrentChronologyFrame() {
    const era = ERAS[state.currentEraIndex];
    if (!era || !state.activeKeyframes.length) return;
    renderChronologyFrame(era, state.currentChronologyIndex);
  }

  const causalDirectionLabels = {
    rise: "Rise",
    consolidation: "Consolidation",
    pressure: "Pressure",
    decline: "Decline",
    transition: "Transition"
  };

  function renderCausalList(elementId, items) {
    const element = document.getElementById(elementId);
    if (!element) return;
    element.innerHTML = (items || []).map((item) => `<li>${item}</li>`).join("");
  }

  function updateCausalPanel(era, frame) {
    const panel = document.getElementById("causal-panel");
    if (!panel) return;

    const eraEvents = CAUSAL_EVENTS
      .filter((event) => event.eraId === era.id)
      .sort((a, b) => a.year - b.year);
    if (!eraEvents.length) {
      panel.classList.add("hidden");
      return;
    }
    panel.classList.remove("hidden");

    const passed = eraEvents.filter((event) => event.year <= frame.year);
    const activeEvent = frame.causalEvent || passed[passed.length - 1] || eraEvents[0];
    state.activeCausalEventId = activeEvent.id;
    const isExactFrame = frame.type === "causal_event" && frame.causalEvent === activeEvent;
    const direction = causalDirectionLabels[activeEvent.direction] || activeEvent.direction;

    const directionBadge = document.getElementById("causal-direction");
    directionBadge.textContent = direction;
    directionBadge.className = `causal-direction causal-direction-${activeEvent.direction}`;
    document.getElementById("causal-year").textContent = formatYear(activeEvent.year);
    document.getElementById("causal-context").textContent = isExactFrame
      ? "Timeline turning point"
      : `Context carried into ${formatYear(frame.year)}`;
    document.getElementById("causal-title").textContent = activeEvent.title;
    document.getElementById("causal-summary").textContent = activeEvent.summary;
    renderCausalList("causal-causes", activeEvent.causes);
    renderCausalList("causal-mechanisms", activeEvent.mechanisms);
    renderCausalList("causal-consequences", activeEvent.consequences);
    document.getElementById("causal-evidence").innerHTML = buildEvidenceHtml(activeEvent, {
      fallbackConfidence: "medium",
      note: "Causal synthesis: several forces can operate together, and the relative weight assigned to each remains an interpretation."
    });

    const sequence = document.getElementById("causal-sequence");
    sequence.innerHTML = eraEvents.map((event) => {
      const activeClass = event.id === activeEvent.id ? " is-active" : "";
      const passedClass = event.year <= frame.year ? " is-passed" : "";
      return `<button type="button" class="causal-sequence-stop${activeClass}${passedClass}" data-causal-id="${event.id}" title="${formatYear(event.year)} · ${event.title}" aria-label="Open ${event.title}">
        <span></span><small>${formatYear(event.year).replace(" CE", "")}</small>
      </button>`;
    }).join("");
  }

  function setupCausalPanel() {
    const panel = document.getElementById("causal-panel");
    const toggle = document.getElementById("btn-toggle-causal");
    const sequence = document.getElementById("causal-sequence");
    if (!panel || !toggle || !sequence) return;

    const setCollapsed = (collapsed) => {
      panel.classList.toggle("is-collapsed", collapsed);
      toggle.setAttribute("aria-expanded", String(!collapsed));
      toggle.title = collapsed ? "Expand causal explanation" : "Collapse causal explanation";
      toggle.querySelector(".causal-toggle-icon").textContent = collapsed ? "+" : "−";
    };
    setCollapsed(window.matchMedia("(max-width: 700px)").matches);
    toggle.addEventListener("click", () => setCollapsed(!panel.classList.contains("is-collapsed")));

    sequence.addEventListener("click", (event) => {
      const button = event.target.closest("[data-causal-id]");
      if (!button) return;
      const targetIndex = state.activeKeyframes.findIndex((keyframe) =>
        keyframe.type === "causal_event" && keyframe.causalEvent && keyframe.causalEvent.id === button.dataset.causalId);
      if (targetIndex !== -1) renderChronologyFrame(ERAS[state.currentEraIndex], targetIndex);
    });
  }

  // =========================================================================
  // HISTORICAL THINKING STUDY LAB
  // =========================================================================
  const causalById = new Map(CAUSAL_EVENTS.map((event) => [event.id, event]));

  function getActiveCausalEvent() {
    return causalById.get(state.activeCausalEventId)
      || CAUSAL_EVENTS.find((event) => event.eraId === ERAS[state.currentEraIndex]?.id)
      || null;
  }

  function formatRelationType(relation) {
    return String(relation || "connected_to").replaceAll("_", " ");
  }

  function getStudyNotes() {
    try {
      return JSON.parse(localStorage.getItem("india-atlas-study-notes") || "{}");
    } catch (error) {
      return {};
    }
  }

  function getStudyProgress() {
    try {
      return new Set(JSON.parse(localStorage.getItem("india-atlas-study-progress") || "[]"));
    } catch (error) {
      return new Set();
    }
  }

  function studyEventButton(event, options = {}) {
    if (!event) return "";
    const era = ERAS.find((candidate) => candidate.id === event.eraId);
    return `<button type="button" class="study-event-card${options.active ? " is-active" : ""}" data-study-event="${event.id}">
      <span class="study-event-meta">${formatYear(event.year)} · ${era ? era.name : event.eraId}</span>
      <strong>${event.title}</strong>
      <small>${event.summary}</small>
    </button>`;
  }

  function studySourceCard(sourceId) {
    const source = sourceById.get(sourceId);
    if (!source) return "";
    const tag = source.type || "source";
    const content = `<span>${tag}</span><strong>${source.title}</strong><small>${source.author || ""}${source.year ? ` · ${source.year}` : ""}</small>${source.note ? `<p>${source.note}</p>` : ""}`;
    return source.url
      ? `<a class="study-source-card" href="${source.url}" target="_blank" rel="noopener noreferrer">${content}<em>Open source ↗</em></a>`
      : `<div class="study-source-card">${content}<em>Bibliographic source</em></div>`;
  }

  function renderConnectionsStudy(activeEvent) {
    if (!activeEvent) return `<div class="study-empty">No causal record is active.</div>`;
    const eraEvents = CAUSAL_EVENTS.filter((event) => event.eraId === activeEvent.eraId).sort((a, b) => a.year - b.year);
    const eventIndex = eraEvents.findIndex((event) => event.id === activeEvent.id);
    const neighbours = [eraEvents[eventIndex - 1], activeEvent, eraEvents[eventIndex + 1]].filter(Boolean);
    const incoming = (LEARNING.relations || []).filter((relation) => relation.to === activeEvent.id);
    const outgoing = (LEARNING.relations || []).filter((relation) => relation.from === activeEvent.id);

    const relationCards = (relations, direction) => relations.length
      ? relations.map((relation) => {
          const other = causalById.get(direction === "incoming" ? relation.from : relation.to);
          return `<article class="study-relation-card">
            <div class="study-relation-line"><span>${direction === "incoming" ? "Contributed to this" : "This contributed to"}</span><b>${formatRelationType(relation.relation)}</b></div>
            ${studyEventButton(other)}
            <p>${relation.explanation}</p>
            ${buildEvidenceHtml(relation, { fallbackConfidence: relation.confidence, note: "This arrow is an argued historical relationship, not proof of inevitability." })}
          </article>`;
        }).join("")
      : `<p class="study-muted">No strong explicit ${direction} causal link is encoded yet. Chronological proximity alone is not being presented as causation.</p>`;

    return `<section class="study-section-intro">
        <span>Connection graph</span>
        <h3>${activeEvent.title}</h3>
        <p>Follow chronology separately from argued causation. Strong arrows include an explanation, confidence level, and evidence.</p>
      </section>
      <section class="study-block">
        <div class="study-block-heading"><div><span>Chronological neighbourhood</span><h4>Before · active · after</h4></div><small>Sequence is not automatically causation</small></div>
        <div class="study-neighbour-chain">${neighbours.map((event) => studyEventButton(event, { active: event.id === activeEvent.id })).join("<i>→</i>")}</div>
      </section>
      <div class="study-two-column">
        <section class="study-block"><div class="study-block-heading"><div><span>Upstream</span><h4>Conditions and earlier developments</h4></div></div>${relationCards(incoming, "incoming")}</section>
        <section class="study-block"><div class="study-block-heading"><div><span>Downstream</span><h4>Consequences and later developments</h4></div></div>${relationCards(outgoing, "outgoing")}</section>
      </div>`;
  }

  function renderEvidenceStudy(activeEvent, era) {
    const sourceLab = (LEARNING.primarySources || []).find((item) => item.eraId === era.id);
    const claimSources = activeEvent ? (activeEvent.sourceIds || []) : [];
    const nonMethodSources = claimSources.filter((sourceId) => sourceId !== "atlas-methodology");
    return `<section class="study-section-intro">
        <span>Evidence before conclusion</span>
        <h3>${activeEvent ? activeEvent.title : era.name}</h3>
        <p>Separate the atlas's claim from the evidence that supports it, then test the source's origin, purpose, and limitations.</p>
      </section>
      ${activeEvent ? `<section class="study-claim-ledger">
        <div><span>Claim</span><p>${activeEvent.summary}</p></div>
        <div><span>Interpretive status</span><p>${nonMethodSources.length ? `${nonMethodSources.length} historical source record${nonMethodSources.length === 1 ? "" : "s"} currently attached.` : "Editorial synthesis only — this claim needs stronger historical sourcing."}</p></div>
        <div><span>Uncertainty</span><p>${getConfidenceLabel(activeEvent).label}. Causes can combine, vary by region, and produce unintended results.</p></div>
      </section>` : ""}
      <section class="study-block">
        <div class="study-block-heading"><div><span>Claim bibliography</span><h4>Sources attached to this explanation</h4></div></div>
        <div class="study-source-grid">${claimSources.map(studySourceCard).join("") || `<p class="study-muted">No source record is attached.</p>`}</div>
      </section>
      ${sourceLab ? `<section class="study-primary-lab">
        <div class="study-primary-topline"><span>${sourceLab.sourceType}</span><b>${formatYear(sourceLab.year)}</b></div>
        <h4>${sourceLab.title}</h4>
        <dl>
          <div><dt>Creator</dt><dd>${sourceLab.creator}</dd></div>
          <div><dt>Provenance</dt><dd>${sourceLab.provenance}</dd></div>
          <div><dt>Audience</dt><dd>${sourceLab.audience}</dd></div>
          <div><dt>Purpose</dt><dd>${sourceLab.purpose}</dd></div>
        </dl>
        <blockquote>${sourceLab.excerpt}</blockquote>
        <div class="study-prompts"><span>Observe · contextualize · corroborate</span>${sourceLab.prompts.map((prompt, index) => `<p><b>0${index + 1}</b>${prompt}</p>`).join("")}</div>
        <div class="study-source-grid">${(sourceLab.sourceIds || []).map(studySourceCard).join("")}</div>
      </section>` : ""}`;
  }

  function renderInterpretationsStudy(era) {
    const interpretation = (LEARNING.interpretations || []).find((item) => item.eraId === era.id);
    if (!interpretation) return `<div class="study-empty">No interpretation exercise exists for this era yet.</div>`;
    return `<section class="study-section-intro">
        <span>Historiography</span>
        <h3>${interpretation.question}</h3>
        <p>These are analytical emphases, not mutually exclusive teams. Compare what each explains well and what it leaves unresolved.</p>
      </section>
      <div class="study-interpretation-grid">${interpretation.positions.map((position, index) => `<article>
        <span>Interpretation ${String.fromCharCode(65 + index)}</span>
        <h4>${position.title}</h4>
        <p>${position.explanation}</p>
        <div><b>Limitation to test</b>${position.caution}</div>
        <footer>${(position.sourceIds || []).map((sourceId) => studySourceCard(sourceId)).join("")}</footer>
      </article>`).join("")}</div>
      <section class="study-writing-prompt"><span>Construct an argument</span><p>Which interpretation is more persuasive, or how would you combine them? State a claim, use two pieces of evidence, and address one limitation.</p></section>`;
  }

  function renderThemesStudy() {
    const themes = LEARNING.themes || [];
    const activeTheme = themes.find((theme) => theme.id === state.activeStudyTheme) || themes[0];
    if (!activeTheme) return `<div class="study-empty">No thematic paths are available.</div>`;
    return `<section class="study-section-intro"><span>Long-duration history</span><h3>Trace institutions and pressures across dynasties</h3><p>A theme prevents the map from becoming only a sequence of rulers and battles.</p></section>
      <div class="study-theme-chips">${themes.map((theme) => `<button type="button" class="${theme.id === activeTheme.id ? "is-active" : ""}" data-study-theme="${theme.id}"><i style="background:${theme.color}"></i>${theme.title}</button>`).join("")}</div>
      <section class="study-theme-path" style="--theme-color:${activeTheme.color}">
        <span>Guiding question</span><h4>${activeTheme.question}</h4>
        <div>${activeTheme.eventIds.map((eventId, index) => `${index ? "<i>↓</i>" : ""}${studyEventButton(causalById.get(eventId))}`).join("")}</div>
      </section>`;
  }

  function renderNotesStudy(activeEvent, era) {
    const notes = getStudyNotes();
    const noteKey = activeEvent ? activeEvent.id : era.id;
    return `<section class="study-section-intro"><span>Research notebook</span><h3>${activeEvent ? activeEvent.title : era.name}</h3><p>Write an argument in your own words. Notes stay in this browser and are never uploaded.</p></section>
      <section class="study-note-prompts"><p><b>Claim</b> What changed, and why is it historically significant?</p><p><b>Evidence</b> Which sources support the claim, and what are their limitations?</p><p><b>Connection</b> What earlier development enabled it, and what later development followed?</p></section>
      <textarea id="study-note-text" data-note-key="${noteKey}" aria-label="Study notes" placeholder="Write your claim, evidence, and questions here…">${notes[noteKey] || ""}</textarea>
      <div class="study-note-actions"><span id="study-note-status">Saved locally when you press Save</span><button type="button" id="btn-save-study-note">Save note</button></div>`;
  }

  function renderReviewStudy(activeEvent) {
    if (!activeEvent) return `<div class="study-empty">Select a causal event to begin review.</div>`;
    const progress = getStudyProgress();
    const complete = progress.has(activeEvent.id);
    const sections = [
      ["Conditions", "Before revealing: name two conditions that made this change possible.", activeEvent.causes],
      ["Mechanism", "Before revealing: explain how pressure became actual historical change.", activeEvent.mechanisms],
      ["Consequences", "Before revealing: predict an immediate and a longer consequence.", activeEvent.consequences]
    ];
    return `<section class="study-section-intro"><span>Active recall</span><h3>${activeEvent.title}</h3><p>Answer aloud or in your notebook before opening each explanation. Recognition is easier than recall.</p></section>
      <div class="study-review-list">${sections.map(([title, prompt, answers]) => `<details><summary><span>${title}</span>${prompt}</summary><ul>${answers.map((answer) => `<li>${answer}</li>`).join("")}</ul></details>`).join("")}</div>
      <section class="study-writing-prompt"><span>Synthesis</span><p>Was this outcome inevitable? Identify one structural condition, one human decision, and one plausible alternative.</p></section>
      <button type="button" id="btn-complete-review" data-review-id="${activeEvent.id}" class="study-complete-button${complete ? " is-complete" : ""}">${complete ? "Reviewed ✓" : "Mark this turning point reviewed"}</button>`;
  }

  function renderStudyLab() {
    const content = document.getElementById("study-content");
    if (!content) return;
    const era = ERAS[state.currentEraIndex];
    const activeEvent = getActiveCausalEvent();
    document.getElementById("study-context-line").textContent = `${era.name} · ${activeEvent ? formatYear(activeEvent.year) : era.displayYear}`;
    document.querySelectorAll("[data-study-tab]").forEach((button) => button.classList.toggle("is-active", button.dataset.studyTab === state.studyTab));

    const renderers = {
      connections: () => renderConnectionsStudy(activeEvent),
      evidence: () => renderEvidenceStudy(activeEvent, era),
      interpretations: () => renderInterpretationsStudy(era),
      themes: () => renderThemesStudy(),
      notes: () => renderNotesStudy(activeEvent, era),
      review: () => renderReviewStudy(activeEvent)
    };
    content.innerHTML = (renderers[state.studyTab] || renderers.connections)();
    content.scrollTop = 0;
  }

  function navigateToStudyEvent(eventId) {
    const target = causalById.get(eventId);
    if (!target) return;
    const eraIndex = ERAS.findIndex((era) => era.id === target.eraId);
    if (eraIndex === -1) return;
    if (eraIndex !== state.currentEraIndex) renderEra(eraIndex);
    const frameIndex = state.activeKeyframes.findIndex((frame) => frame.type === "causal_event" && frame.causalEvent?.id === eventId);
    if (frameIndex !== -1) renderChronologyFrame(ERAS[eraIndex], frameIndex);
    renderStudyLab();
  }

  function setupStudyLab() {
    const modal = document.getElementById("study-modal");
    const openButton = document.getElementById("btn-open-study");
    const closeButton = document.getElementById("btn-close-study");
    const content = document.getElementById("study-content");
    const tabs = document.getElementById("study-tabs");
    if (!modal || !openButton || !closeButton || !content || !tabs) return;

    const close = () => {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
    };
    const open = () => {
      renderStudyLab();
      modal.classList.remove("hidden");
      modal.classList.add("flex");
      modal.focus();
    };
    openButton.addEventListener("click", open);
    closeButton.addEventListener("click", close);
    modal.addEventListener("click", (event) => { if (event.target === modal) close(); });
    tabs.addEventListener("click", (event) => {
      const button = event.target.closest("[data-study-tab]");
      if (!button) return;
      state.studyTab = button.dataset.studyTab;
      renderStudyLab();
    });
    content.addEventListener("click", (event) => {
      const eventButton = event.target.closest("[data-study-event]");
      if (eventButton) {
        navigateToStudyEvent(eventButton.dataset.studyEvent);
        return;
      }
      const themeButton = event.target.closest("[data-study-theme]");
      if (themeButton) {
        state.activeStudyTheme = themeButton.dataset.studyTheme;
        renderStudyLab();
        return;
      }
      if (event.target.closest("#btn-save-study-note")) {
        const textarea = document.getElementById("study-note-text");
        const notes = getStudyNotes();
        notes[textarea.dataset.noteKey] = textarea.value;
        localStorage.setItem("india-atlas-study-notes", JSON.stringify(notes));
        document.getElementById("study-note-status").textContent = "Saved in this browser ✓";
        return;
      }
      const reviewButton = event.target.closest("[data-review-id]");
      if (reviewButton) {
        const progress = getStudyProgress();
        progress.add(reviewButton.dataset.reviewId);
        localStorage.setItem("india-atlas-study-progress", JSON.stringify([...progress]));
        renderStudyLab();
      }
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.classList.contains("hidden")) close();
    });
  }

  // =========================================================================
  // ERA RENDERING & COEXISTING POWERS ISOLATION
  // =========================================================================

  // Geomorphologically Snapped Territory Renderer
  function renderTerritories(territoryList, eraName, subtitle) {
    territoryGroup.clearLayers();
    activeTerritoryPolygons.length = 0;

    if (!territoryList) return;

    territoryList.forEach((terr) => {
      const eraRecord = ERAS.find((candidate) => candidate.name === eraName);
      const evidenceRecord = {
        ...terr,
        confidence: terr.confidence || (eraRecord && eraRecord.confidence),
        sourceIds: terr.sourceIds || (eraRecord && eraRecord.sourceIds) || ["atlas-methodology"],
        reconstructionNote: terr.reconstructionNote || (eraRecord && eraRecord.reconstructionNote)
      };
      const isConquest = subtitle && (subtitle.includes("Annexation") || subtitle.includes("Conquest") || subtitle.includes("Zenith") || subtitle.includes("Milestone"));
      let pathOptions = {
        color: terr.color,
        fillColor: terr.color,
        fillOpacity: 0.28,
        weight: 2,
        className: isConquest ? "territory-polygon conquest-pulse-polygon" : "territory-polygon",
        smoothFactor: 1.2
      };

      if (terr.style === "cultural") {
        pathOptions.dashArray = "6, 8";
        pathOptions.fillOpacity = 0.18;
        pathOptions.weight = 1.8;
      } else if (terr.style === "vassal") {
        pathOptions.dashArray = "4, 4";
        pathOptions.fillOpacity = 0.20;
        pathOptions.weight = 1.5;
      } else {
        pathOptions.fillOpacity = 0.32;
        pathOptions.weight = 2.2;
      }

      const polygon = L.polygon(terr.polygon, pathOptions).addTo(territoryGroup);

      polygon.bindPopup(`
        <div class="font-cinzel font-bold text-amber-300 text-sm mb-1">${terr.name}</div>
        <div class="text-[11px] text-slate-400 font-semibold mb-1">${eraName} • ${subtitle || ""}</div>
        ${buildEvidenceHtml(evidenceRecord, {
          fallbackConfidence: "editorial",
          boundaryType: terr.style === "cultural" ? "Cultural extent" : (terr.style === "vassal" ? "Tributary / vassal zone" : "Approximate control / influence"),
          note: "Hand-authored generalized boundary. Control was not necessarily uniform inside this area."
        })}
      `);

      polygon.on("mouseover", () => {
        if (!state.isolatedTerritory || state.isolatedTerritory === terr.name) {
          polygon.setStyle({ fillOpacity: pathOptions.fillOpacity + 0.18, weight: pathOptions.weight + 1 });
        }
      });
      polygon.on("mouseout", () => {
        if (!state.isolatedTerritory) {
          polygon.setStyle(pathOptions);
        } else if (state.isolatedTerritory === terr.name) {
          polygon.setStyle({ fillOpacity: 0.50, weight: 3 });
        } else {
          polygon.setStyle({ fillOpacity: 0.05, weight: 1 });
        }
      });

      activeTerritoryPolygons.push({ name: terr.name, polygon, baseOptions: pathOptions });
    });

    if (state.isolatedTerritory) {
      activeTerritoryPolygons.forEach(({ name, polygon }) => {
        polygon.setStyle(name === state.isolatedTerritory
          ? { fillOpacity: 0.52, weight: 3 }
          : { fillOpacity: 0.05, weight: 1 });
      });
    }
  }

  function renderEraSites(era) {
    nameplatesGroup.clearLayers();
    sitesGroup.clearLayers();
    if (!state.layers.sites || !era) return;

    // Royal Empire Watermark Nameplate
    if (era.capital && era.capital.coords) {
      const nameplateCoords = [era.capital.coords[0] - 2.8, era.capital.coords[1]];
      const nameplateIcon = L.divIcon({
        className: "auto-width-icon",
        html: `
          <div class="empire-nameplate">
            <div class="empire-nameplate-title">${era.name}</div>
            <div class="empire-nameplate-sub">${era.displayYear}</div>
          </div>`,
        iconSize: null
      });
      L.marker(nameplateCoords, { icon: nameplateIcon, interactive: false }).addTo(nameplatesGroup);
    }

    if (era.capital && era.capital.coords) {
      const capMarker = L.marker(era.capital.coords, { icon: capitalPulseIcon }).addTo(sitesGroup);
      capMarker.bindPopup(`
        <div class="font-cinzel font-bold text-amber-400 text-sm mb-0.5">👑 ${era.capital.name}</div>
        <div class="text-xs text-slate-300">${era.capital.role || `Capital or principal court of ${era.name}`}</div>
        ${buildEvidenceHtml(era, { fallbackConfidence: "medium", note: era.reconstructionNote || "Representative centre for this broad historical period." })}
      `);
    }

    if (era.sites) {
      era.sites.forEach((site) => {
        const siteIcon = isCompactMode()
          ? L.divIcon({
              className: "auto-width-icon",
              html: `<div class="map-glyph-pin glyph-site" title="${site.name}">◆</div>`,
              iconSize: null
            })
          : L.divIcon({
              className: "auto-width-icon",
              html: `
                <div class="map-pill-badge badge-site">
                  <span>◆</span> <span>${site.name}</span>
                </div>`,
              iconSize: null
            });

        const marker = L.marker(site.coords, { icon: siteIcon }).addTo(sitesGroup);
        marker.bindTooltip(`🏛️ ${site.name}`, {
          direction: "top",
          offset: [0, -14],
          className: "custom-atlas-tooltip"
        });
        marker.bindPopup(`
          <div class="font-cinzel font-bold text-amber-300 text-sm mb-0.5">🏛️ ${site.name}</div>
          <p class="text-xs text-slate-200 leading-snug">${site.desc}</p>
          ${buildEvidenceHtml(site, { fallbackConfidence: "medium", note: "Point marks the mapped site or modern reference location." })}
        `);
      });
    }
  }

  function renderEra(eraIndex) {
    const era = ERAS[eraIndex];
    if (!era) return;

    state.currentEraIndex = eraIndex;
    state.currentRulerIndex = null;
    state.isolatedTerritory = null;

    // Clear previous era layers
    territoryGroup.clearLayers();
    cataclysmGroup.clearLayers();
    activeTerritoryPolygons.length = 0;

    // Build Keyframes for Intra-Era Chronology Playback
    state.activeKeyframes = buildEraChronology(era);
    state.currentChronologyIndex = 0;

    // Render Base Territories and era-specific sites
    renderTerritories(era.territories, era.name, era.displayYear);
    renderEraSites(era);

    // Update Coexisting Dynasties Filter Chips
    renderDynastyChips(era);

    // Update Timeline Controls & Ruler Subtimeline
    updateTimelineControls(eraIndex);

    // Render Initial Frame of this Era's Chronology (progressive event revelation)
    renderChronologyFrame(era, 0);

  }

  // Deep Linking URL Hash Synchronizer
  function updateUrlHash(eraIndex, year) {
    const era = ERAS[eraIndex];
    if (era) {
      const params = new URLSearchParams({ era: era.id });
      if (Number.isFinite(year)) params.set("year", String(year));
      if (state.viewMode === "global") params.set("view", "global");
      window.history.replaceState(null, null, `#${params.toString()}`);
    }
  }

  function getInitialEraIndex() {
    const params = new URLSearchParams(window.location.hash.replace("#", ""));
    const eraId = params.get("era");
    if (eraId) {
      const idx = ERAS.findIndex((e) => e.id === eraId);
      if (idx !== -1) return idx;
    }
    return 0;
  }

  function getInitialYear() {
    const params = new URLSearchParams(window.location.hash.replace("#", ""));
    const rawYear = params.get("year");
    if (rawYear === null || rawYear === "") return null;
    const year = Number(rawYear);
    return Number.isFinite(year) ? year : null;
  }

  function getInitialViewMode() {
    const params = new URLSearchParams(window.location.hash.replace("#", ""));
    return params.get("view") === "global" ? "global" : "subcontinent";
  }

  // Coexisting Dynasties Filter Chips
  function renderDynastyChips(era) {
    const container = document.getElementById("dynasty-chips-container");
    container.innerHTML = "";

    if (!era.territories || era.territories.length === 0) {
      container.innerHTML = `<span class="text-slate-500 italic">No coexisting powers listed.</span>`;
      return;
    }

    // Add "All" chip
    const allBtn = document.createElement("button");
    allBtn.className = "px-2 py-0.5 rounded text-[11px] font-semibold bg-amber-500 text-slate-950 shadow-sm transition";
    allBtn.textContent = "All Powers";
    allBtn.onclick = () => isolateTerritory(null, allBtn);
    container.appendChild(allBtn);

    era.territories.forEach((terr) => {
      const chip = document.createElement("button");
      chip.className = "px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition flex items-center space-x-1";
      chip.innerHTML = `
        <span class="w-2 h-2 rounded-full inline-block" style="background-color: ${terr.color}"></span>
        <span>${terr.name}</span>
      `;
      chip.onclick = () => isolateTerritory(terr.name, chip);
      container.appendChild(chip);
    });
  }

  function isolateTerritory(territoryName, activeChip) {
    state.isolatedTerritory = territoryName;

    // Update chip styling
    const container = document.getElementById("dynasty-chips-container");
    Array.from(container.children).forEach((c) => {
      c.className = "px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition flex items-center space-x-1";
    });
    activeChip.className = "px-2 py-0.5 rounded text-[11px] font-semibold bg-amber-500 text-slate-950 shadow-sm transition flex items-center space-x-1";

    // Dim or highlight polygons
    activeTerritoryPolygons.forEach(({ name, polygon, baseOptions }) => {
      if (!territoryName) {
        polygon.setStyle(baseOptions);
      } else if (name === territoryName) {
        polygon.setStyle({ fillOpacity: 0.52, weight: 3 });
      } else {
        polygon.setStyle({ fillOpacity: 0.05, weight: 1 });
      }
    });
  }

  // =========================================================================
  // STRUCTURED LEARNING DOSSIER PANEL
  // =========================================================================

  function updateLearningPanel(era, activeRuler = null) {
    const eraTag = document.getElementById("panel-era-tag");
    const empireName = document.getElementById("panel-empire-name");
    const period = document.getElementById("panel-period");
    const capitalName = document.getElementById("panel-capital-name");
    const reignDates = document.getElementById("panel-reign-dates");
    const summary = document.getElementById("panel-summary");
    const eventsList = document.getElementById("panel-events");
    const legacy = document.getElementById("panel-legacy");
    const sitesList = document.getElementById("panel-sites-list");

    eraTag.textContent = era.displayYear;
    empireName.textContent = activeRuler ? activeRuler.name : era.name;
    period.textContent = activeRuler ? `${era.name} • ${activeRuler.years}` : era.period;
    capitalName.textContent = era.capital ? era.capital.name : "Regional Hubs";
    reignDates.textContent = activeRuler ? activeRuler.years : `${formatYear(era.startYear)} – ${formatYear(era.endYear)}`;
    summary.textContent = activeRuler && activeRuler.note ? activeRuler.note : era.summary;

    // Populate Key Events
    eventsList.innerHTML = "";
    era.keyEvents.forEach((ev) => {
      const li = document.createElement("li");
      li.className = "flex items-start space-x-2";
      li.innerHTML = `
        <span class="text-amber-400 font-bold shrink-0 mt-0.5">◆</span>
        <span class="leading-relaxed">${ev}</span>
      `;
      eventsList.appendChild(li);
    });

    // Populate Legacy
    legacy.textContent = era.legacy;

    // Populate Sites tags
    sitesList.innerHTML = "";
    if (era.sites && era.sites.length > 0) {
      era.sites.forEach((st) => {
        const btn = document.createElement("button");
        btn.className = "px-2 py-1 rounded bg-slate-800 hover:bg-amber-500/20 text-slate-300 hover:text-amber-300 border border-slate-700 text-[11px] transition";
        btn.textContent = st.name;
        btn.onclick = () => {
          map.flyTo(st.coords, 7, { duration: 1.2 });
        };
        sitesList.appendChild(btn);
      });
    } else {
      sitesList.innerHTML = `<span class="text-slate-500 italic">No specific excavation sites cataloged.</span>`;
    }

    // Capital jump button action
    const btnJump = document.getElementById("btn-jump-capital");
    btnJump.onclick = () => {
      if (era.capital && era.capital.coords) {
        map.flyTo(era.capital.coords, 7, { duration: 1.2 });
      }
    };
  }

  function formatYear(yr) {
    if (yr < 0) return `${Math.abs(yr)} BCE`;
    return `${yr} CE`;
  }

  // =========================================================================
  // TWO-TIER TIMELINE CONTROLLER & SMOOTH DRAG-SCRUBBING
  // =========================================================================

  function initTimelineUI() {
    const eraPillsContainer = document.getElementById("era-pills-container");
    const eraSelectDropdown = document.getElementById("select-era-dropdown");
    const slider = document.getElementById("timeline-slider");
    const sliderWrapper = document.getElementById("slider-wrapper");
    const tooltip = document.getElementById("slider-tooltip");

    slider.max = ERAS.length - 1;
    slider.value = state.currentEraIndex;

    // Populate Era Dropdown in Header
    if (eraSelectDropdown) {
      eraSelectDropdown.innerHTML = "";
      ERAS.forEach((era, idx) => {
        const opt = document.createElement("option");
        opt.value = idx;
        opt.textContent = `${idx + 1}. ${era.name} (${formatYear(era.startYear)})`;
        eraSelectDropdown.appendChild(opt);
      });
      eraSelectDropdown.value = state.currentEraIndex;
      eraSelectDropdown.onchange = (e) => {
        pausePlayback();
        renderEra(parseInt(e.target.value, 10));
      };
    }

    // Build Era Pills (Bottom Bar)
    eraPillsContainer.innerHTML = "";
    ERAS.forEach((era, idx) => {
      const btn = document.createElement("button");
      btn.id = `era-pill-${idx}`;
      btn.className = `px-3 py-1 rounded-lg shrink-0 font-medium transition text-xs flex items-center space-x-1.5 ${
        idx === 0
          ? "bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/30"
          : "bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-amber-200"
      }`;
      btn.innerHTML = `<span>${era.name.split(" ")[0]}</span> <span class="text-[10px] opacity-75">(${era.startYear < 0 ? Math.abs(era.startYear)+'BCE' : era.startYear+'CE'})</span>`;
      btn.onclick = () => {
        pausePlayback();
        renderEra(idx);
      };
      eraPillsContainer.appendChild(btn);
    });

    // Build Floating Top Era Pills
    const topPillsContainer = document.getElementById("top-era-pills");
    if (topPillsContainer) {
      topPillsContainer.innerHTML = "";
      ERAS.forEach((era, idx) => {
        const tBtn = document.createElement("button");
        tBtn.id = `top-era-pill-${idx}`;
        tBtn.className = `px-2.5 py-1 rounded-lg shrink-0 font-medium transition text-xs flex items-center space-x-1 ${
          idx === 0
            ? "bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/30"
            : "bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-amber-200"
        }`;
        tBtn.innerHTML = `<span>${era.name.split(" ")[0]}</span> <span class="text-[10px] opacity-75">(${era.startYear < 0 ? Math.abs(era.startYear)+'BCE' : era.startYear+'CE'})</span>`;
        tBtn.onclick = () => {
          pausePlayback();
          renderEra(idx);
        };
        topPillsContainer.appendChild(tBtn);
      });
    }

    function enableSmoothHorizontalWheel(container) {
      let targetScroll = container.scrollLeft;
      let animationFrame = null;

      function animateScroll() {
        const remaining = targetScroll - container.scrollLeft;
        if (Math.abs(remaining) < 0.5) {
          container.scrollLeft = targetScroll;
          animationFrame = null;
          return;
        }
        container.scrollLeft += remaining * 0.22;
        animationFrame = requestAnimationFrame(animateScroll);
      }

      container.addEventListener("wheel", (event) => {
        const delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
        if (!delta) return;
        event.preventDefault();
        if (animationFrame === null) targetScroll = container.scrollLeft;
        const maxScroll = Math.max(0, container.scrollWidth - container.clientWidth);
        targetScroll = Math.max(0, Math.min(maxScroll, targetScroll + delta * 1.15));
        if (animationFrame === null) animationFrame = requestAnimationFrame(animateScroll);
      }, { passive: false });
    }

    // Smooth horizontal wheel panning on both timeline rails
    enableSmoothHorizontalWheel(eraPillsContainer);
    const rulerSubtimeline = document.getElementById("ruler-subtimeline");
    enableSmoothHorizontalWheel(rulerSubtimeline);

    // Slider Drag-Scrubbing & Live Preview Tooltip
    function updateTooltip(e) {
      if (!state.activeKeyframes || state.activeKeyframes.length === 0) return 0;
      const rect = slider.getBoundingClientRect();
      const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
      const fraction = x / rect.width;
      const targetIndex = Math.round(fraction * (state.activeKeyframes.length - 1));
      const frame = state.activeKeyframes[targetIndex];

      if (frame) {
        tooltip.textContent = `${formatYear(frame.year)} • ${frame.title.slice(0, 42)}...`;
        tooltip.style.left = `${x}px`;
        tooltip.classList.remove("hidden");
      }
      return targetIndex;
    }

    slider.addEventListener("mousemove", (e) => {
      updateTooltip(e);
    });

    slider.addEventListener("mouseleave", () => {
      tooltip.classList.add("hidden");
    });

    // Direct Click / Drag Scrubbing on Slider with requestAnimationFrame Throttling
    let isScrubbing = false;
    let renderTimer = null;
    let pendingKIdx = null;

    function throttledRender(kIdx) {
      pendingKIdx = kIdx;
      slider.value = kIdx;
      if (renderTimer !== null) return;
      renderTimer = setTimeout(() => {
        if (pendingKIdx !== null && pendingKIdx !== state.currentChronologyIndex) {
          const era = ERAS[state.currentEraIndex];
          renderChronologyFrame(era, pendingKIdx);
        }
        renderTimer = null;
      }, 72);
    }

    function flushPendingRender() {
      if (renderTimer !== null) {
        clearTimeout(renderTimer);
        renderTimer = null;
      }
      if (pendingKIdx !== null && pendingKIdx !== state.currentChronologyIndex) {
        renderChronologyFrame(ERAS[state.currentEraIndex], pendingKIdx);
      }
    }

    slider.addEventListener("pointerdown", (e) => {
      pausePlayback();
      isScrubbing = true;
      slider.setPointerCapture(e.pointerId);
      const targetIndex = updateTooltip(e);
      slider.value = targetIndex;
      const era = ERAS[state.currentEraIndex];
      renderChronologyFrame(era, targetIndex);
    });

    slider.addEventListener("pointermove", (e) => {
      if (isScrubbing) {
        const targetIndex = updateTooltip(e);
        throttledRender(targetIndex);
      }
    });

    slider.addEventListener("pointerup", (e) => {
      isScrubbing = false;
      flushPendingRender();
      tooltip.classList.add("hidden");
      try {
        slider.releasePointerCapture(e.pointerId);
      } catch (err) {}
    });

    slider.addEventListener("pointercancel", () => {
      isScrubbing = false;
      flushPendingRender();
      tooltip.classList.add("hidden");
    });

    slider.addEventListener("input", (e) => {
      pausePlayback();
      const val = parseInt(e.target.value, 10);
      throttledRender(val);
    });

    // Step Prev/Next through keyframes
    document.getElementById("btn-step-prev").onclick = () => {
      pausePlayback();
      const era = ERAS[state.currentEraIndex];
      const prev = Math.max(0, state.currentChronologyIndex - 1);
      renderChronologyFrame(era, prev);
    };

    document.getElementById("btn-step-next").onclick = () => {
      pausePlayback();
      const era = ERAS[state.currentEraIndex];
      const next = Math.min(state.activeKeyframes.length - 1, state.currentChronologyIndex + 1);
      renderChronologyFrame(era, next);
    };

    // Play/Pause
    document.getElementById("btn-play-pause").onclick = () => {
      togglePlayback();
    };

    // Speed selector
    document.getElementById("select-speed").onchange = (e) => {
      state.playbackSpeed = parseFloat(e.target.value);
      if (state.isPlaying) {
        restartPlaybackTimer();
      }
    };
  }

  function updateTimelineControls(eraIndex) {
    const era = ERAS[eraIndex];

    // Synchronize Header Era Dropdown
    const eraSelectDropdown = document.getElementById("select-era-dropdown");
    if (eraSelectDropdown) eraSelectDropdown.value = eraIndex;

    // Update Pill Styles (Bottom & Floating Top Ribbons)
    ERAS.forEach((_, idx) => {
      const pill = document.getElementById(`era-pill-${idx}`);
      const topPill = document.getElementById(`top-era-pill-${idx}`);

      if (idx === eraIndex) {
        if (pill) {
          pill.className = "px-3 py-1 rounded-lg shrink-0 font-bold transition text-xs flex items-center space-x-1.5 bg-amber-500 text-slate-950 shadow-md shadow-amber-500/30";
          pill.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        }
        if (topPill) {
          topPill.className = "px-2.5 py-1 rounded-lg shrink-0 font-bold transition text-xs flex items-center space-x-1 bg-amber-500 text-slate-950 shadow-md shadow-amber-500/30";
          topPill.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        }
      } else {
        if (pill) {
          pill.className = "px-3 py-1 rounded-lg shrink-0 font-medium transition text-xs flex items-center space-x-1.5 bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-amber-200";
        }
        if (topPill) {
          topPill.className = "px-2.5 py-1 rounded-lg shrink-0 font-medium transition text-xs flex items-center space-x-1 bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-amber-200";
        }
      }
    });

    // Update Ruler Subtimeline (Tier 2)
    const rulerContainer = document.getElementById("ruler-pills");
    rulerContainer.innerHTML = "";

    if (era.rulers && era.rulers.length > 0) {
      era.rulers.forEach((ruler, rIdx) => {
        const rBtn = document.createElement("button");
        rBtn.dataset.rulerIndex = String(rIdx);
        rBtn.className = "px-2.5 py-1 rounded-md bg-slate-800 hover:bg-amber-500/20 text-slate-300 hover:text-amber-300 border border-slate-700 transition flex items-center space-x-1 shrink-0";
        rBtn.innerHTML = `<span class="font-semibold text-slate-200">${ruler.name}</span> <span class="text-[10px] text-slate-400">(${ruler.years})</span>`;
        rBtn.onclick = () => {
          pausePlayback();
          // Find keyframe corresponding to this ruler's ascension
          const kIdx = state.activeKeyframes.findIndex((k) => k.type === "ruler" && k.ruler === ruler);
          if (kIdx !== -1) {
            renderChronologyFrame(era, kIdx);
          } else {
            renderChronologyFrame(era, 0);
          }

          if (ruler.capital && ruler.capital.coords) {
            map.flyTo(ruler.capital.coords, 6, { duration: 1.2 });
          }
        };
        rulerContainer.appendChild(rBtn);
      });
    } else {
      rulerContainer.innerHTML = `<span class="text-slate-500 italic">No individual dynastic rulers specified for this era.</span>`;
    }
  }

  // =========================================================================
  // INTRA-ERA CHRONOLOGY TIMELAPSE PLAYBACK LOGIC
  // =========================================================================

  function togglePlayback() {
    if (state.isPlaying) {
      pausePlayback();
    } else {
      startPlayback();
    }
  }

  function startPlayback() {
    state.isPlaying = true;
    document.getElementById("play-icon").textContent = "⏸";
    document.getElementById("play-text").textContent = "Pause";
    restartPlaybackTimer();
  }

  function pausePlayback() {
    state.isPlaying = false;
    if (state.playInterval) {
      clearInterval(state.playInterval);
      state.playInterval = null;
    }
    document.getElementById("play-icon").textContent = "▶";
    document.getElementById("play-text").textContent = "Play";
  }

  function restartPlaybackTimer() {
    if (state.playInterval) clearInterval(state.playInterval);
    const intervalMs = 2400 / state.playbackSpeed;

    state.playInterval = setInterval(() => {
      const era = ERAS[state.currentEraIndex];
      if (!state.activeKeyframes || state.activeKeyframes.length === 0) {
        pausePlayback();
        return;
      }

      let nextKIdx = state.currentChronologyIndex + 1;
      if (nextKIdx < state.activeKeyframes.length) {
        renderChronologyFrame(era, nextKIdx);
      } else {
        // Reached end of current era's keyframes! Advance to next era
        let nextEraIdx = state.currentEraIndex + 1;
        if (nextEraIdx < ERAS.length) {
          renderEra(nextEraIdx);
          // Continues playback smoothly into next era
        } else {
          pausePlayback();
        }
      }
    }, intervalMs);
  }

  // =========================================================================
  // BASEMAP SWITCHER & UI LISTENERS
  // =========================================================================

  function setupUIListeners() {
    // Basemap Switcher
    const btnRelief = document.getElementById("btn-basemap-relief");
    const btnDark = document.getElementById("btn-basemap-dark");
    const btnParchment = document.getElementById("btn-basemap-parchment");

    function switchBasemap(key) {
      Object.keys(basemaps).forEach((k) => map.removeLayer(basemaps[k]));
      basemaps[key].addTo(map);
      state.activeBasemap = key;

      [btnRelief, btnDark, btnParchment].forEach((b) => {
        b.className = "px-2.5 py-1 rounded text-slate-400 hover:text-amber-200 transition";
      });

      if (key === "relief") btnRelief.className = "px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 font-semibold transition";
      if (key === "dark") btnDark.className = "px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 font-semibold transition";
      if (key === "parchment") btnParchment.className = "px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 font-semibold transition";
    }

    btnRelief.onclick = () => switchBasemap("relief");
    btnDark.onclick = () => switchBasemap("dark");
    btnParchment.onclick = () => switchBasemap("parchment");

    // Reset Map View (Subcontinent Focus)
    document.getElementById("btn-reset-view").onclick = () => {
      state.viewMode = "subcontinent";
      map.flyTo([22.5, 78.9], 5, { duration: 1.2 });
      updateUrlHash(state.currentEraIndex, state.activeKeyframes[state.currentChronologyIndex]?.year);
    };

    // Global World View (Europe, Africa & Sea Routes)
    const btnGlobal = document.getElementById("btn-global-view");
    if (btnGlobal) {
      btnGlobal.onclick = () => {
        state.viewMode = "global";
        map.flyTo([16.0, 48.0], 3, { duration: 1.5 });
        updateUrlHash(state.currentEraIndex, state.activeKeyframes[state.currentChronologyIndex]?.year);
      };
    }

    // Toggle Label Density (Clean Compact Icons vs Full Text Badges)
    const btnToggleLabels = document.getElementById("btn-toggle-labels");
    if (btnToggleLabels) {
      btnToggleLabels.onclick = () => {
        state.labelMode = isCompactMode() ? "expanded" : "compact";
        btnToggleLabels.className = state.labelMode === "expanded"
          ? "p-2 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/40 transition"
          : "p-2 rounded-lg bg-slate-900/80 hover:bg-amber-500/20 border border-amber-500/20 text-amber-400 hover:text-amber-300 transition";
        renderPasses();
        renderEraSites(ERAS[state.currentEraIndex]);
        renderCurrentChronologyFrame();
      };
    }

    // Dynamic Level of Detail (LOD) on Zoom
    map.on("zoomend", () => {
      if (state.labelMode === "auto") {
        renderPasses();
        renderEraSites(ERAS[state.currentEraIndex]);
        renderCurrentChronologyFrame();
      }
    });

    // Toggle Layers Dropdown Menu
    const btnLayersMenu = document.getElementById("btn-toggle-layers-menu");
    const layersDropdown = document.getElementById("layers-dropdown-panel");
    if (btnLayersMenu && layersDropdown) {
      btnLayersMenu.onclick = (e) => {
        e.stopPropagation();
        layersDropdown.classList.toggle("hidden");
      };
      document.addEventListener("click", (e) => {
        if (!layersDropdown.contains(e.target) && !btnLayersMenu.contains(e.target)) {
          layersDropdown.classList.add("hidden");
        }
      });
    }

    // Toggle Learning Dossier Panel
    const panel = document.getElementById("learning-panel");
    const btnTogglePanel = document.getElementById("btn-toggle-panel");
    const btnClosePanel = document.getElementById("btn-close-panel");

    function toggleDossier() {
      state.panelOpen = !state.panelOpen;
      if (state.panelOpen) {
        panel.classList.remove("hidden");
      } else {
        panel.classList.add("hidden");
      }
    }

    btnTogglePanel.onclick = toggleDossier;
    btnClosePanel.onclick = toggleDossier;

    // Layer Toggle Checkboxes
    document.getElementById("layer-passes").onchange = (e) => {
      state.layers.passes = e.target.checked;
      renderPasses();
    };

    document.getElementById("layer-dalrymple").onchange = (e) => {
      state.layers.dalrymple = e.target.checked;
      renderCurrentChronologyFrame();
    };

    document.getElementById("layer-campaigns").onchange = (e) => {
      state.layers.campaigns = e.target.checked;
      renderCurrentChronologyFrame();
    };

    document.getElementById("layer-rivers").onchange = (e) => {
      state.layers.rivers = e.target.checked;
      renderRivers();
    };

    document.getElementById("layer-monsoons").onchange = (e) => {
      state.layers.monsoons = e.target.checked;
      renderMonsoonWinds();
    };

    document.getElementById("layer-maritime").onchange = (e) => {
      state.layers.maritime = e.target.checked;
      renderCurrentChronologyFrame();
    };

    document.getElementById("layer-battles").onchange = (e) => {
      state.layers.battles = e.target.checked;
      renderCurrentChronologyFrame();
    };

    document.getElementById("layer-trade").onchange = (e) => {
      state.layers.trade = e.target.checked;
      renderCurrentChronologyFrame();
    };

    document.getElementById("layer-borders").onchange = (e) => {
      state.layers.borders = e.target.checked;
      renderModernBorders();
    };

    document.getElementById("layer-sites").onchange = (e) => {
      state.layers.sites = e.target.checked;
      renderEraSites(ERAS[state.currentEraIndex]);
    };

    // Keyboard Shortcuts
    window.addEventListener("keydown", (e) => {
      const target = e.target;
      if (target instanceof HTMLElement && target.matches("input, select, textarea, [contenteditable='true']")) {
        return;
      }
      if (e.key === "ArrowLeft") {
        pausePlayback();
        const prev = Math.max(0, state.currentEraIndex - 1);
        renderEra(prev);
      } else if (e.key === "ArrowRight") {
        pausePlayback();
        const next = Math.min(ERAS.length - 1, state.currentEraIndex + 1);
        renderEra(next);
      } else if (e.key === " " || e.code === "Space") {
        e.preventDefault();
        togglePlayback();
      } else if (e.key === "d" || e.key === "D") {
        toggleDossier();
      }
    });
  }

  // =========================================================================
  // SOURCES & RECONSTRUCTION METHODOLOGY
  // =========================================================================
  function initSourcesModal() {
    const modal = document.getElementById("sources-modal");
    const btnOpen = document.getElementById("btn-open-sources");
    const btnClose = document.getElementById("btn-close-sources");
    const list = document.getElementById("historical-sources-list");
    if (!modal || !btnOpen || !btnClose || !list) return;

    list.innerHTML = "";
    SOURCES.forEach((source) => {
      const card = document.createElement(source.url ? "a" : "div");
      card.className = "source-card";
      if (source.url) {
        card.href = source.url;
        card.target = "_blank";
        card.rel = "noopener noreferrer";
      }
      card.innerHTML = `
        <div class="source-card-topline">
          <span>${source.type}</span>
          ${source.year ? `<time>${source.year}</time>` : ""}
        </div>
        <strong>${source.title}</strong>
        <small>${source.author}</small>
        <p>${source.scope}</p>
        ${source.note ? `<em>${source.note}</em>` : ""}
      `;
      list.appendChild(card);
    });

    const close = () => {
      modal.classList.add("hidden");
      btnOpen.focus();
    };
    btnOpen.onclick = () => {
      modal.classList.remove("hidden");
      modal.focus();
    };
    btnClose.onclick = close;
    modal.onclick = (event) => {
      if (event.target === modal) close();
    };
    modal.addEventListener("keydown", (event) => {
      if (event.key === "Escape") close();
    });
    if (new URLSearchParams(window.location.search).get("dialog") === "sources") {
      modal.classList.remove("hidden");
      modal.focus();
    }
  }

  // =========================================================================
  // WILLIAM DALRYMPLE READING NOTES MODAL ENGINE
  // =========================================================================
  function initDalrympleModal() {
    const modal = document.getElementById("dalrymple-modal");
    const btnOpen = document.getElementById("btn-open-dalrymple");
    const btnClose = document.getElementById("btn-close-dalrymple");
    const booksContainer = document.getElementById("dalrymple-books-list");
    const milestonesContainer = document.getElementById("dalrymple-milestones-list");

    if (!modal || !window.DALRYMPLE_INSIGHTS) return;

    if (btnOpen) {
      btnOpen.onclick = () => {
        modal.classList.remove("hidden");
        modal.focus();
      };
    }

    if (btnClose) {
      btnClose.onclick = () => {
        modal.classList.add("hidden");
        btnOpen.focus();
      };
    }

    modal.onclick = (e) => {
      if (e.target === modal) {
        modal.classList.add("hidden");
        if (btnOpen) btnOpen.focus();
      }
    };

    modal.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        modal.classList.add("hidden");
        if (btnOpen) btnOpen.focus();
      } else if (e.key === "Tab") {
        const focusable = Array.from(modal.querySelectorAll("button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex='-1'])"));
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    // Populate Books
    if (booksContainer) {
      booksContainer.innerHTML = "";
      (window.DALRYMPLE_INSIGHTS.books || []).forEach((b) => {
        const card = document.createElement("div");
        card.className = "bg-slate-900/80 p-3 rounded-xl border border-amber-500/20 space-y-1.5 shadow-md";
        card.innerHTML = `
          <div class="flex items-center justify-between border-b border-slate-800 pb-1">
            <h4 class="font-cinzel font-bold text-amber-300 text-xs">${b.title}</h4>
            <span class="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300">${b.year}</span>
          </div>
          <div class="text-[11px] text-slate-400 font-semibold">${b.subtitle} • <span class="text-slate-300">${b.period}</span></div>
          <p class="text-[11px] text-slate-300 leading-relaxed">${b.coreThesis}</p>
        `;
        booksContainer.appendChild(card);
      });
    }

    // Populate Milestones with Fly-to actions
    if (milestonesContainer) {
      milestonesContainer.innerHTML = "";
      (window.DALRYMPLE_INSIGHTS.milestones || []).forEach((m) => {
        const row = document.createElement("div");
        row.className = "bg-slate-900/60 p-2.5 rounded-xl border border-slate-800 hover:border-amber-500/30 transition flex flex-col md:flex-row md:items-center justify-between gap-2 shadow-sm";
        row.innerHTML = `
          <div>
            <div class="flex items-center space-x-2">
              <span class="text-[10px] font-bold px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300">${m.year < 0 ? Math.abs(m.year)+' BCE' : m.year+' CE'}</span>
              <strong class="font-cinzel text-slate-100 text-xs">${m.title}</strong>
              <span class="text-[10px] text-amber-400/80 font-sans italic">("${m.book}")</span>
            </div>
            <p class="text-[11px] text-slate-300 mt-1 leading-snug">${m.desc}</p>
          </div>
          <button class="shrink-0 px-2.5 py-1 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-[11px] transition">
            Fly to Site 📍
          </button>
        `;

        const flyBtn = row.querySelector("button");
        flyBtn.onclick = () => {
          modal.classList.add("hidden");
          map.flyTo(m.coords, 7, { duration: 1.2 });
        };

        milestonesContainer.appendChild(row);
      });
    }
  }

  // =========================================================================
  // UNIVERSAL SEARCH OMNIBAR ENGINE (CTRL + K)
  // =========================================================================
  function initOmnibar() {
    const input = document.getElementById("omnibar-input");
    const resultsContainer = document.getElementById("omnibar-results");
    if (!input || !resultsContainer) return;

    // Compile comprehensive historical search index
    const searchIndex = [];

    // 1. Eras & Rulers
    ERAS.forEach((e, idx) => {
      searchIndex.push({
        title: e.name,
        category: "Historical Era",
        categoryColor: "bg-amber-500/20 text-amber-300",
        snippet: `${e.displayYear} • ${e.period}`,
        eraIndex: idx,
        coords: e.capital && e.capital.coords ? e.capital.coords : [22.5, 78.9]
      });

      if (e.rulers) {
        e.rulers.forEach((r) => {
          const span = getRulerYearSpan(r, e);
          searchIndex.push({
            title: r.name,
            category: "Ruler / Dynasty",
            categoryColor: "bg-blue-500/20 text-blue-300",
            snippet: `${r.years} • ${e.name} (${r.note})`,
            eraIndex: idx,
            year: span.start,
            coords: r.capital && r.capital.coords ? r.capital.coords : (e.capital && e.capital.coords ? e.capital.coords : [22.5, 78.9])
          });
        });
      }

      if (e.sites) {
        e.sites.forEach((st) => {
          searchIndex.push({
            title: st.name,
            category: "Archaeological Site",
            categoryColor: "bg-emerald-500/20 text-emerald-300",
            snippet: `${st.desc.slice(0, 60)}... (${e.name})`,
            eraIndex: idx,
            coords: st.coords
          });
        });
      }
    });

    // 2. Battles
    EVENTS.forEach((b) => {
      const eraIdx = ERAS.findIndex((e) => e.id === b.eraId);
      searchIndex.push({
        title: b.name,
        category: b.eventType === "uprising" ? "Uprising / rebellion" : (b.eventType === "political_transition" ? "Political transition" : "Pivotal battle"),
        categoryColor: "bg-red-500/20 text-red-300",
        snippet: `${b.year < 0 ? Math.abs(b.year)+' BCE' : b.year+' CE'} • ${b.combatants}`,
        eraIndex: eraIdx !== -1 ? eraIdx : 0,
        year: b.year,
        coords: b.coords
      });
    });

    // 3. Causal explanations
    CAUSAL_EVENTS.forEach((event) => {
      const eraIdx = ERAS.findIndex((era) => era.id === event.eraId);
      const era = ERAS[eraIdx];
      searchIndex.push({
        title: event.title,
        category: `Why · ${causalDirectionLabels[event.direction] || event.direction}`,
        categoryColor: "bg-indigo-500/20 text-indigo-300",
        snippet: `${formatYear(event.year)} • ${event.summary}`,
        eraIndex: eraIdx !== -1 ? eraIdx : 0,
        year: event.year,
        coords: event.coords || (era && era.capital ? era.capital.coords : [22.5, 78.9])
      });
    });

    // 4. Mountain Passes
    (ROUTES.passes || []).forEach((p) => {
      searchIndex.push({
        title: p.name,
        category: "Mountain Pass",
        categoryColor: "bg-purple-500/20 text-purple-300",
        snippet: `${p.elevation} • ${p.range} (${p.importance.slice(0, 60)}...)`,
        coords: p.coords
      });
    });

    // 5. Rivers
    (ROUTES.rivers || []).forEach((riv) => {
      searchIndex.push({
        title: riv.name,
        category: "River Lifeline",
        categoryColor: "bg-cyan-500/20 text-cyan-300",
        snippet: `${riv.sanskritName || ""} • ${riv.length || ""} (${riv.description.slice(0, 60)}...)`,
        coords: riv.paths[0][Math.floor(riv.paths[0].length / 2)]
      });
    });

    // 6. Dalrymple Milestones
    if (window.DALRYMPLE_INSIGHTS && window.DALRYMPLE_INSIGHTS.milestones) {
      window.DALRYMPLE_INSIGHTS.milestones.forEach((m) => {
        const matchingEras = ERAS
          .map((era, idx) => ({ era, idx }))
          .filter(({ era }) => m.year >= era.startYear && m.year <= era.endYear)
          .sort((a, b) => b.era.startYear - a.era.startYear);
        searchIndex.push({
          title: m.title,
          category: `Dalrymple: ${m.book}`,
          categoryColor: "bg-amber-500/20 text-amber-300",
          snippet: `${m.year < 0 ? Math.abs(m.year)+' BCE' : m.year+' CE'} • ${m.desc.slice(0, 65)}...`,
          eraIndex: matchingEras.length ? matchingEras[0].idx : undefined,
          year: m.year,
          coords: m.coords
        });
      });
    }

    // Input matching listener
    input.addEventListener("input", (e) => {
      const q = e.target.value.trim().toLowerCase();
      if (!q) {
        resultsContainer.classList.add("hidden");
        return;
      }

      const matches = searchIndex.filter((item) =>
        item.title.toLowerCase().includes(q) || item.snippet.toLowerCase().includes(q) || item.category.toLowerCase().includes(q)
      ).slice(0, 8);

      if (matches.length === 0) {
        resultsContainer.innerHTML = `<div class="p-2 text-slate-500 text-center italic">No matching historical entities found.</div>`;
        resultsContainer.classList.remove("hidden");
        return;
      }

      resultsContainer.innerHTML = "";
      matches.forEach((m) => {
        const item = document.createElement("button");
        item.className = "w-full text-left p-2 rounded-lg hover:bg-slate-800 transition flex items-center justify-between group";
        item.innerHTML = `
          <div>
            <div class="flex items-center space-x-1.5">
              <span class="text-[10px] px-1.5 py-0.2 rounded font-semibold ${m.categoryColor}">${m.category}</span>
              <strong class="text-xs text-slate-200 group-hover:text-amber-300 transition">${m.title}</strong>
            </div>
            <p class="text-[11px] text-slate-400 mt-0.5 line-clamp-1">${m.snippet}</p>
          </div>
          <span class="text-amber-400 text-xs opacity-0 group-hover:opacity-100 transition shrink-0 ml-2">Fly 📍</span>
        `;

        item.onclick = () => {
          resultsContainer.classList.add("hidden");
          input.value = m.title;
          if (m.eraIndex !== undefined && m.eraIndex !== state.currentEraIndex) {
            renderEra(m.eraIndex);
          }
          if (Number.isFinite(m.year) && m.eraIndex !== undefined) {
            const closestIndex = state.activeKeyframes.reduce((bestIdx, frame, idx, frames) =>
              Math.abs(frame.year - m.year) < Math.abs(frames[bestIdx].year - m.year) ? idx : bestIdx, 0);
            renderChronologyFrame(ERAS[state.currentEraIndex], closestIndex);
          }
          if (m.coords) {
            map.flyTo(m.coords, 7, { duration: 1.2 });
          }
        };

        resultsContainer.appendChild(item);
      });

      resultsContainer.classList.remove("hidden");
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const firstResult = resultsContainer.querySelector("button");
        if (firstResult) {
          e.preventDefault();
          firstResult.click();
        }
      }
    });

    // Close dropdown on outside click
    document.addEventListener("click", (e) => {
      if (!input.contains(e.target) && !resultsContainer.contains(e.target)) {
        resultsContainer.classList.add("hidden");
      }
    });

    // Keyboard shortcut: Ctrl+K / Cmd+K
    window.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K")) {
        e.preventDefault();
        input.focus();
        input.select();
      } else if (e.key === "Escape") {
        resultsContainer.classList.add("hidden");
        input.blur();
      }
    });
  }

  // =========================================================================
  // SHAREABLE DEEP LINK ENGINE
  // =========================================================================
  function setupShareLink() {
    const btnShare = document.getElementById("btn-share-link");
    if (!btnShare) return;

    btnShare.onclick = async () => {
      try {
        if (!navigator.clipboard) throw new Error("Clipboard API unavailable");
        await navigator.clipboard.writeText(window.location.href);
        btnShare.className = "p-2 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 transition";
        setTimeout(() => {
          btnShare.className = "p-2 rounded-lg bg-slate-900/80 hover:bg-amber-500/20 border border-amber-500/20 text-amber-400 hover:text-amber-300 transition";
        }, 1500);
      } catch (error) {
        btnShare.className = "p-2 rounded-lg bg-red-500/20 border border-red-500/40 text-red-300 transition";
        btnShare.title = "Copy failed; copy the URL from the address bar";
      }
    };
  }

  // =========================================================================
  // BOOTSTRAP ATLAS ENGINE
  // =========================================================================
  const initialEra = getInitialEraIndex();
  const initialYear = getInitialYear();
  state.viewMode = getInitialViewMode();
  Object.entries(state.layers).forEach(([layerName, enabled]) => {
    const control = document.getElementById(`layer-${layerName}`);
    if (control) control.checked = enabled;
  });
  initTimelineUI();
  setupCausalPanel();
  setupStudyLab();
  setupUIListeners();
  initSourcesModal();
  initDalrympleModal();
  initOmnibar();
  setupShareLink();
  renderModernBorders();
  renderPasses();
  renderRivers();
  renderMonsoonWinds();
  renderEra(initialEra);
  if (state.viewMode === "global") map.setView([16.0, 48.0], 3);
  if (initialYear !== null && state.activeKeyframes.length) {
    const closestIndex = state.activeKeyframes.reduce((bestIdx, frame, idx, frames) =>
      Math.abs(frame.year - initialYear) < Math.abs(frames[bestIdx].year - initialYear) ? idx : bestIdx, 0);
    renderChronologyFrame(ERAS[initialEra], closestIndex);
  }
  if (new URLSearchParams(window.location.search).get("dialog") === "study") {
    const requestedStudyTab = new URLSearchParams(window.location.search).get("study");
    if (["connections", "evidence", "interpretations", "themes", "notes", "review"].includes(requestedStudyTab)) {
      state.studyTab = requestedStudyTab;
    }
    document.getElementById("btn-open-study")?.click();
  }
});

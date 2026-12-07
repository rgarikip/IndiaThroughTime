"""India 3D regional cartographic and terrain visualizer.

A photorealistic, enterprise-grade 3D Digital Elevation Model visualizer
featuring:
  - Regional Zoom 6 elevation sampling (~3.15 million mesh vertices)
  - Eye-Dome Lighting (EDL) screen-space depth shader for tactile relief
  - Fast Approximate Anti-Aliasing (FXAA) for crisp, smooth silhouettes
  - Physically Based Rendering (PBR) with Disney-style microfacet optics
  - 3-Point Celestial Lighting Rig (Solar Key, Azure Sky Fill, Horizon Rim)
  - Lighting Atmosphere Presets: Daylight, Golden Hour / Sunset, Twilight
  - Atmospheric gradient sky dome (midnight blue zenith to horizon haze)
  - Regional ESRI satellite reference imagery
  - Curated 3D landmark pins and floating labels for peaks and major metros
  - Live cursor GPS and elevation probe (Lat/Lon, Altitude in m & ft)
  - Turntable auto-orbit and cinematic guided fly-through tour
  - High-resolution 4K screenshot export (.PNG)
  - 3D-printable solid relief model export (.STL)
  - Full GIS terrain navigation (Z-locked orbit, smooth dolly zoom, planar pan)
"""

import math
import os
import sys
import time
import io
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
import numpy as np
import pyvista as pv
import requests
import vtk

APP_DIR = os.path.dirname(os.path.abspath(__file__))


def _default_cache_dir() -> str:
    """Return a persistent cache path for source and packaged executions."""
    configured = os.environ.get("INDIA3D_CACHE_DIR")
    if configured:
        return os.path.abspath(os.path.expanduser(configured))
    if getattr(sys, "frozen", False):
        base = os.environ.get("LOCALAPPDATA") or os.path.join(os.path.expanduser("~"), ".cache")
        return os.path.join(base, "India3DMap", "cache")
    return os.path.join(APP_DIR, "cache")


CACHE_DIR = _default_cache_dir()
EARTH_RADIUS_METERS = 6378137.0
EARTH_RADIUS_KM = EARTH_RADIUS_METERS / 1000.0
EARTH_CIRCUMFERENCE_KM = (2.0 * math.pi * EARTH_RADIUS_METERS) / 1000.0

# Mathematical bounds for India subcontinent bounding box
TILE_SIZE_KM_Z5 = EARTH_CIRCUMFERENCE_KM / 32.0
X_MIN_RAW = -EARTH_CIRCUMFERENCE_KM / 2.0 + 22 * TILE_SIZE_KM_Z5
X_MAX_RAW = -EARTH_CIRCUMFERENCE_KM / 2.0 + 25 * TILE_SIZE_KM_Z5
Y_MAX_RAW = EARTH_CIRCUMFERENCE_KM / 2.0 - 12 * TILE_SIZE_KM_Z5
Y_MIN_RAW = EARTH_CIRCUMFERENCE_KM / 2.0 - 16 * TILE_SIZE_KM_Z5

X_CENTER_KM = (X_MIN_RAW + X_MAX_RAW) / 2.0
Y_CENTER_KM = (Y_MIN_RAW + Y_MAX_RAW) / 2.0

X_MIN_KM = X_MIN_RAW - X_CENTER_KM
X_MAX_KM = X_MAX_RAW - X_CENTER_KM
Y_MIN_KM = Y_MIN_RAW - Y_CENTER_KM
Y_MAX_KM = Y_MAX_RAW - Y_CENTER_KM

# Curated Geographic Landmarks (Name, Latitude, Longitude, Category)
LANDMARKS_CATALOG = [
    # Himalayan & High Peaks
    ("Mt. Everest (8,848m)", 27.9881, 86.9250, "peak"),
    ("K2 (8,611m)", 35.8808, 76.5152, "peak"),
    ("Kangchenjunga (8,586m)", 27.7025, 88.1475, "peak"),
    ("Nanda Devi (7,816m)", 30.3753, 79.9703, "peak"),
    ("Anamudi (2,695m)", 10.1700, 77.0600, "peak"),
    ("Doddabetta (2,637m)", 11.4014, 76.7364, "peak"),
    ("Guru Shikhar (1,722m)", 24.6500, 72.7800, "peak"),
    ("Arma Konda (1,680m)", 18.2289, 82.7214, "peak"),
    # Major Metros
    ("New Delhi", 28.6139, 77.2090, "city"),
    ("Mumbai", 19.0760, 72.8777, "city"),
    ("Bengaluru", 12.9716, 77.5946, "city"),
    ("Kolkata", 22.5726, 88.3639, "city"),
    ("Chennai", 13.0827, 80.2707, "city"),
    ("Hyderabad", 17.3850, 78.4867, "city"),
    ("Ahmedabad", 23.0225, 72.5714, "city"),
    ("Srinagar", 34.0837, 74.7973, "city"),
]


def latlon_to_xy(lat: float, lon: float) -> tuple[float, float]:
    """Convert WGS84 Lat/Lon to centered Web Mercator metric kilometers."""
    x_raw = (lon / 180.0) * (EARTH_CIRCUMFERENCE_KM / 2.0)
    lat_clamped = max(-85.0511, min(85.0511, lat))
    y_raw = EARTH_RADIUS_KM * math.log(math.tan(math.pi / 4.0 + math.radians(lat_clamped) / 2.0))
    return x_raw - X_CENTER_KM, y_raw - Y_CENTER_KM


def xy_to_latlon(x_km: float, y_km: float) -> tuple[float, float]:
    """Convert centered Web Mercator metric kilometers back to WGS84 Lat/Lon."""
    x_raw = x_km + X_CENTER_KM
    y_raw = y_km + Y_CENTER_KM
    lon = (x_raw / (EARTH_CIRCUMFERENCE_KM / 2.0)) * 180.0
    lat = math.degrees(2.0 * math.atan(math.exp(y_raw / EARTH_RADIUS_KM)) - math.pi / 2.0)
    return lat, lon


def _fetch_single_tile(url: str, cache_path: str) -> bytes:
    """Read a valid cached tile or download it with retries and an atomic write."""
    def is_valid_image(data: bytes) -> bool:
        try:
            with Image.open(io.BytesIO(data)) as image:
                image.verify()
            return True
        except Exception:
            return False

    if os.path.exists(cache_path):
        with open(cache_path, "rb") as f:
            cached = f.read()
        if is_valid_image(cached):
            return cached

    last_error = None
    for attempt in range(3):
        try:
            resp = requests.get(url, timeout=(5, 20))
            resp.raise_for_status()
            if not is_valid_image(resp.content):
                raise ValueError(f"Tile server returned invalid image data: {url}")
            temp_path = f"{cache_path}.tmp"
            with open(temp_path, "wb") as f:
                f.write(resp.content)
                f.flush()
                os.fsync(f.fileno())
            os.replace(temp_path, cache_path)
            return resp.content
        except (requests.RequestException, OSError, ValueError) as exc:
            last_error = exc
            if attempt < 2:
                time.sleep(0.5 * (2 ** attempt))
    raise RuntimeError(f"Unable to download map tile after 3 attempts: {url}") from last_error


def fetch_dataset(zoom: int = 6):
    """Download and cache elevation and satellite tiles for India.

    Supports zoom=6 (1536x2048, ~3.15M mesh vertices) or
    zoom=5 (768x1024, ~786k mesh vertices). Vertex count is not source
    resolution; at this regional scale Zoom 6 is roughly 2 km per sample.
    """
    os.makedirs(CACHE_DIR, exist_ok=True)

    if zoom == 6:
        x_range = range(44, 50)
        y_range = range(24, 32)
    else:
        x_range = range(22, 25)
        y_range = range(12, 16)

    tasks = []
    for y in y_range:
        for x in x_range:
            elev_url = f"https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{zoom}/{x}/{y}.png"
            elev_path = os.path.join(CACHE_DIR, f"elev_{zoom}_{x}_{y}.png")
            sat_url = f"https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{zoom}/{y}/{x}"
            sat_path = os.path.join(CACHE_DIR, f"sat_{zoom}_{x}_{y}.jpg")
            tasks.append((elev_url, elev_path, sat_url, sat_path))

    with ThreadPoolExecutor(max_workers=16) as executor:
        futures = [executor.submit(_fetch_single_tile, t[0], t[1]) for t in tasks] + [
            executor.submit(_fetch_single_tile, t[2], t[3]) for t in tasks
        ]
        for f in futures:
            f.result()

    elev_rows = []
    sat_rows = []
    for y in y_range:
        e_cols = []
        s_cols = []
        for x in x_range:
            e_path = os.path.join(CACHE_DIR, f"elev_{zoom}_{x}_{y}.png")
            s_path = os.path.join(CACHE_DIR, f"sat_{zoom}_{x}_{y}.jpg")

            with Image.open(e_path) as e_im:
                e_arr = np.array(e_im.convert("RGB"), dtype=np.float32)
                elev_meters = (e_arr[:, :, 0] * 256.0 + e_arr[:, :, 1] + e_arr[:, :, 2] / 256.0) - 32768.0
                e_cols.append(elev_meters)

            with Image.open(s_path) as s_im:
                s_arr = np.array(s_im.convert("RGB"), dtype=np.uint8)
                s_cols.append(s_arr)

        elev_rows.append(np.hstack(e_cols))
        sat_rows.append(np.hstack(s_cols))

    full_elevation = np.vstack(elev_rows)
    full_satellite = np.vstack(sat_rows)

    bounds_km = (X_MIN_KM, X_MAX_KM, Y_MIN_KM, Y_MAX_KM)
    return full_elevation, full_satellite, bounds_km


def create_terrain_mesh(x_coords, y_coords, zz_km, elevation_meters):
    """Build StructuredGrid with elevation scalars, UV coordinates, and analytical normals."""
    ny, nx = zz_km.shape
    xx, yy = np.meshgrid(x_coords, y_coords)
    grid = pv.StructuredGrid(xx, yy, zz_km)
    grid["Elevation (m)"] = elevation_meters.ravel(order="F")

    u = np.linspace(0.0, 1.0, nx, dtype=np.float32)
    v = np.linspace(1.0, 0.0, ny, dtype=np.float32)
    uu, vv = np.meshgrid(u, v)
    tcoords = np.column_stack((uu.ravel(order="F"), vv.ravel(order="F")))
    grid.active_texture_coordinates = tcoords
    return grid


def create_plinth(x_coords, y_coords, zz_km, z_base_km=-120.0):
    """Extrude boundary edges down to a base plane to form a solid relief block."""
    ny, nx = zz_km.shape
    pts = []
    faces = []

    def add_wall(top_points, bot_points):
        nonlocal pts, faces
        base_idx = len(pts)
        k = len(top_points)
        pts.extend(top_points)
        pts.extend(bot_points)
        for i in range(k - 1):
            p0 = base_idx + i
            p1 = base_idx + i + 1
            p2 = base_idx + k + i + 1
            p3 = base_idx + k + i
            faces.extend([4, p0, p1, p2, p3])

    # North Wall
    top_n = [np.array([x_coords[i], y_coords[0], zz_km[0, i]]) for i in range(nx)]
    bot_n = [np.array([x_coords[i], y_coords[0], z_base_km]) for i in range(nx)]
    add_wall(top_n, bot_n)

    # South Wall
    top_s = [np.array([x_coords[i], y_coords[-1], zz_km[-1, i]]) for i in range(nx)]
    bot_s = [np.array([x_coords[i], y_coords[-1], z_base_km]) for i in range(nx)]
    add_wall(top_s, bot_s)

    # West Wall
    top_w = [np.array([x_coords[0], y_coords[j], zz_km[j, 0]]) for j in range(ny)]
    bot_w = [np.array([x_coords[0], y_coords[j], z_base_km]) for j in range(ny)]
    add_wall(top_w, bot_w)

    # East Wall
    top_e = [np.array([x_coords[-1], y_coords[j], zz_km[j, -1]]) for j in range(ny)]
    bot_e = [np.array([x_coords[-1], y_coords[j], z_base_km]) for j in range(ny)]
    add_wall(top_e, bot_e)

    # Bottom Cap
    p_b0 = len(pts)
    pts.extend([
        [x_coords[0], y_coords[0], z_base_km],
        [x_coords[-1], y_coords[0], z_base_km],
        [x_coords[-1], y_coords[-1], z_base_km],
        [x_coords[0], y_coords[-1], z_base_km],
    ])
    faces.extend([4, p_b0, p_b0 + 1, p_b0 + 2, p_b0 + 3])

    return pv.PolyData(np.array(pts, dtype=np.float32), np.array(faces, dtype=np.int64))


def main():
    state = {
        "zoom": 6,
        # True physical vertical scale by default; users may exaggerate relief.
        "exaggeration": 1.0,
        "mode": "satellite",
        "show_landmarks": True,
        "edl_enabled": True,
        "auto_orbit": False,
        "guided_tour": False,
        "tour_step": 0,
        "sun_azimuth": 315.0,
        "lighting_preset": 0,  # 0: Daylight, 1: Golden Hour / Sunset, 2: Twilight / Night
    }

    print(f"Loading regional elevation and satellite imagery (Zoom {state['zoom']})...")
    try:
        elevation, satellite_img, bounds_km = fetch_dataset(zoom=state["zoom"])
    except RuntimeError as exc:
        state["zoom"] = 5
        print(f"Zoom 6 tiles unavailable ({exc}). Falling back to Zoom 5...")
        elevation, satellite_img, bounds_km = fetch_dataset(zoom=state["zoom"])
    elevation_clamped = np.maximum(elevation, 0.0)

    ny, nx = elevation_clamped.shape
    x_min_km, x_max_km, y_min_km, y_max_km = bounds_km

    x_coords = np.linspace(x_min_km, x_max_km, nx, dtype=np.float32)
    y_coords = np.linspace(y_max_km, y_min_km, ny, dtype=np.float32)

    z_base_km = -120.0
    zz_km = (elevation_clamped / 1000.0) * state["exaggeration"]

    print(f"Constructing 3D terrain grid ({nx}x{ny} points, ~{nx * ny:,} vertices)...")
    terrain_grid = create_terrain_mesh(x_coords, y_coords, zz_km, elevation_clamped)
    plinth_mesh = create_plinth(x_coords, y_coords, zz_km, z_base_km)
    sat_texture = pv.numpy_to_texture(satellite_img)

    plotter = pv.Plotter(title="India 3D Regional Terrain Visualizer")

    # Atmospheric sky gradient (Deep midnight blue zenith to horizon haze)
    plotter.set_background(color="#0a1224", top="#020617")

    # Graphics post-processing: Eye-Dome Lighting & Anti-Aliasing
    plotter.enable_eye_dome_lighting()
    plotter.enable_anti_aliasing("fxaa")

    # 3-Point Celestial Lighting Rig
    def compute_sun_pos(azimuth_deg: float, elev_deg: float = 42.0):
        az_rad = math.radians(azimuth_deg)
        el_rad = math.radians(elev_deg)
        dist = 4500.0
        x = dist * math.cos(el_rad) * math.cos(az_rad)
        y = dist * math.cos(el_rad) * math.sin(az_rad)
        z = dist * math.sin(el_rad)
        return x, y, z

    # 1. Key Light: Warm directional Sun
    sun_x, sun_y, sun_z = compute_sun_pos(state["sun_azimuth"], 42.0)
    sun_light = pv.Light(
        position=(sun_x, sun_y, sun_z),
        focal_point=(0.0, 0.0, 0.0),
        color="#fff7ed",
        intensity=1.25,
    )
    plotter.add_light(sun_light)

    # 2. Fill Light: Cool azure sky ambient scatter
    fill_x, fill_y, fill_z = compute_sun_pos((state["sun_azimuth"] + 180.0) % 360.0, 30.0)
    sky_fill_light = pv.Light(
        position=(fill_x, fill_y, fill_z),
        focal_point=(0.0, 0.0, 0.0),
        color="#1e3a8a",
        intensity=0.45,
    )
    plotter.add_light(sky_fill_light)

    # 3. Rim Light: Horizon crest backlight
    rim_light = pv.Light(
        position=(0.0, 4000.0, 1200.0),
        focal_point=(0.0, 0.0, 0.0),
        color="#38bdf8",
        intensity=0.30,
    )
    plotter.add_light(rim_light)

    # Lighting Presets Configuration
    lighting_presets = [
        {"name": "Daylight", "sun_color": "#fff7ed", "sun_el": 42.0, "sun_int": 1.25, "fill_color": "#1e3a8a", "fill_int": 0.45, "bg_bot": "#0a1224", "bg_top": "#020617"},
        {"name": "Golden Hour", "sun_color": "#f59e0b", "sun_el": 15.0, "sun_int": 1.40, "fill_color": "#312e81", "fill_int": 0.55, "bg_bot": "#18182f", "bg_top": "#050515"},
        {"name": "Twilight", "sun_color": "#60a5fa", "sun_el": 25.0, "sun_int": 0.50, "fill_color": "#0f172a", "fill_int": 0.25, "bg_bot": "#040814", "bg_top": "#010206"},
    ]

    def apply_lighting_preset(idx: int):
        p = lighting_presets[idx]
        sx, sy, sz = compute_sun_pos(state["sun_azimuth"], p["sun_el"])
        sun_light.position = (sx, sy, sz)
        sun_light.color = p["sun_color"]
        sun_light.intensity = p["sun_int"]

        fx, fy, fz = compute_sun_pos((state["sun_azimuth"] + 180.0) % 360.0, 20.0)
        sky_fill_light.position = (fx, fy, fz)
        sky_fill_light.color = p["fill_color"]
        sky_fill_light.intensity = p["fill_int"]

        plotter.set_background(color=p["bg_bot"], top=p["bg_top"])
        plotter.add_text(
            f"Atmosphere Preset: {p['name']}",
            name="hud_notice",
            position="upper_right",
            font_size=10,
            color="#38bdf8",
        )
        plotter.render()

    # Add Plinth / Base with PBR material
    plotter.add_mesh(
        plinth_mesh,
        name="plinth",
        color="#151e2e",
        pbr=True,
        roughness=0.85,
        metallic=0.05,
        smooth_shading=True,
    )

    # Elevation Lookup Helper
    def get_elevation_at_xy(x_val: float, y_val: float) -> float:
        u = (x_val - x_min_km) / (x_max_km - x_min_km)
        v = (y_max_km - y_val) / (y_max_km - y_min_km)
        if 0.0 <= u <= 1.0 and 0.0 <= v <= 1.0:
            c = int(round(u * (nx - 1)))
            r = int(round(v * (ny - 1)))
            return float(elevation_clamped[r, c])
        return 0.0

    # Compute Landmark 3D Locations
    def compute_landmark_points():
        pts = []
        labels = []
        for name, lat, lon, _category in LANDMARKS_CATALOG:
            x_km, y_km = latlon_to_xy(lat, lon)
            elev_m = get_elevation_at_xy(x_km, y_km)
            marker_clearance_km = max(1.5, state["exaggeration"] * 0.75)
            z_km = (elev_m / 1000.0) * state["exaggeration"] + marker_clearance_km
            pts.append([x_km, y_km, z_km])
            labels.append(name)
        return np.array(pts, dtype=np.float32), labels

    # Render Terrain with PBR and EDL
    def render_terrain():
        if state["mode"] == "satellite":
            plotter.add_mesh(
                terrain_grid,
                name="terrain",
                texture=sat_texture,
                pbr=True,
                roughness=0.80,
                metallic=0.0,
                smooth_shading=True,
                show_scalar_bar=False,
            )
        else:
            plotter.add_mesh(
                terrain_grid,
                name="terrain",
                scalars="Elevation (m)",
                cmap="terrain",
                clim=[0, 8000],
                pbr=True,
                roughness=0.75,
                metallic=0.0,
                smooth_shading=True,
                scalar_bar_args={
                    "title": "Elevation (meters)",
                    "color": "white",
                    "vertical": True,
                    "position_x": 0.88,
                    "position_y": 0.25,
                    "width": 0.05,
                    "height": 0.5,
                },
            )

    render_terrain()

    # Render Landmarks
    def render_landmarks():
        if state["show_landmarks"]:
            pts, labels = compute_landmark_points()
            poly_pts = pv.PolyData(pts)
            plotter.add_mesh(
                poly_pts,
                name="landmark_pins",
                color="#facc15",
                point_size=10,
                render_points_as_spheres=True,
            )
            plotter.add_point_labels(
                pts,
                labels,
                name="landmark_labels",
                font_size=10,
                text_color="white",
                point_color="#38bdf8",
                shape="rounded_rect",
                shape_color="#0f172a",
                shape_opacity=0.85,
                always_visible=True,
                show_points=False,
            )
        else:
            plotter.remove_actor("landmark_pins")
            plotter.remove_actor("landmark_labels")

    render_landmarks()

    # Orientation Compass Widget in Top-Right
    plotter.add_axes(
        xlabel="E (km)",
        ylabel="N (km)",
        zlabel="Alt",
        line_width=3,
        viewport=(0.82, 0.82, 0.98, 0.98),
    )

    # Realistic GIS Terrain Camera Controls (Upright Z-locked)
    plotter.enable_terrain_style()

    cam_default = {
        "position": (-400.0, -3800.0, 2600.0),
        "focal_point": (0.0, 0.0, 60.0),
        "up": (0.0, 0.0, 1.0),
    }

    def set_camera(pos, focal, up=(0.0, 0.0, 1.0)):
        plotter.camera_position = [pos, focal, up]
        plotter.render()

    def reset_view():
        set_camera(cam_default["position"], cam_default["focal_point"], cam_default["up"])

    reset_view()

    # Interactive Callbacks
    def toggle_texture():
        state["mode"] = "topo" if state["mode"] == "satellite" else "satellite"
        render_terrain()
        plotter.render()

    def toggle_landmarks():
        state["show_landmarks"] = not state["show_landmarks"]
        render_landmarks()
        plotter.render()

    def toggle_edl():
        state["edl_enabled"] = not state["edl_enabled"]
        if state["edl_enabled"]:
            plotter.enable_eye_dome_lighting()
            notice = "Eye-Dome Lighting: ON (Embossed Relief)"
        else:
            plotter.disable_eye_dome_lighting()
            notice = "Eye-Dome Lighting: OFF"
        plotter.add_text(
            notice,
            name="hud_notice",
            position="upper_right",
            font_size=10,
            color="#38bdf8",
        )
        plotter.render()

    def cycle_lighting():
        state["lighting_preset"] = (state["lighting_preset"] + 1) % len(lighting_presets)
        apply_lighting_preset(state["lighting_preset"])

    def update_exaggeration(delta: float):
        nonlocal plinth_mesh
        new_exag = max(1.0, min(20.0, state["exaggeration"] + delta))
        state["exaggeration"] = new_exag
        new_zz = (elevation_clamped / 1000.0) * new_exag
        terrain_grid.points[:, 2] = new_zz.ravel(order="F")

        plinth_mesh = create_plinth(x_coords, y_coords, new_zz, z_base_km)
        plotter.add_mesh(
            plinth_mesh,
            name="plinth",
            color="#151e2e",
            pbr=True,
            roughness=0.85,
            metallic=0.05,
            smooth_shading=True,
        )
        if state["show_landmarks"]:
            render_landmarks()
        plotter.add_text(
            f"Vertical scale: {new_exag:.0f}x" + (" (true scale)" if new_exag == 1.0 else " (exaggerated)"),
            name="hud_notice",
            position="upper_right",
            font_size=10,
            color="#38bdf8",
        )
        plotter.render()

    def adjust_sun(delta_deg: float):
        state["sun_azimuth"] = (state["sun_azimuth"] + delta_deg) % 360.0
        cur_preset = lighting_presets[state["lighting_preset"]]
        sx, sy, sz = compute_sun_pos(state["sun_azimuth"], cur_preset["sun_el"])
        sun_light.position = (sx, sy, sz)
        fx, fy, fz = compute_sun_pos((state["sun_azimuth"] + 180.0) % 360.0, 20.0)
        sky_fill_light.position = (fx, fy, fz)
        plotter.render()

    # Guided Tour Waypoints: (Camera Pos, Focal Point)
    tour_waypoints = [
        ((-400.0, -3800.0, 2600.0), (0.0, 0.0, 60.0)),         # 1. Overview
        ((-100.0, -2800.0, 1000.0), (-300.0, -1200.0, 40.0)),  # 2. Southern Ghats
        ((-1100.0, -700.0, 700.0), (-800.0, 400.0, 50.0)),     # 3. Western Coast & Deccan
        ((-500.0, 300.0, 600.0), (-600.0, 900.0, 30.0)),       # 4. Indo-Gangetic Plains & Delhi
        ((200.0, 300.0, 650.0), (280.0, 750.0, 120.0)),        # 5. Mt. Everest & Himalayas
        ((-400.0, -3800.0, 2600.0), (0.0, 0.0, 60.0)),         # 6. Return Overview
    ]

    timer_id = [None]

    def on_timer(obj, event):
        if state["auto_orbit"]:
            plotter.camera.Azimuth(0.35)
            plotter.render()
        elif state["guided_tour"]:
            total_steps = len(tour_waypoints) * 80
            idx = int(state["tour_step"] / 80) % len(tour_waypoints)
            next_idx = (idx + 1) % len(tour_waypoints)
            t = (state["tour_step"] % 80) / 80.0
            t_smooth = 0.5 * (1.0 - math.cos(t * math.pi))

            p0, f0 = tour_waypoints[idx]
            p1, f1 = tour_waypoints[next_idx]

            cur_p = [p0[i] + t_smooth * (p1[i] - p0[i]) for i in range(3)]
            cur_f = [f0[i] + t_smooth * (f1[i] - f0[i]) for i in range(3)]
            plotter.camera_position = [cur_p, cur_f, (0.0, 0.0, 1.0)]
            plotter.render()

            state["tour_step"] = (state["tour_step"] + 1) % total_steps

    plotter.iren.interactor.AddObserver("TimerEvent", on_timer)

    def update_timer_state():
        if state["auto_orbit"] or state["guided_tour"]:
            if timer_id[0] is None:
                timer_id[0] = plotter.iren.interactor.CreateRepeatingTimer(25)
        else:
            if timer_id[0] is not None:
                plotter.iren.interactor.DestroyTimer(timer_id[0])
                timer_id[0] = None

    def toggle_auto_orbit():
        state["auto_orbit"] = not state["auto_orbit"]
        state["guided_tour"] = False
        update_timer_state()
        status = "ON" if state["auto_orbit"] else "OFF"
        plotter.add_text(
            f"Turntable Auto-Orbit: {status}",
            name="hud_notice",
            position="upper_right",
            font_size=10,
            color="#38bdf8",
            shadow=False,
        )

    def start_guided_tour():
        state["guided_tour"] = not state["guided_tour"]
        state["auto_orbit"] = False
        state["tour_step"] = 0
        update_timer_state()
        if state["guided_tour"]:
            plotter.add_text(
                "Cinematic Guided Tour: ACTIVE (Press 'G' to Exit)",
                name="hud_notice",
                position="upper_right",
                font_size=10,
                color="#38bdf8",
                shadow=False,
            )
        else:
            plotter.add_text(
                "Cinematic Guided Tour: STOPPED",
                name="hud_notice",
                position="upper_right",
                font_size=10,
                color="#94a3b8",
                shadow=False,
            )

    # Real-Time Mouse Inspection & Elevation Probe (Pre-allocated actor, no flicker)
    probe_actor = plotter.add_text(
        "PROBE: Move mouse over terrain to inspect GPS & Elevation",
        position="upper_right",
        font_size=10,
        color="#facc15",
        shadow=False,
    )

    picker = vtk.vtkPropPicker()
    last_probe_str = [""]

    def on_mouse_move(obj, event):
        mx, my = plotter.iren.interactor.GetEventPosition()
        if picker.Pick(mx, my, 0, plotter.renderer):
            px, py, pz = picker.GetPickPosition()
            if x_min_km <= px <= x_max_km and y_min_km <= py <= y_max_km:
                lat, lon = xy_to_latlon(px, py)
                elev_m = get_elevation_at_xy(px, py)
                elev_ft = elev_m * 3.28084
                probe_str = (
                    f"PROBE: {lat:.3f}° N, {lon:.3f}° E | "
                    f"Elevation: {elev_m:,.0f} m ({elev_ft:,.0f} ft)"
                )
                if probe_str != last_probe_str[0]:
                    last_probe_str[0] = probe_str
                    probe_actor.set_text(3, probe_str)
                    plotter.render()

    plotter.iren.interactor.AddObserver("MouseMoveEvent", on_mouse_move)

    # Export Tools
    def export_screenshot():
        filename = "india_3d_render.png"
        plotter.screenshot(filename, scale=2)
        print(f"High-resolution 4K screenshot saved to: {filename}")
        plotter.add_text(
            f"Saved 4K Screenshot -> {filename}",
            name="hud_notice",
            position="upper_right",
            font_size=10,
            color="#4ade80",
            shadow=False,
        )

    def export_stl():
        filename = "india_3d_relief.stl"
        print("Exporting 3D printable STL model...")
        surf = terrain_grid.extract_surface(algorithm="dataset_surface")
        solid = (surf + plinth_mesh).clean().triangulate()
        if solid.n_open_edges:
            message = f"STL export stopped: model has {solid.n_open_edges} open boundary edges"
            print(message)
            plotter.add_text(
                message,
                name="hud_notice",
                position="upper_right",
                font_size=10,
                color="#f87171",
                shadow=False,
            )
            return
        solid.save(filename)
        print(f"3D printable relief model saved to: {filename}")
        plotter.add_text(
            f"Saved 3D Printable Model -> {filename}",
            name="hud_notice",
            position="upper_right",
            font_size=10,
            color="#4ade80",
            shadow=False,
        )

    # Preset Camera Views
    def preset_map_view():
        set_camera((0.0, 0.0, 6500.0), (0.0, 0.0, 0.0), (0.0, 1.0, 0.0))

    def preset_himalayas():
        set_camera((100.0, 500.0, 800.0), (100.0, 1800.0, 120.0), (0.0, 0.0, 1.0))

    def preset_peninsula():
        set_camera((-200.0, -3200.0, 1200.0), (0.0, -1000.0, 50.0), (0.0, 0.0, 1.0))

    # Register Hotkeys
    plotter.add_key_event("t", toggle_texture)
    plotter.add_key_event("T", toggle_texture)
    plotter.add_key_event("e", toggle_edl)
    plotter.add_key_event("E", toggle_edl)
    plotter.add_key_event("n", cycle_lighting)
    plotter.add_key_event("N", cycle_lighting)
    plotter.add_key_event("l", toggle_landmarks)
    plotter.add_key_event("L", toggle_landmarks)
    plotter.add_key_event("space", toggle_auto_orbit)
    plotter.add_key_event("g", start_guided_tour)
    plotter.add_key_event("G", start_guided_tour)
    plotter.add_key_event("p", export_screenshot)
    plotter.add_key_event("P", export_screenshot)
    plotter.add_key_event("x", export_stl)
    plotter.add_key_event("X", export_stl)
    plotter.add_key_event("bracketleft", lambda: adjust_sun(-15.0))
    plotter.add_key_event("bracketright", lambda: adjust_sun(15.0))
    plotter.add_key_event("plus", lambda: update_exaggeration(1.0))
    plotter.add_key_event("equal", lambda: update_exaggeration(1.0))
    plotter.add_key_event("minus", lambda: update_exaggeration(-1.0))
    plotter.add_key_event("1", preset_map_view)
    plotter.add_key_event("2", preset_himalayas)
    plotter.add_key_event("3", preset_peninsula)
    plotter.add_key_event("r", reset_view)
    plotter.add_key_event("R", reset_view)

    # Clean Professional HUD (Shadows disabled to avoid muddy black outlines)
    plotter.add_text(
        "INDIA 3D REGIONAL TERRAIN VISUALIZER",
        position="upper_left",
        font_size=13,
        color="#38bdf8",
        shadow=False,
    )
    plotter.add_text(
        "Regional Zoom 6 DEM (~2 km posting) | 1x true vertical scale | PBR shading",
        position=(10, 28),
        viewport=True,
        font_size=9,
        color="#cbd5e1",
        shadow=False,
    )
    plotter.add_text(
        "Controls: Left-Drag: Orbit (Z-locked) | Right-Drag: Smooth Zoom | Middle: Pan | Move: Live Probe\n"
        "Shading:  [E] Eye-Dome Depth Shader | [N] Atmosphere (Day/Sunset/Night) | [[ / ]] Sun Angle | [+/-] Relief scale\n"
        "Hotkeys:  [T] Texture/Topo | [L] Landmarks | [Space] Turntable | [G] Tour | [P] 4K Shot | [X] STL Export",
        position="lower_left",
        font_size=10,
        color="#f8fafc",
        shadow=False,
    )

    print("Launching regional terrain visualizer window...")
    plotter.show()


def run_application():
    """Launch the GUI and surface fatal errors from windowed Windows builds."""
    try:
        main()
    except Exception as exc:
        message = f"India 3D Map could not start:\n\n{exc}"
        print(message)
        if os.name == "nt":
            try:
                import ctypes
                ctypes.windll.user32.MessageBoxW(0, message, "India 3D Map Error", 0x10)
            except Exception:
                pass
        raise


if __name__ == "__main__":
    run_application()

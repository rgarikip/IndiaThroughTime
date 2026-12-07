"""Compatibility launcher for the canonical India 3D application.

The maintained implementation lives at the repository root in ``india_3d.py``.
This launcher preserves the documented ``elevation-3d`` entry point without
maintaining a second, divergent copy of the application.
"""

from pathlib import Path
import runpy


if __name__ == "__main__":
    canonical_app = Path(__file__).resolve().parent.parent / "india_3d.py"
    runpy.run_path(str(canonical_app), run_name="__main__")

#!/usr/bin/env bash
set -euo pipefail

project_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "${project_dir}"

command -v node >/dev/null 2>&1 || { echo "Node.js 20+ is required for atlas validation." >&2; exit 1; }
command -v python3 >/dev/null 2>&1 || { echo "Python 3.10+ is required." >&2; exit 1; }

node --check historical-atlas/app.js
node --check historical-atlas/data/causal.js
node --check historical-atlas/data/learning.js
node tests/validate_atlas_data.js
python3 -m py_compile india_3d.py elevation-3d/india_3d.py
bash -n setup_linux.sh run_linux.sh run_atlas_linux.sh historical-atlas/run_atlas.sh

echo "All Linux and cross-platform static checks passed."

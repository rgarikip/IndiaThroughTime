#!/usr/bin/env bash
set -euo pipefail

project_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
environment_dir="${project_dir}/.venv-linux"

if ! command -v python3 >/dev/null 2>&1; then
  echo "Python 3 is required but was not found on PATH." >&2
  exit 1
fi

if [[ ! -x "${environment_dir}/bin/python" ]]; then
  echo "Creating Linux virtual environment at ${environment_dir}"
  python3 -m venv "${environment_dir}"
fi

echo "Synchronizing Linux dependencies..."
"${environment_dir}/bin/python" -m pip install --upgrade pip
"${environment_dir}/bin/python" -m pip install -r "${project_dir}/requirements-linux.txt"

echo
echo "Linux environment is ready."
echo "Activate: source \"${environment_dir}/bin/activate\""
echo "Run:      \"${environment_dir}/bin/python\" \"${project_dir}/india_3d.py\""

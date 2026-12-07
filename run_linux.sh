#!/usr/bin/env bash
set -euo pipefail

project_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
environment_python="${project_dir}/.venv-linux/bin/python"

if [[ ! -x "${environment_python}" ]]; then
  "${project_dir}/setup_linux.sh"
fi

exec "${environment_python}" "${project_dir}/india_3d.py" "$@"

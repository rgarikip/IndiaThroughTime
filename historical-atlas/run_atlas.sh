#!/usr/bin/env bash
set -euo pipefail

atlas_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
atlas_port="${1:-8000}"

if ! [[ "${atlas_port}" =~ ^[0-9]+$ ]] || (( atlas_port < 1 || atlas_port > 65535 )); then
  echo "Usage: ./run_atlas.sh [port]" >&2
  echo "Port must be a number from 1 to 65535." >&2
  exit 2
fi

if ! command -v python3 >/dev/null 2>&1; then
  echo "Python 3 is required but was not found on PATH." >&2
  echo "Install Python 3.10 or newer, then run this script again." >&2
  exit 1
fi

atlas_url="http://127.0.0.1:${atlas_port}"
echo "Historical Atlas of India"
echo "Serving: ${atlas_url}"
echo "Stop the server with Ctrl+C."

(
  sleep 1
  if command -v xdg-open >/dev/null 2>&1; then
    xdg-open "${atlas_url}" >/dev/null 2>&1 || true
  elif command -v open >/dev/null 2>&1; then
    open "${atlas_url}" >/dev/null 2>&1 || true
  fi
) &

cd "${atlas_dir}"
exec python3 -m http.server "${atlas_port}" --bind 127.0.0.1

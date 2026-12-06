#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/python scripts/validate.py
.venv/bin/python scripts/validate_entities.py
.venv/bin/python scripts/build_links_index.py
.venv/bin/python scripts/build_db.py

cd site
npm ci
npm run build

if [[ "${CLOUDFLARE_BUILD:-}" == 1 ]]; then
  cp "$ROOT/cloudflare/_headers" dist/_headers
fi

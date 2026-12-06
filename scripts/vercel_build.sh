#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

bash scripts/build_site.sh
mkdir -p .vercel
rm -rf .vercel/output
cp -R site/.vercel/output .vercel/output

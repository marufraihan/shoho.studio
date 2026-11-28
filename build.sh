#!/usr/bin/env bash
# Cloudflare Pages build: builds the CMS (served at /studio) and the website into web/dist.
set -euo pipefail
cd "$(dirname "$0")"
(cd studio && npm ci --no-audit --no-fund && npm run build)
(cd web && npm ci --no-audit --no-fund && npm run build)
mkdir -p web/dist/studio
cp -R studio/dist/. web/dist/studio/
echo "Built: web/dist (site) + web/dist/studio (CMS)"

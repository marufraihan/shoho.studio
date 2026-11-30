#!/usr/bin/env bash
# Cloudflare Pages build: builds the CMS (served at /studio) and the website into web/dist.
set -euo pipefail
cd "$(dirname "$0")"
(cd studio && npm ci --no-audit --no-fund && npm run build)
(cd web && npm ci --no-audit --no-fund && npm run build)
mkdir -p web/dist/studio
cp -R studio/dist/. web/dist/studio/
# Security: add a Content Security Policy to every website page (not the CMS).
node web/scripts/add-csp.mjs web/dist "connect-src 'self' https://formsubmit.co; frame-src https://www.google.com; form-action 'self'"
echo "Built: web/dist (site) + web/dist/studio (CMS)"

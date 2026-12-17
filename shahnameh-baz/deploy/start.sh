#!/usr/bin/env bash
# ZCode Sites start.sh — شاهنامه‌باز (Next.js + Express + Socket.IO + SQLite, one process)
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"

export NODE_ENV=production
export PORT="${PORT:-3000}"
export HOST=0.0.0.0 HOSTNAME=0.0.0.0
export NODE_OPTIONS="${NODE_OPTIONS:---max-old-space-size=768}"
# Writable (but temporary) storage; SQLite lives here so the app dir can stay read-only
export DATA_DIR="${DATA_DIR:-$PWD/data}"
mkdir -p "$DATA_DIR"
export DB_PATH="${DB_PATH:-$DATA_DIR/yalda.db}"
# Admin panel (/admin) access token
export ADMIN_TOKEN="${ADMIN_TOKEN:-571aba157271ed8fad390a7e4d64c381}"

exec node server.js

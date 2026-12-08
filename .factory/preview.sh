#!/usr/bin/env bash
set -euo pipefail
docker compose up -d --wait
corepack pnpm db:migrate
corepack pnpm exec next dev --hostname "$1" --port "$2" &
wait -n

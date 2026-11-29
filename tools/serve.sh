#!/usr/bin/env bash
# Builds the site and (re)starts it at http://localhost:8000/math-summaries/, the same path as on GitHub Pages.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."

PORT=8000
CACHE="${XDG_CACHE_HOME:-$HOME/.cache}/math-summaries"
WWW="$CACHE/www"
SITE="$WWW/math-summaries"
mkdir -p "$WWW"

[ -d "$CACHE/node_modules/jsdom" ] || npm install --silent --prefix "$CACHE" jsdom@24
NODE_PATH="$CACHE/node_modules" OUTPUT_DIR="$SITE" node website/builder.js

# The same files that deploy.yml publishes
cp website/main.css website/main.js website/favicon.ico "$SITE/"
cp -r website/icon "$SITE/icon"
ln -sfn "$PWD/src" "$SITE/src"
echo '<!doctype html><meta http-equiv="refresh" content="0; url=math-summaries/">' > "$WWW/index.html"

# Stop only the server that this script started
pkill -f "http.server $PORT --bind 127.0.0.1 --directory $WWW\$" || true
for _ in $(seq 20); do ss -ltn | grep -q ":$PORT " || break; sleep 0.1; done
if ss -ltn | grep -q ":$PORT "; then
    echo "Port $PORT is used by another program:" >&2
    ss -ltnp | grep ":$PORT " >&2
    exit 1
fi

setsid nohup python3 -m http.server "$PORT" --bind 127.0.0.1 --directory "$WWW" > "$CACHE/server.log" 2>&1 < /dev/null &
for _ in $(seq 50); do curl -sf -o /dev/null "http://localhost:$PORT/math-summaries/" && break; sleep 0.1; done
curl -sf -o /dev/null "http://localhost:$PORT/math-summaries/"
echo "Serving http://localhost:$PORT/math-summaries/"

#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

# --- Cleanup on exit ---
SERVER_PID=""
cleanup() {
  if [[ -n "$SERVER_PID" ]]; then
    echo ""
    echo "Stopping dev server (PID $SERVER_PID)..."
    kill "$SERVER_PID" 2>/dev/null || true
    wait "$SERVER_PID" 2>/dev/null || true
  fi
  exit 0
}
trap cleanup SIGINT SIGTERM EXIT

# --- Check prerequisites ---
if ! command -v node &>/dev/null; then
  echo "Error: Node.js is not installed."
  echo "Install it from https://nodejs.org/ (LTS recommended) and try again."
  exit 1
fi

if ! command -v npm &>/dev/null; then
  echo "Error: npm is not installed."
  echo "It ships with Node.js — install Node from https://nodejs.org/ and try again."
  exit 1
fi

echo "Using node $(node --version) / npm $(npm --version)"

# --- Install dependencies ---
if [[ -d node_modules && -f package-lock.json ]]; then
  echo "node_modules exists — skipping npm install."
else
  echo "Installing dependencies..."
  npm install
fi

# --- Find an available port ---
PORT=3000
while curl -s -o /dev/null "http://localhost:$PORT" 2>/dev/null; do
  echo "Port $PORT is in use, trying $((PORT + 1))..."
  PORT=$((PORT + 1))
done

# --- Start the dev server ---
echo "Starting Next.js dev server on port $PORT..."
npx next dev -p "$PORT" &
SERVER_PID=$!

# --- Wait for the server ---
URL="http://localhost:$PORT"
TIMEOUT=60
ELAPSED=0

echo "Waiting for server at $URL ..."
while ! curl -s -o /dev/null -w '' "$URL" 2>/dev/null; do
  sleep 1
  ELAPSED=$((ELAPSED + 1))
  if [[ $ELAPSED -ge $TIMEOUT ]]; then
    echo "Error: Server did not start within ${TIMEOUT}s."
    exit 1
  fi
done

echo "Server is ready."

# --- Open the browser ---
RECIPE_URL="$URL/recipe/smoky-gouda-chicken"
echo "Opening $RECIPE_URL ..."

case "$(uname -s)" in
  Darwin*)  open "$RECIPE_URL" ;;
  Linux*)   xdg-open "$RECIPE_URL" 2>/dev/null || echo "Open $RECIPE_URL in your browser." ;;
  MINGW*|MSYS*|CYGWIN*) start "$RECIPE_URL" ;;
  *)        echo "Open $RECIPE_URL in your browser." ;;
esac

# --- Keep running until Ctrl+C ---
echo ""
echo "Dev server running. Press Ctrl+C to stop."
wait "$SERVER_PID"

#!/bin/sh
set -e

echo "===================================================="
echo "🚀 Starting RFPilot Full-Stack (Website + App + API)"
echo "   Node.js: $(node -v)"
echo "   Python:  $(python3 --version)"
echo "===================================================="

# Ensure directories for SQLite data and file storage
mkdir -p /tmp/rfpBUDDY_data/uploads
chmod -R 777 /tmp/rfpBUDDY_data

# 1. Launch FastAPI supervisor in the background on 127.0.0.1:8000
start_fastapi() {
    cd /app/backend
    export PYTHONPATH="/app/backend:${PYTHONPATH:-}"
    while true; do
        echo "🚀 [FastAPI] Launching Uvicorn on 0.0.0.0:8000..."
        python3 -m uvicorn app.main:app --host 0.0.0.0 --port 8000
        EXIT_CODE=$?
        echo "⚠️ [FastAPI] Uvicorn exited with code $EXIT_CODE. Restarting in 2s..." >&2
        sleep 2
    done
}

start_fastapi &
FASTAPI_PID=$!

echo "Waiting for FastAPI to accept connections on port 8000..."
READY=0
for i in $(seq 1 30); do
    if curl -s -f http://127.0.0.1:8000/api/health > /dev/null 2>&1; then
        echo "✅ FastAPI Backend is online and accepting connections!"
        READY=1
        break
    fi
    sleep 1
done

if [ "$READY" -eq 0 ]; then
    echo "⚠️ Warning: FastAPI health check did not respond in 30s." >&2
fi

# 2. Launch Product App (apps/web) internally on 127.0.0.1:3002
echo "🧩 Starting Product App (apps/web) on 127.0.0.1:3002..."
PORT=3002 HOSTNAME=127.0.0.1 node /app/web-app/server.js &
WEB_PID=$!

# 3. Launch Landing & Auth Website (apps/website) publicly on 0.0.0.0:${PORT:-3000}
echo "🌐 Starting Landing Website (apps/website) on 0.0.0.0:${PORT:-3000}..."
cd /app/website
export PORT="${PORT:-3000}"
export HOSTNAME="0.0.0.0"

trap "kill -TERM $FASTAPI_PID $WEB_PID 2>/dev/null || true; exit 0" INT TERM

if [ $# -gt 0 ] && [ "$1" != "/app/entrypoint.sh" ]; then
    echo "Executing custom container command: $@"
    exec "$@"
else
    exec node server.js
fi

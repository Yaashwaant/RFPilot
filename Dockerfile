# ─── Unified Full-Stack Dockerfile (for Northflank / Container Deployments) ───
# Builds Landing Website (apps/website), Product App (apps/web), and FastAPI Backend (apps/api)
# into a single container.

# ─── Stage 1: Build Next.js Product App (apps/web) ─────────────────────────────
FROM node:20-alpine AS web-builder
WORKDIR /app
COPY apps/web/package.json apps/web/package-lock.json* ./
RUN npm ci
COPY apps/web .
RUN mkdir -p public
ENV NEXT_TELEMETRY_DISABLED=1
ENV WEB_ASSET_PREFIX=/web-app
RUN npm run build

# ─── Stage 2: Build Next.js Landing & Auth Website (apps/website) ──────────────
FROM node:20-alpine AS website-builder
WORKDIR /app
COPY apps/website/package.json apps/website/package-lock.json* ./
RUN npm ci
COPY apps/website .
RUN mkdir -p public
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

# ─── Stage 3: Unified Production Runner ────────────────────────────────────────
FROM python:3.11-slim AS runner
WORKDIR /app

# Install system runtime dependencies, build tools for C-extensions, and Node.js 20
RUN apt-get update && apt-get install -y --no-install-recommends \
    curl \
    libmagic1 \
    build-essential \
    && curl -fsSL https://deb.nodesource.com/setup_20.x | bash - \
    && apt-get install -y --no-install-recommends nodejs \
    && rm -rf /var/lib/apt/lists/*

# Install Python backend dependencies natively
COPY apps/api/requirements.txt /app/requirements.txt
RUN pip install --no-cache-dir -r /app/requirements.txt

# Copy FastAPI backend code
COPY apps/api /app/backend

# Copy Product App (apps/web) standalone build & static assets
COPY --from=web-builder /app/.next/standalone /app/web-app
COPY --from=web-builder /app/.next/static /app/web-app/.next/static
COPY --from=web-builder /app/public /app/web-app/public

# Copy Landing Website (apps/website) standalone build & static assets
COPY --from=website-builder /app/.next/standalone /app/website
COPY --from=website-builder /app/.next/static /app/website/.next/static
COPY --from=website-builder /app/public /app/website/public

# Copy entrypoint script
COPY entrypoint.sh /app/entrypoint.sh
RUN chmod +x /app/entrypoint.sh

# Environment Defaults
ENV ENVIRONMENT=production
ENV DEBUG=false
ENV PORT=3000
ENV INTERNAL_API_URL=http://127.0.0.1:8000
ENV INTERNAL_WEB_URL=http://127.0.0.1:3002
ENV STORAGE_PROVIDER=local

EXPOSE 3000

ENTRYPOINT ["/bin/sh", "/app/entrypoint.sh"]

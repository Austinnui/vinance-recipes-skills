# Vinance Recipes MCP Server — Production Docker image
# Usage:
#   docker build -t vinance-recipes .
#   docker run -p 3100:3100 -e VINANCE_API_KEY=your-key vinance-recipes

FROM node:20-alpine AS base
WORKDIR /app

# ── Install dependencies ────────────────────────────────────────────────────
FROM base AS deps
COPY package.json package-lock.json* ./
RUN npm ci --omit=dev

# ── Final image ──────────────────────────────────────────────────────────────
FROM base AS runner

# Non-root user for security
RUN addgroup --system --gid 1001 nodejs \
 && adduser  --system --uid 1001 recipes

COPY --from=deps /app/node_modules ./node_modules
COPY --chown=recipes:nodejs . .

USER recipes

# PORT is required to activate HTTP mode (vs stdio)
ENV PORT=3100
ENV NODE_ENV=production

EXPOSE 3100

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s CMD \
  wget -qO- http://localhost:3100/health || exit 1

CMD ["node", "index.js"]

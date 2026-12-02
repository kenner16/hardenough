# syntax=docker/dockerfile:1
# Production image for Fly.io (Next.js standalone + Prisma CLI for release migrations).

FROM node:22-bookworm-slim AS base
RUN apt-get update -y && apt-get install -y --no-install-recommends openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/*

FROM base AS builder
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ARG NEXT_PUBLIC_DEFAULT_LOCALE=en
ENV NEXT_PUBLIC_DEFAULT_LOCALE=$NEXT_PUBLIC_DEFAULT_LOCALE \
    NEXT_TELEMETRY_DISABLED=1
RUN npx prisma generate --schema prisma/schema.prisma
# Webpack: Turbopack builds of next/font/google failed in some build environments.
RUN npx next build --webpack

FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0

# Keep the CLI version in step with "prisma" in package.json.
RUN npm install -g prisma@6.19.3

COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static
COPY --from=builder --chown=node:node /app/public ./public
COPY --from=builder --chown=node:node /app/prisma ./prisma
COPY --from=builder --chown=node:node /app/scripts ./scripts
# Next bundles bcryptjs into server chunks, so standalone node_modules omits it; scripts/create-admin.mjs needs it.
COPY --from=builder --chown=node:node /app/node_modules/bcryptjs ./node_modules/bcryptjs

USER node
EXPOSE 3000
CMD ["node", "server.js"]

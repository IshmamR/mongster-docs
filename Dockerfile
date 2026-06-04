# syntax=docker/dockerfile:1.7

# Builder
FROM oven/bun:1.3.14-slim AS builder
WORKDIR /app

COPY package.json bun.lock ./
COPY vite.config.ts source.config.ts ./

RUN --mount=type=cache,target=/root/.bun/install/cache \
    bun install --frozen-lockfile --ignore-scripts

COPY src ./src
COPY content ./content
COPY public ./public
COPY tsconfig.json ./

RUN rm -rf .output .tanstack node_modules/.vite node_modules/.nitro

RUN bun run build

# Dependencies Installer 
FROM node:24-bookworm-slim AS runtime-deps
WORKDIR /runtime

RUN printf '{"name":"mongster-docs","private":true}\n' > package.json \
    && npm install --omit=dev --no-audit --no-fund mongster@0.3.0 mongodb@7.2.0 \
    && npm cache clean --force \
    && rm -rf /root/.npm

# Production Runner
FROM gcr.io/distroless/nodejs24-debian13:nonroot
WORKDIR /app

COPY --from=runtime-deps /runtime/node_modules ./node_modules
COPY --from=builder /app/.output ./.output

ENV NODE_ENV=production
ENV NITRO_PORT=3000
ENV HOST=0.0.0.0

EXPOSE 3000

CMD [".output/server/index.mjs"]
# syntax=docker/dockerfile:1

# Build: install exactly the lockfile, then export the static site to out/.
FROM node:24-slim AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build

# Serve: Caddy delivers the exported files, as an unprivileged user.
FROM caddy:2.11-alpine
COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/out /srv
USER 65534:65534
EXPOSE 8080
